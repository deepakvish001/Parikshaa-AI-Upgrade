A network team has put up `n` new mobile towers. Before launch, they must test the link between **every pair** of towers, exactly once.

The tests run in rounds. In one round:
- one test checks one pair of towers and needs one test kit;
- the team has `c` test kits, so at most `c` tests run in the round;
- one tower can take part in at most one test.

**Find the smallest number of rounds needed to test all pairs.**

The input has several separate cases. Write the function `testRounds(n, c)` (in Python and C: `test_rounds`) that returns the answer for one case.
