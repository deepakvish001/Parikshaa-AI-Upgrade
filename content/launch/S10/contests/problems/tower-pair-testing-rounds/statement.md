Find the fewest rounds needed to test the link between **every pair** of `n` towers exactly once.

In one round:

- one test checks one pair of towers and needs one test kit;
- there are `c` kits, so at most `c` tests run in the round;
- one tower can take part in at most one test.

**Find the smallest number of rounds needed to test all pairs.**

The input has several separate cases. Write the function `testRounds(n, c)` (in Python and C: `test_rounds`) that returns the answer for one case.
