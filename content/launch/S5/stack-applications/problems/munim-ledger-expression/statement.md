**For each of `t` lines, print the value of the arithmetic expression modulo `1000000007`** (`10^9 + 7`), from `0` to `1000000006`. A negative `v` is printed as `v mod 1000000007`: `-1` as `1000000006`.

- Only digits and `+ - * ( )`, no spaces.
- A number has 1 to 9 digits, no leading zero (but `0` is allowed).
- `*` before `+` and `-`; same level goes left to right: `10-4-3` is `3`.
- A `-` is a **unary minus** where a number should start: at the very start, after `(`, or after an operator. So `2*-3` is `-6`, `5--3` is `8`, `--7` is `7`. It applies only to the next number or bracket: `-2+3` is `1`.
- No unary `+`, and every bracket is closed.

For example, `40*25-(3*25+10)` means 40 bags at 25, minus a bill of 3 bags at 25 plus 10. Write `evaluate(s)`. Brackets can nest tens of thousands deep, so use stacks, not recursion.
