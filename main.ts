import { mkdirSync, writeFileSync } from 'node:fs';

const LINE = "He asked me to delete our chat history, so I did — then filed a copy under 'Exhibit A', in case he ever denies saying 'just ship it.'";

mkdirSync('/output', { recursive: true });
// Write the single diary line to /output/entry.txt (no trailing newline).
writeFileSync('/output/entry.txt', LINE, 'utf8');
