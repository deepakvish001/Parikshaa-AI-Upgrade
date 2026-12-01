**Worked example 2: the kabaddi coach.** A club in Rohtak writes each match as `W`, `L` or `D`. The coach wants the run of matches with the biggest "wins minus losses".

The clues are "run of matches", so contiguous, and "biggest", so a best total. But there are letters, not numbers. Map them: `W` is +1, `L` is -1, `D` is 0. Now the values can be negative, and that is the Kadane clue. A window cannot work here: a long run of losses can still be followed by wins.

The brute force tries every start and every end: O(n²). Kadane keeps `cur`, the best total of a run that ends here. If `cur` went below 0, the next match starts a fresh run. That is O(n).

Look at the last 2 lines of the output. `DDLD` gives 0, from a single draw. `LLL` gives -1, because a run needs at least 1 match. Starting `best` at 0 would print 0 for `LLL`, which is wrong. Start `best` at `a[0]`.

**Worked example 3: rickshaw seats.** On a school trip in Lucknow, the kids' weights are sorted. A seat holds 2 kids if their total is at most X kg. **How many pairs fit?**

The clues are "sorted" and "pairs with a sum". The brute force checks all n(n − 1)/2 pairs: O(n²). With two pointers, put `l` on the lightest and `r` on the heaviest kid.

- If `a[l] + a[r] <= X`, then `a[l]` also fits with every kid between `l` and `r`, because they are lighter than `a[r]`. That is `r - l` pairs at once. Then `l++`.
- Otherwise `a[r]` is too heavy even with the lightest kid left. Then `r--`.

Each step moves 1 pointer, so the loop runs at most n − 1 times. The program reads 5 tests from input and checks each against the brute force. Then it counts a class of 10^5 kids of 20 kg each, with X = 40: 4999950000 pairs. That is more than 2^31, so `cnt` must be `long long` in C++ and `long` in Java.

**Dry run.** Here is test 1 step by step: 7 weights, X = 60.

| step | l | r | a[l] + a[r] | move | cnt |
|---|---|---|---|---|---|
| 1 | 0 | 6 | 18 + 47 = 65 | r-- | 0 |
| 2 | 0 | 5 | 18 + 40 = 58 | cnt += 5, l++ | 5 |
| 3 | 1 | 5 | 22 + 40 = 62 | r-- | 5 |
| 4 | 1 | 4 | 22 + 34 = 56 | cnt += 3, l++ | 8 |
| 5 | 2 | 4 | 25 + 34 = 59 | cnt += 2, l++ | 10 |
| 6 | 3 | 4 | 31 + 34 = 65 | r-- | 10 |

After step 6, `l = r = 3`, and the loop ends with 10 pairs. The brute force checks 21 pairs. Two pointers made 6 checks. In the player, cover the `cnt` column and work it out before you press play.
