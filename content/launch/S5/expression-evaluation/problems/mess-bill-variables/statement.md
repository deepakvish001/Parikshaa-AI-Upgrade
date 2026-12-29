Run lines of the form `name=expression` and print the value each name gets.

There are `m` lines, in order, with no spaces, such as `rice=40*25` or `dal=rice-(3*25+10)`. A name can be written again: `rice=rice+dal*2` uses the old `rice` on the right, then replaces it.

- An expression has numbers, names, `+ - *` and brackets `( )`.
- A number has 1 to 10 digits, no leading zero (`0` itself is fine), and is at most `10^9`.
- A name is 1 to 10 lowercase letters. Every name on the right has a value from an earlier line.
- `*` is done before `+` and `-`; same level goes left to right, so `10-4-3` is `3`.
- There is no unary minus.
- Brackets are closed and can nest tens of thousands deep: use stacks, not recursion.

Every value, also on the way, is between `-10^18` and `10^18`: use 64-bit integers (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript).

**For each line, print the value the name gets.**

Write `runLine(line, table)` (in Python: `run_line(line, table)`; in C: `run_line(line)`, table in global arrays) that computes one line, stores it and returns it.
