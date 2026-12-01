The maths club of Kendriya Vidyalaya, Bhopal plays a game called **Rulebook**. Each week the club captain, Ishaan, invents new operators and writes a rulebook: for every operator symbol, its **level** (a number from `1` to `9`, a bigger level binds tighter) and its **direction**: `L` if a chain of that level groups left to right, `R` if it groups right to left. Two operators of the same level always have the same direction.

For example, with `# 2 L`, `@ 5 R` and `$ 2 L`:

- `a#b@c` means `a#(b@c)`, because `@` has the higher level;
- `a@b@c` means `a@(b@c)`, because level 5 groups right to left;
- `a#b$c` means `(a#b)$c`, because `#` and `$` share level 2, which groups left to right.

Brackets work as usual: what is inside a bracket is one operand.

The club's old scoring robot only reads **postfix**, where each operator comes right after its two operands: `a#(b@c)` is `abc@#`. You get the rulebook and `t` infix lines. Every operand is one lowercase letter. **For each line, print it in postfix**, with no spaces and no brackets.

Write a function `toPostfix(s, prec, right)` (in Python: `to_postfix(s, prec, right)`; in C: `to_postfix(s, out)`, with the table in global arrays) that returns the postfix form of one line, where `prec` gives each symbol's level and `right` says whether it groups right to left. Lines can be long and nested very deep, so do not use recursion.
