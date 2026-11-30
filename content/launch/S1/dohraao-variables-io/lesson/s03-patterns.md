Before writing code, read the story and look for **clues**. The table above lists the five clues you will meet most in this module.

A good habit is to answer three questions on paper, in this order:

1. **Input:** what values, in what order, and what is the largest each can be?
2. **Process:** which operations? Is there a division (cut or ceil?), a product (overflow?), a decimal (cast?)?
3. **Output:** exactly what text, which separators, how many decimals?

> **Note:** Most wrong answers in this module come from skipping question 1's "largest value" or question 3's "exactly what text". Write both down before coding.

**A worked check of question 1.** Suppose the statement says: "a hall has `r` rows of `c` chairs (1 ≤ r, c ≤ 10^5), and a ticket costs `p` rupees (1 ≤ p ≤ 500). Print the money from a full hall." Write the largest value of each step, not only of the inputs:

| Step | Largest value | Fits in int? |
|---|---|---|
| r × c (seats) | 10^10 | no |
| seats × p (money) | 5·10^12 | no |

So the seats are already too big for `int`, even before the price. The fix starts at the first multiply: `1LL * r * c * p` in C++, `(long) r * c * p` in Java. Doing this table takes one minute and saves a Wrong Answer on the largest test.
