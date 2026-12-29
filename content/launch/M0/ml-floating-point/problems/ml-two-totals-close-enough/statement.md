For each pair of numbers from `a` and `b`, say whether they are **close enough**.

A float keeps only about 16 digits, so in Python `0.1 + 0.2 == 0.3` is `False`. Instead we accept a difference up to a **tolerance**: `atol` is a fixed amount, and `rtol` is a share of the larger number.

$$|a - b| \le \max(\text{atol},\ \text{rtol} \cdot \max(|a|, |b|))$$

`inf` means endless (`-inf` on the minus side), and `nan`, "not a number", means there is no real total.

**Write `close_enough(a, b, rtol, atol)`.** `a` and `b` are 1-D float arrays of the same length.

**Return a 1-D array of `True` and `False`, one for each pair:**

- both numbers finite (ordinary): use the rule above;
- `inf` is close only to `inf`, and `-inf` only to `-inf`;
- `nan` is close to nothing, not even another `nan`.

Do not change the inputs. The surrounding program reads the cases and prints 1 for `True` and 0 for `False`.
