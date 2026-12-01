## Problem

**Given `n` scores, which can be negative, print the second highest different score and how many players have it. If all scores are equal, print `NONE`.**

```
Input:
7
40 75 -10 75 60 60 12

Output:
60 2
```

The top score is 75, and 2 players share it. Equal scores count as 1 score, so the second 75 is not the silver score. The next different score is 60, and 2 players have it.

## Understand The Problem

We use the 4 steps of this chapter: understand, plan, code, check. Step 1 is understanding. This problem looks like a 1-liner, which is exactly why it is worth reading slowly. There are 3 small words that change the answer: "different", "negative" and "NONE".

**Restate it.** Make the set of different scores. If it has only 1 element, the answer is `NONE`. Otherwise, take the 2nd largest element of the set, and count how many players have that score in the original list.

Let's check this restatement against the sample. The scores are 40, 75, -10, 75, 60, 60, 12. The different scores are -10, 12, 40, 60, 75. The 2nd largest is 60. 2 players have 60. The answer `60 2` matches.

> **Note:** When a statement says "equal values count once", write the word **different** into your restatement. Many wrong solutions are correct for "second highest score" and wrong for "second highest different score".

### Questions about the input

- How many players? **`1 ≤ n ≤ 200000`.** So `n = 1` is allowed, and then there is surely no second score. An O(n²) idea does 4·10^10 steps for the largest `n`, which is far too slow.
- How big is a score? **`-10^9 ≤ score ≤ 10^9`.** Each score fits in an `int`. We never add 2 scores, so no overflow is possible. But scores can be **negative**, and that matters for how we start our variables.
- Can scores repeat? **Yes,** as often as they like. Every player may have the same score.

### Questions about the output

- What is printed? **`NONE`, or 2 numbers on 1 line:** the score and the count.
- When exactly is it `NONE`? **When there is only 1 different score.** That covers `n = 1` and lists like `-5 -5 -5 -5`.

Now we know what to compute. Time for the plan.

## Coming Up With The Solution

Step 2: examples, edge cases, a brute force, then an observation.

**Example 1:** `40 75 -10 75 60 60 12` → `60 2`.

**Why this example?** The top score is shared by 2 players. Anyone who forgets the word "different" will answer 75. It also has a tie at the silver score, so the count is 2, not 1.

**Example 2:** `-5 -5 -5 -5` → `NONE`.

**Why this example?** It is the "no answer" case. A program that does not handle it will print some number, often -5 itself.

**Example 3:** `-8 -3 -20 -3 -8` → `-8 2`.

**Why this example?** All scores are negative. Any program that quietly assumes "a score is at least 0" breaks here.

**Edge cases from the limits:**

- `n = 1`: `NONE`.
- 2 equal scores, like `7 7`: `NONE`.
- The top score many times, then 1 lower: `9 9 9 9 9 4` → `4 1`.
- A positive gold score and a negative silver score: `5 -2 -2 -7` → `-2 2`.
- A gold score of exactly 0: `0 0 -1 0 -1` → `-1 2`.
- The largest and smallest scores, 10^9 and -10^9.

### Brute force

The brute force follows the definition word by word. A score `x` is the silver score exactly when exactly 1 **different** score is higher than `x`. So:

```
answer = none
for each player i:
    higher = the set of different scores y with y > a[i]
    if higher has exactly 1 element:
        answer = a[i]
if answer is none: print NONE
else: print answer and the number of players with that score
```

It is clearly right: it checks the definition for every player. But for each of the `n` players it scans all `n` scores, so it is O(n²). For `n = 200000` that is 4·10^10 comparisons. Even in C++ at about 10^9 simple steps per second, that is more than 10 seconds against a limit of 1 second. We keep it as a checker for small tests.

> **Note:** The brute force is also a test of our understanding. If you cannot write a slow but surely correct version, you do not understand the problem yet. Go back to step 1.

### Optimal

Here is a different way to see the answer, the way a teacher reads the score sheet. You read the scores 1 by 1, and you only keep in your head the 2 highest different scores so far, and how many players have each. You never need to remember anything else.

**Observation: when a new score `x` arrives, only 5 things can happen.** Call the 2 kept scores `best` and `second`, with counts `c1` and `c2`:

1. `x > best`: a new top score. The old best becomes the second: `second = best`, `c2 = c1`. Then `best = x`, `c1 = 1`.
2. `x == best`: 1 more player at the top: `c1 = c1 + 1`.
3. `best > x > second`: a new second score: `second = x`, `c2 = 1`.
4. `x == second`: 1 more player at second: `c2 = c2 + 1`.
5. `x < second`: nothing changes. This score can never become the silver score, because 2 different higher scores already exist.

Why is case 1 right? The old best is the largest score we have seen that is different from `x`, since `x` is larger than everything so far. So it is exactly the new second best. And all players counted in `c1` now belong to the second score, so `c2 = c1`.

