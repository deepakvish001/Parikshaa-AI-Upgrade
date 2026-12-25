At the hostel talent night, `n` acts have already been given their scores, but the order in which they perform is drawn by lot. **All `n!` orders are equally likely.** Two acts with the same score are still two different acts.

A board shows the best `k` acts seen so far. When an act performs, its score is **written on the board** if fewer than `k` earlier acts have a score **greater than or equal to** its own. (An earlier act with the same score stays ahead of a later one.) Every time a score is written, the sponsor adds that many points to the hostel fund.

**Find the expected number of points in the fund at the end of the night.**

The answer is a fraction `P / Q`. Print `P * Q^(-1)` modulo `1000000007`, where `Q^(-1)` is the number that gives 1 when multiplied by `Q` modulo `1000000007`.

Write the function `expectedBoard(k, score)` (in Python and C: `expected_board`) that returns this value.
