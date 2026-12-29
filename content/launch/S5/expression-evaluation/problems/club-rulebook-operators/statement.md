Convert infix lines to postfix, using a given table of operator levels and directions.

Each operator symbol has a **level** (`1` to `9`, bigger binds tighter) and a **direction**: `L` groups a chain left to right, `R` right to left. Operators of one level share a direction. Brackets work as usual.

For example, with `# 2 L`, `@ 5 R`, `$ 2 L`:

- `a#b@c` means `a#(b@c)`;
- `a@b@c` means `a@(b@c)`;
- `a#b$c` means `(a#b)$c`, because `#` and `$` share level 2, which groups left to right.

Postfix puts each operator after its two operands: `a#(b@c)` is `abc@#`. Operands are single lowercase letters.

**For each of `t` lines, print its postfix form**, with no spaces or brackets.

Write `toPostfix(s, prec, right)` (in Python: `to_postfix(s, prec, right)`; in C: `to_postfix(s, out)`, table in globals), where `prec` gives levels and `right` says whether a symbol groups right to left. Lines can be long and deeply nested, so do not use recursion.