Why is case 5 safe to forget? Scores only arrive, they never leave. If 2 different scores above `x` exist now, they still exist at the end, so `x` can never be in the top 2.

**Why is the answer right at the end?** We keep 1 promise after every score: `best` is the largest score read so far, `second` is the largest score read so far that is different from `best`, and `c1`, `c2` count how many players read so far have them. The promise is true at the start, when nothing is read. Each of the 5 cases keeps it true, as we just checked. So after the last score, the promise describes the whole list, and `second` with `c2` is exactly the answer. A promise like this, true before the loop and kept by every step, is called a loop invariant. It is the cleanest way to convince yourself that a 1-pass method is correct.

**How do we start?** Before the first score, there is no best and no second. We need a value that means "nothing yet" and is lower than every possible score, so that the first real score always wins case 1. The scores go down to -10^9, so we use `LLONG_MIN` in C++, `Long.MIN_VALUE` in Java, or any number below -10^9. At the end, if `second` still holds that value, only 1 different score existed: print `NONE`.

```
best = second = NEG       (NEG is below every score)
c1 = c2 = 0
for each score x:
    if x > best:        second, c2 = best, c1;  best, c1 = x, 1
    elif x == best:     c1 = c1 + 1
    elif x > second:    second, c2 = x, 1
    elif x == second:   c2 = c2 + 1
print NONE if second == NEG, else second and c2
```

1 pass, a few comparisons per score: O(n) time and O(1) extra memory. We do not even need to store the scores.

There is also a middle road: sort the scores, then walk down from the top, skip all copies of the top score, and count the copies of the next one. That is O(n log n), easy to get right, and fast enough here. The 1-pass method is shorter and does not need the array at all, so it is our main solution.

Let's run the 1-pass method on Example 3 as well, because it is the case that breaks careless code. The scores are -8, -3, -20, -3, -8. -8 arrives: it beats the start value, so `best = -8`, 1 player. -3 arrives: a new top, so -8 moves down to `second` with 1 player, and `best = -3`. -20 is below `second`: nothing. -3 again: a tie at the top, `c1 = 2`. -8 again: a tie at second, `c2 = 2`. The answer is `-8 2`. Every step compared real scores with real scores; the start value was only used once, for the very first score.

And the sorted middle road on Example 1: sorted, the scores are -10 12 40 60 60 75 75. Start at the end and step left past every 75: 2 steps. Now we stand on 60, the silver score. Step left past every 60 while counting: 2 players. If we had walked off the left end while skipping the top score, every score would have been equal, and the answer would be `NONE`.

Now the tempting wrong turns.

**Wrong turn 1: sort and take `a[n - 2]`.** After sorting, the 2nd largest **element** is at position `n - 2`. **But this gives the wrong answer!** On Example 1 the sorted list is -10 12 40 60 60 75 75, and `a[n - 2]` is 75, the top score again. The program prints `75 2` instead of `60 2`. On Example 2 it prints `-5 4` instead of `NONE`. The 2nd largest element is not the 2nd largest **different** value. If you sort, you must skip the copies of the top score first.

**Wrong turn 2: start at 0.** Many people write `best = 0, second = 0`, the way they would start a running total. **But this gives the wrong answer!** On Example 3 every score is negative. No score is greater than 0, so `best` and `second` stay 0, no player has the score 0, and the program prints `NONE` instead of `-8 2`. It also fails when the gold score is positive and the silver one is negative, like `5 -2 -2 -7`: -2 is never "more than 0", so `second` stays 0. The start value must be lower than every possible score, which the limits in step 1 told us: -10^9.

**Wrong turn 3: the brute force in C++.** The O(n²) loop is correct. But for `n = 200000` it needs 4·10^10 comparisons. On our machine it ran for about 17 seconds. The verdict is Time Limit Exceeded.

> **Note:** "Initialise the maximum to 0" is a habit from problems where all values are positive. Read the lower limit of the values every time. If it is below 0, your start value must be below it too.

**C++.** `long long best = LLONG_MIN, second = LLONG_MIN;` from `<climits>` (included by `bits/stdc++.h`). The scores fit in `int`, but using `long long` for the sentinels keeps the comparison simple.

**Java.** `long best = Long.MIN_VALUE, second = Long.MIN_VALUE;`. Read with `BufferedReader` and `StringTokenizer`, because 200000 numbers with `Scanner` would be slow.

**Python.** Any number below -10^9 works as the start value, for example `-(10**18)`. `float('-inf')` would work as well, but then you compare floats with integers; a plain integer is cleaner.

**JavaScript.** `-Infinity` is a real `number` lower than every score, and it compares correctly with integers.

## Writing The Solution

Step 3 is the code. The 4 cases are an `if / else if` chain, and the order of the tests matters. Checks before typing:

