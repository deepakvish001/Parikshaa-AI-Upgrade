At Bhopal Junction the coach position board shows short **coach codes** like `S12` or `B3`. Passengers find them hard to read, so the station wants a display that prints the full class name.

A code is a **class part** followed by an optional **coach number**:

- `S` is `SLEEPER`, `B` is `AC3`, `A` is `AC2`, `H` is `FIRST`;
- `GN` (two letters) is `GENERAL`;
- the number, if there is one, is from 1 to 99 and has no leading zero. A code with no number, like `GN`, has coach number 0.

So `S12` is a sleeper coach number 12, `GN4` is a general coach number 4, and `GN` alone is a general coach with number 0.

**For each code, print the class name and the coach number, separated by one space.**

The starter code gives only the skeleton. You write the reading, the solving and the printing.
