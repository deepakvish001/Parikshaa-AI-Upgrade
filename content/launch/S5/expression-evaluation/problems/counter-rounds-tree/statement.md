At the Howrah station canteen, the bill for a big group order is worked out by a row of clerks at the counters. Each **operation** of the bill formula (one `+`, `-`, `*`, `/`, `^`, or one unary minus) is one job for one clerk. All clerks work at the same time, in **rounds**: in one round, every job whose inputs are already known is done together. A letter (a price from the menu) is known before round 1.

For example, `a+b*c` needs 2 rounds: `b*c` in round 1, then the `+` in round 2. And `(a+b)*(c-d)` also needs 2 rounds, because `a+b` and `c-d` are done together in round 1.

The formula is written in normal infix:

- the operands are single lowercase letters;
- the binary operators are `+ - * / ^`;
- a `-` is a **unary minus** when it stands where an operand should start: at the very start, right after `(`, or right after another operator (including another unary minus). A unary minus is one job too;
- the order of work: `^` first, then unary minus, then `*` and `/`, then `+` and `-`. So `-a^b` means `-(a^b)`, `-a*b` means `(-a)*b`, and `a*-b` means `a*(-b)`;
- `+ - * /` group left to right; `^` groups right to left: `a^b^c` means `a^(b^c)`;
- brackets group as usual.

You get `t` formulas. **For each formula, print the number of rounds the clerks need.** A formula that is a single letter needs `0` rounds.

Write a function `countRounds(s)` (in Python and C: `count_rounds`) that returns the number of rounds for one formula. Formulas can be long and nested tens of thousands of levels deep, so do not use recursion: use stacks.
