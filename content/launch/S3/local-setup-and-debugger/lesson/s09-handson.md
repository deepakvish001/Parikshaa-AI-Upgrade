**Task: fix the planted off-by-one.** The starter reads n numbers and answers q questions "what is a_l + ... + a_r?" with prefix sums. It compiles, it is fast, and it is wrong on almost every test: 1 index in it is off by one.

Find it the way this chapter teaches. Run the 1st sample from a file and `diff` the output. Then set a breakpoint on the line that prints, watch `l`, `r`, `pre[l]` and `pre[r]`, and compare with the sum you work out by hand. Change only what is wrong. The sums reach 2 · 10^14, so keep `long long` and `long`.
