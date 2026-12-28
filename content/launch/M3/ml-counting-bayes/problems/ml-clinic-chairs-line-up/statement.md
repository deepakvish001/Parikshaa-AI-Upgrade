There are `n` patients waiting at a clinic, all different people, and `k` numbered chairs outside the doctor's room. Every chair must get one patient, and nobody can sit on two chairs.

Two counts are needed:

- **Line-ups**: order matters. Anu on chair 1 and Bala on chair 2 is not the same as Bala on chair 1 and Anu on chair 2.
- **Groups**: order does not matter. Only who is sitting counts, not on which chair.

For example, with 3 patients and 2 chairs there are 6 line-ups but only 3 groups.

**Write `seat_counts(n, k)`.** It gets two whole numbers and returns two whole numbers: the number of line-ups, then the number of groups.

If `k` is more than `n`, the chairs cannot all be filled, so both counts are 0. If `k` is 0, there is exactly one way, to seat nobody, so both counts are 1.

The counts can have hundreds of digits and must be **exact**. Python's own `int` has no size limit, but a NumPy integer or a float does.

The program around your function reads the cases and prints the results.
