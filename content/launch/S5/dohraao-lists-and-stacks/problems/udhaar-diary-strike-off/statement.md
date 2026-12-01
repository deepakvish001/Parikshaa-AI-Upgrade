Gupta ji runs a kirana shop in Aminabad, Lucknow. The Verma family buys on credit, and Gupta ji keeps their account on one page of his udhaar diary. Each line is one amount:

- a **positive** amount means the family took goods on credit;
- a **negative** amount means they paid money back.

Gupta ji has a habit. Every time he writes a new line, he looks at the **bottom** of the page. If the new line, together with some lines just above it that are still on the page, **adds up to exactly 0**, that account is settled, and he **strikes off** all those lines with one stroke. Struck-off lines are gone: they are never counted again. If several such runs add up to 0, he strikes off the shortest one.

For example, after `50 20 -20`, the lines `20 -20` add up to 0 and are struck off, and only `50` is left.

You get the `n` amounts in the order he writes them. **Print how many strike-offs he makes, how many lines are left on the page, and the amounts of those lines, oldest first.** If no line is left, print only the first line.

Write a function `strikeOff(a)` (in Python and C: `strike_off`) that returns the number of strike-offs and the lines left.

There can be `10^5` lines, and a sum of lines can reach `10^{10}`: use 64-bit integers for sums (`long long` in C++ and C, `long` in Java). Adding up the page from the bottom after every line is too slow when nothing gets struck off.
