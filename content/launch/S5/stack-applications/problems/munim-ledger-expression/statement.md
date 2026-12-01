Munim ji keeps the accounts of Sharma Traders, a grain shop in Kanpur. He writes each day's entry as one line of arithmetic. `*` is quantity times rate, `+` is money in, `-` is money out, and a bracket groups one bill. A minus sign in front of a number or a bracket means the goods came back, so that part counts as negative.

For example, `40*25-(3*25+10)` means 40 bags at 25, minus a bill of 3 bags at 25 plus 10 for the cart.

You get `t` lines. **For each line, print its value modulo `1000000007`** (that is, `10^9 + 7`), as a number from `0` to `1000000006`. A negative value `v` is printed as `v mod 1000000007`; for example `-1` is printed as `1000000006`.

The rules of the line:

- It has only digits and the characters `+ - * ( )`, with no spaces.
- A number has 1 to 9 digits and no leading zero (but `0` itself is allowed).
- `*` is done before `+` and `-`. Operators of the same level go from left to right, so `10-4-3` is `3`.
- A `-` is a **unary minus** when it stands where a number should start: at the very start, right after `(`, or right after another operator (`+`, `-`, `*`). So `2*-3` is `-6`, `5--3` is `8` and `--7` is `7`. A unary minus applies only to the number or bracket right after it, so `-2+3` is `1`.
- There is no unary `+`, and every bracket is closed.

Write a function `evaluate(s)` that returns the value of one line modulo `10^9 + 7`. The lines can be long and the brackets can be nested very deep (tens of thousands of levels), so do not use recursion: use stacks.