- Do `best` and `second` start below -10^9, not at 0?
- Is `x > best` tested first, and does it move `best` and `c1` into `second` and `c2` before overwriting them?
- Is `x == best` tested before `x > second`, so a tie at the top is not taken as a new second?
- Does a score below `second` change nothing?
- Is `NONE` printed exactly when `second` was never set?

[[code-tabs]]

The C++ and Java versions are the same chain of 4 tests. Python uses tuple assignment, `second, c2 = best, c1`, which moves both values at once.

## Testing / Reflection

Step 4 is the check. Let's watch Example 1, score by score.

[[visual:silver-dry-run]]

40 arrives: it beats the start value, so `best = 40`, 1 player. 75 arrives: a new top, so 40 moves down to `second` with 1 player, and `best = 75`. -10 is below `second`, so nothing happens. 75 again: a tie at the top, `c1 = 2`. 60 lies between 40 and 75, so it is the new `second`, 1 player. 60 again: a tie at second, `c2 = 2`. 12 is below 60, nothing happens. The answer is `60 2`.

The edge cases from step 2, by hand:

- `7 7`: 7 becomes `best`, the second 7 ties it. `second` is never set: `NONE`.
- `9 9 9 9 9 4`: `c1` grows to 5; 4 becomes `second`: `4 1`.
- `5 -2 -2 -7`: 5 is `best`, -2 becomes `second`, -2 ties it, -7 is lower: `-2 2`. The start-at-0 version prints `NONE`.
- `0 0 -1 0 -1`: `best = 0` with 3 players, `second = -1` with 2: `-1 2`.
- `3 1 2 3 2`: 3, then 1 as second, then 2 replaces 1 as second, then 3 ties the top, then 2 ties the second: `2 2`.

A 1-minute check on your own machine catches all 3 wrong turns before any script: run the 3 samples. Example 1 catches `a[n - 2]` (it prints 75), Example 2 catches a missing `NONE`, and Example 3 catches the start at 0. Then make 1 file with 200000 scores, for example with `python3 gen.py`, and time your program on it. If it takes more than a blink, you have an O(n²) loop somewhere.

### A tiny stress test

The brute force builds sets of higher scores; our solution keeps 4 variables. They share nothing, which makes them good checkers of each other:

```
for t in $(seq 1 500); do
  echo "$t 8 small" | python3 gen.py > in.txt
  python3 brute.py < in.txt > want.txt
  ./fast < in.txt > got.txt
  cmp -s want.txt got.txt || { echo "differs on test $t"; cat in.txt; break; }
done
```

With 8 scores from -5 to 5, ties at the top, ties at second, all-equal lists and all-negative lists all appear many times in 500 rounds. If your `if` chain has the tests in the wrong order, this loop finds it in seconds.

> **Note:** The order of the `if` tests is a classic hiding place for bugs. Try swapping `x == best` and `x > second` in your own code and run the stress test: it fails at once, on the first input where a score ties the top.

**Time complexity:** O(n): 1 pass with at most 4 comparisons per score.

**Space complexity:** O(1) extra; we do not need to keep the scores.

Interesting observations:

- **Keeping a small summary beats keeping everything.** 4 variables are enough to answer a question about 200000 scores.
- **The start value is part of the algorithm.** It must be below every possible input, and the limits tell you where that is.
- **"Different" changes the data structure in your head:** you keep scores, not players.

How we tested it:

- The brute force checked every sample, edge and small random test.
- Lists where the top score repeats catch `a[n - 2]`.
- Lists of only negative scores, and a positive gold with a negative silver, catch the start at 0.
- 200000 scores catch the O(n²) loop.
- Lists where every score is equal check `NONE` at the largest size.

Common mistakes:

- `a[n - 2]` after sorting, without skipping ties.
- `best = 0` or `second = 0` as the start value.
- Testing `x > second` before `x == best`, so a tie at the top becomes a "new second".
- Forgetting `c2 = c1` when a new top pushes the old best down.

Related problems in this chapter: `triangle-from-sticks` (sort, then look at neighbours near the top) and `window-of-k-sum` (another 1-pass problem where the start value of the best answer is a trap).

Interview follow-ups:

- **What if we need the k-th highest different score?** Sort, remove duplicates, and take the k-th from the end: O(n log n). For a small `k`, keep a sorted list of at most `k` different scores while reading.
- **What if scores arrive as a stream and we must answer after each one?** The 1-pass method already does that: after each score, `second` and `c2` are the answer so far.
- **What if there are many queries, each asking about a range of players?** Then a segment tree whose nodes store the top 2 different values and their counts answers each query in O(log n); merging 2 nodes uses the same 5 cases.

**Revision card:** 1 pass with `best, c1, second, c2`, all starting below every score. A new top pushes the old best down; a tie adds to a count; a score in between becomes the new second; a lower score changes nothing. `NONE` if `second` was never set. O(n).

**Read the 3 small words first: different scores, negative values and NONE decide this problem, not the loop.**
