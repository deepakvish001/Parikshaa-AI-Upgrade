There are `m` candidates numbered `1` to `m`, and `n` students who each vote for one of them. You get the `n` votes. **How many votes did each candidate get?**

Print the votes of candidate `1`, then candidate `2`, and so on up to candidate `m`, all on one line.

Write the function `countVotes(votes, m)`. It returns a count array `cnt` with `m + 1` boxes, where `cnt[c]` is the number of votes for candidate `c`. Box `0` is not used. The code that reads the input and prints `cnt[1]` to `cnt[m]` is already written.

A candidate who got no vote is still printed, with `0`.
