Two computers in the school office add the same bills in a different order. A computer keeps only about 16 digits of a number with a decimal point (a **float**), so the totals can differ in the last digits: in Python `0.1 + 0.2 == 0.3` is `False`. We need a kinder question than "exactly equal": are they **close enough**?

A **tolerance** is the largest difference we accept. We use two: `atol` is a fixed amount, and `rtol` is a share of the larger number, so big totals may differ by more.

$$|a - b| \le \max(\text{atol},\ \text{rtol} \cdot \max(|a|, |b|))$$

Two special floats can also appear. `inf` means "endless" (with `-inf` on the minus side), and `nan`, "not a number", means there is no real total.

**Write `close_enough(a, b, rtol, atol)`.** `a` and `b` are 1-D float arrays of the same length. Return a 1-D array of `True` and `False`, one answer for each pair:

- both numbers are finite (ordinary): use the rule above;
- `inf` is close only to `inf`, and `-inf` only to `-inf`;
- `nan` is close to nothing, not even to another `nan`.

Do not change the inputs. The program around your function reads the cases and prints 1 for `True` and 0 for `False`.
