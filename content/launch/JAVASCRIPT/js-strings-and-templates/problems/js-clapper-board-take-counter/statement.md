**Write the tag function `slate` that returns `take k | text`.**

- `k` is how many times this **place** of the program (this template literal in the code) has called `slate`, counting this call. Two places with the very same text are counted separately.
- `text` is the literal parts exactly as written in the source code (backslashes not interpreted, so `\n` stays two characters), with the values put between them as they are.

The program has these six places and runs one for every query:

| place | template |
|---|---|
| 1 | ``slate`scene ${a} shot ${b}` `` |
| 2 | ``slate`scene ${a} shot ${b}` `` (another camera) |
| 3 | ``slate`C:\reels\new\take_${a}` `` |
| 4 | ``slate`\n marks a new line, ${a}` `` |
| 5 | ``slate`cut!` `` |
| 6 | ``slate`${a}${b}${c}` `` |
