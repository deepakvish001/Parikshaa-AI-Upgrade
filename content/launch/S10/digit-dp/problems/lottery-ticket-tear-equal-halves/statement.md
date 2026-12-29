Count the numbers from `lo` to `hi` that can be split into a left and a right part with equal digit sums.

- A number is torn between two neighbouring digits into a **left piece** and a **right piece**, each with at least one digit.
- It is **tearable** if for **at least one** place of tearing the two digit sums are equal.
- `11204` is tearable: `112 | 04` gives 4 and 4.

**Count the tearable numbers from `lo` to `hi`.** A number with several good places is counted once.

Write the function `tearable(lo, hi)` that returns this count.
