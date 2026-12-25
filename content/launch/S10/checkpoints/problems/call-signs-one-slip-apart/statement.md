A control tower has a list of `n` flights waiting on one radio frequency. Flight `k` has a call sign `s_k`: 1 to 8 characters, each an uppercase letter or a digit. Two different flights may carry the same call sign.

A call sign can be turned into another by one **slip** of these three kinds:

- change exactly one character into a different character;
- swap two neighbouring characters that are different;
- drop exactly one character (so the lengths differ by 1).

Two flights are a **risky pair** if one slip turns the call sign of one of them into the call sign of the other. Two flights with exactly the same call sign are not a risky pair (the tower handles those separately).

**Count the risky pairs of flights.** Each pair of flights counts once, even if several slips connect their call signs.

Write the function `closeCalls(signs)` (in Python and C: `close_calls`) that returns the number of risky pairs.
