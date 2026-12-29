Count the pairs of flights whose call signs differ by one slip.

- There are `n` flights. Flight `k` has call sign `s_k`: 1 to 8 characters, uppercase letters or digits. Two flights may share a sign.
- One **slip** is any one of:
  - change exactly one character into a different one;
  - swap two neighbouring characters that are different;
  - drop exactly one character (lengths differ by 1).
- A pair is **risky** if one slip turns one sign into the other. Identical signs are not risky.

**Count the risky pairs.** Each pair of flights counts once, even if several slips connect them.

Write the function `closeCalls(signs)` (in Python and C: `close_calls`) that returns the number of risky pairs.
