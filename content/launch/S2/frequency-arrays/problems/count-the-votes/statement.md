Class 8B of a school in Nagpur is choosing its class monitor. There are `m` candidates, and the ballot gives them the numbers `1` to `m`. Each of the `n` students writes **one candidate number** on a slip and drops it in the box.

Shabnam Ma'am opens the box after lunch and reads the slips one by one. She does not want the winner yet. She wants the full board: **how many votes did each candidate get?**

Print the votes of candidate `1`, then candidate `2`, and so on up to candidate `m`, all on one line.

Write the function `countVotes(votes, m)`. It returns a count array `cnt` with `m + 1` boxes, where `cnt[c]` is the number of votes for candidate `c`. Box `0` is not used. The code that reads the input and prints `cnt[1]` to `cnt[m]` is already written.

A candidate who got no vote is still printed, with `0`.
