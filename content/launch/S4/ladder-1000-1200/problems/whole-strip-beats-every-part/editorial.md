## Problem

**Given `t` arrays `a[1..n]` (values can be negative), decide for each one whether the sum of the whole array is strictly greater than the sum of every other block of consecutive elements.**

```
Input:
1
5
3 -1 4 -1 5

Output:
YES
```

The whole strip earns `3 - 1 + 4 - 1 + 5 = 10`. The best block that is not the whole strip is plots 3 to 5, which earn `4 - 1 + 5 = 8`. Every other block earns 8 or less. 10 is strictly more than all of them, so the answer is `YES`, even though 2 plots inside lost money.

## Understand The Problem

Let's not jump to code. First let's be exact about which blocks we compare with, because the whole problem hides in the words "every block except the whole strip".

A block is plots `l..r` with `1 ≤ l ≤ r ≤ n`. There are `n · (n + 1) / 2` of them. Exactly 1 of them is the whole strip, `l = 1` and `r = n`. All the others are what the son can pick. We need the whole strip to beat **each** of them.

Now the details that decide the output:

- **Strictly more.** If any other block earns the same as the whole strip, the answer is `NO`. Example 2 shows it: in `5 -5 5`, plot 1 alone earns 5, the same as the whole strip.
- **Profits can be negative or 0.** A losing plot inside the strip is fine (Example 1), but a losing plot at an end usually is not, because the block without it earns more.
- **Blocks are not empty.** The son keeps 1 or more plots. There is no "keep nothing" option with total 0.
- **`n ≥ 2`.** So there is always at least 1 other block, for example plot 1 alone.
- **`t` strips in 1 file,** each answered on its own line.

The shape of the solution, before we know it:

```
read a strip -> total = sum of all plots -> best = largest total of a block that is not the whole strip -> YES if total > best
```

> **Note:** "Strictly more than every X" is the same as "strictly more than the **largest** X". Turning a "for every" condition into a single maximum is often the first step from a slow solution to a fast one.

### Questions about the input

- How many plots? **From 2 to 2 · 10^5 in a strip,** and at most 2 · 10^5 over the whole file.
- How big is a profit? **From -10^9 to 10^9.**
- How many strips? **Up to 10^4.** Many of them are tiny, so the answer must not do heavy work per strip.

### Questions about the output

- How big can a total get? **Up to `2 · 10^5 · 10^9 = 2 · 10^14` in size.** That needs `long long` in C++ and `long` in Java. Even 3 plots of 10^9 make 3 · 10^9, more than `2^31 - 1`.
- What do we print? **`YES` or `NO`,** in capitals, 1 line per strip.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

The statement does not name a tool, so let's read the clues. We compare the whole strip with **the best block**: "more than every block" means "more than the maximum block total". "The largest total of a block of consecutive elements" is the maximum subarray problem from the chapter "Subarrays and Kadane". The twist is the exception: the whole strip itself must not be in the competition. So the real question is: **what is the best block that is not the whole strip, and how do we find it without trying them all?**

How would you spot this in a contest? Read the condition word by word. "Strictly more than **every** block" asks for a maximum. "**Block** of plots next to each other" says subarray, so the maximum is a maximum subarray sum. "**Except** the whole strip" says the usual answer must be changed, and the right reflex is to describe the allowed blocks by what they leave out. A block that leaves out nothing is the whole strip, so every allowed block leaves out at least 1 plot at an end. That last sentence is the key to the O(n) solution, and it took no algorithm at all, only a careful look at the words.

Let's work out a few cases by hand first.

**Example 1:** `3 -1 4 -1 5` → `YES`.

**Why this example?** It has losing plots, but only inside. Every block that drops an end plot drops a positive plot, so it earns less. It shows that negatives alone do not make the answer `NO`.

**Example 2:** 3 strips: `5 -5 5`, `2 6 -9 3`, `-1 -1` → `NO`, `NO`, `NO`.

**Why this example?** It shows the 3 ways to lose. In `5 -5 5`, plot 1 alone **ties** the whole strip (5 and 5), and a tie is a `NO`. In `2 6 -9 3`, the block of plots 1 and 2 earns 8, much more than the whole strip's 2: a block in the **front** wins. In `-1 -1`, every total is negative, and plot 1 alone (-1) beats the whole strip (-2).

**Example 3:** `1000000000 1000000000 1000000000` → `YES`.

**Why this example?** The whole strip earns 3 · 10^9 and the best other block earns 2 · 10^9. The first is above `2^31 - 1`, about 2.1 · 10^9, so a program with 32-bit sums sees garbage.

Let's start from index 0 on Example 1 and list blocks by where they start. The profits are `a[0..4] = 3, -1, 4, -1, 5`, and the total is 10.

- Blocks starting at plot 1: `3`, `2`, `6`, `5`, and `10` (the whole strip, not allowed).
- Blocks starting at plot 2: `-1`, `3`, `2`, `7`.
- Blocks starting at plot 3: `4`, `3`, `8`.
- Blocks starting at plot 4: `-1`, `4`.
- Block starting at plot 5: `5`.

The largest of these is 8, plots 3 to 5. Notice that it beats plots 2 to 5 (7), because plot 2 is a loss: the best other block simply drops the losing plots near an end. 10 is more than 8, so `YES`. A list like this has 15 numbers for just 5 plots, and it is easy to miss one by hand; that is why we will let a checker do the comparing.

Observations:

- **Every block except the whole strip misses plot 1 or plot `n`.** If a block contained both plot 1 and plot `n`, it would contain everything between them, and it would be the whole strip.
- **So every other block lies inside `a[1..n-1]` or inside `a[2..n]`.** And every block inside those 2 parts is a block that is not the whole strip. The 2 parts describe exactly the son's choices.
- **The best other block is the larger of 2 maximum subarray answers:** one for `a[1..n-1]`, one for `a[2..n]`.
- **A tie must be `NO`.** So the final test is `total > best`, not `total >= best`.

### Brute force

The plain way tries every block with a running sum.

```
ok = true
for l = 1 to n:
    s = 0
    for r = l to n:
        s = s + a[r]
        if (l, r) is not (1, n) and s >= total: ok = false
print ok ? YES : NO
```

It is clearly correct: it checks every block the son could pick, and `>=` catches ties. How slow is it? It visits `n · (n + 1) / 2` blocks. For `n = 2 · 10^5` that is about **2 · 10^10** additions. Fast C++ does maybe 10^9 simple steps per second, so this takes many seconds, and the limit is 1 second. Even stopping at the first bad block does not save it: when the answer is `YES`, no block is bad, and every block must be checked. Our largest tests are `YES` strips of 2 · 10^5 plots for exactly this reason. On small tests it is a perfect checker, and it is our `brute.py`.

> **Note:** An "early exit" makes a brute force fast only on the inputs where it exits. Always ask which answer forces it to finish, and make sure the tests contain big inputs with that answer.

### Optimal

We need the best block inside a part of the array. That is Kadane's pass. Walk from left to right and keep `cur`, the best total of a block that **ends at the current plot**:

```
cur = max(a[i], cur + a[i])
```

Either the best block ending at `i` is plot `i` alone, or it is the best block ending at `i - 1` with plot `i` added. Nothing else can end at `i`. Keep `best` as the largest `cur` seen.

So the plan for 1 strip:

1. `total = a[1] + ... + a[n]`.
2. Kadane on `a[1..n-1]`, Kadane on `a[2..n]`. `best` = the largest `cur` from both passes.
3. Print `YES` if `total > best`, else `NO`.

Let's walk Example 1. Pass 1 covers plots 1 to 4 (`3 -1 4 -1`):

```
plot:  1   2   3   4
a:     3  -1   4  -1
cur:   3   2   6   5
best:  3   3   6   6
```

Pass 2 covers plots 2 to 5 (`-1 4 -1 5`):

```
plot:  2   3   4   5
a:    -1   4  -1   5
cur:  -1   4   3   8
best:  6   6   6   8
```

`best = 8` (plots 3 to 5, as in the hand list). `10 > 8`, so `YES`.

Now Example 2's first strip, `5 -5 5`, total 5. Pass 1 on `5 -5`: `cur` is 5, then 0; best 5. Pass 2 on `-5 5`: `cur` is -5, then 5; best stays 5. `5 > 5` is false, so `NO`. The tie is caught because the comparison is strict.

The other 2 strips of Example 2 go the same way. For `2 6 -9 3` the total is 2. Pass 1 on `2 6 -9` gives `cur` = 2, 8, -1, so `best` is already 8, and `2 > 8` fails: `NO`. For `-1 -1` the total is -2. `best` starts at `a[1] = -1`, pass 1 on `-1` keeps it, pass 2 on `-1` keeps it, and `-2 > -1` fails: `NO`. Both match the hand reasons: a front block that earns more, and a single plot that loses less than the whole strip.

**Why is it correct?** Every block other than the whole strip misses plot 1 or plot `n`, so it lies inside `a[1..n-1]` or `a[2..n]`, and Kadane's pass on that part considers it (its total is at most the `cur` at its last plot, and `cur ≤ best`). Conversely, every `cur` is the total of a real block inside 1 of the 2 parts, and such a block is never the whole strip. So `best` is exactly the largest total among the son's choices. The whole strip beats all of them strictly exactly when `total > best`.

Why does `cur = max(a[i], cur + a[i])` give the best block ending at `i`? A block ending at `i` is either `[i]` alone or `[j..i]` with `j < i`, and the best `[j..i]` is the best block ending at `i - 1` plus `a[i]`. That is the whole of Kadane's idea, and it is why the pass is O(n).

There is a second way to see the same answer, and it gives a nice check. The whole strip is the sum of a block and the plots outside it. If a block `[l..r]` is not the whole strip, the plots outside it are a **prefix** `a[1..l-1]` and a **suffix** `a[r+1..n]`, at least 1 of them not empty. The whole strip beats the block exactly when those outside plots add up to more than 0. Taking the block to be "all but a prefix" or "all but a suffix", we get:

```
YES  <=>  every proper prefix a[1..k] (k < n) has sum > 0
          and every proper suffix a[k..n] (k > 1) has sum > 0
```

And this is also enough: for a general block, the outside part is a proper prefix plus a proper suffix (at least 1 of them non-empty), each with a positive sum or empty, so it adds up to more than 0. That is an O(n) check with 2 running sums, and many people find it easier to prove. The 2 views give the same answers on every test.

Here is that check as code, the same in spirit in both languages. 1 running sum grows from the left over the first `n - 1` plots, 1 grows from the right over the last `n - 1` plots, and any sum that is not above 0 means `NO`:

```cpp
long long left = 0, right = 0;
bool ok = true;
for (int k = 0; k < n - 1; k++) {
    left += a[k];             // a[0..k], a proper prefix
    right += a[n - 1 - k];    // a[n-1-k..n-1], a proper suffix
    if (left <= 0 || right <= 0) ok = false;
}
```

```java
long left = 0, right = 0;
boolean ok = true;
for (int k = 0; k < n - 1; k++) {
    left += a[k];             // a[0..k], a proper prefix
    right += a[n - 1 - k];    // a[n-1-k..n-1], a proper suffix
    if (left <= 0 || right <= 0) ok = false;
}
```

The loop stops at `k = n - 2`, so neither sum ever becomes the whole strip. On Example 1 the prefixes are 3, 2, 6, 5 and the suffixes are 5, 4, 8, 7: all positive, `YES`. On `1 2 3 -6` the first suffix is -6: `NO`.

Now the tempting wrong turns.

The first is to run Kadane over the **whole** strip and say `YES` when its best equals the total. The idea is "the whole strip is the best block". On Example 2's `5 -5 5`, Kadane over everything finds 5, which equals the total, so it prints `YES`. **But this gives the wrong answer!** Plot 1 alone also earns 5. "The whole strip is **a** best block" is not the same as "the whole strip beats every other block". The lesson: when a condition says "strictly", the comparison operator carries it, and a maximum that includes the thing you compare against cannot tell a tie from a win.

The second is to check only 1 side. "Every proper prefix must be positive" sounds like the whole condition, because the strip "grows" from plot 1. On `1 2 3 -6` every prefix of 1, 2 or 3 plots is positive, so this prints `YES`. But plots 1 to 3 earn 6, more than the whole strip's 0. The last plot is a loss, and only a suffix check sees it. The 2 conditions are symmetric, and both are needed.

The third is a subtle one that turns out harmless here: starting `best` at 0, as many Kadane codes do when an empty block is allowed. Could it change an answer? It only matters when every real block is negative. Then the total is negative too, and both 0 and the real best are at least the total, so the answer is `NO` either way. It is worth checking such a case, but in this problem it does not break anything. In other problems it does, so start `best` at a real block, like `a[1]`.

The fourth is 32-bit sums. Every profit fits in an `int`, but Example 3's whole total is 3 · 10^9. In 32 bits, 3 · 10^9 wraps to -1294967296, and the program prints `NO`.

**C++: 2 Kadane passes, 64-bit sums.**

```cpp
long long total = 0;
for (auto &x : a) total += x;
long long best = a[0];
for (int pass = 0; pass < 2; pass++) {
    int lo = (pass == 0) ? 0 : 1, hi = (pass == 0) ? n - 2 : n - 1;
    long long cur = 0;
    for (int i = lo; i <= hi; i++) {
        cur = max(a[i], cur + a[i]);
        best = max(best, cur);
    }
}
cout << (total > best ? "YES" : "NO") << "\n";
```

With 0-based indices, pass 1 is `a[0..n-2]` (without the last plot) and pass 2 is `a[1..n-1]` (without the first). `cur` restarts at 0 for each pass, so the first `max(a[lo], 0 + a[lo])` is just `a[lo]`. `best` starts at `a[0]`, a real block that is not the whole strip.

**Java: the same with `long`.**

```java
long total = 0;
for (int i = 0; i < n; i++) total += a[i];
long best = a[0];
for (int pass = 0; pass < 2; pass++) {
    int lo = (pass == 0) ? 0 : 1, hi = (pass == 0) ? n - 2 : n - 1;
    long cur = 0;
    for (int i = lo; i <= hi; i++) {
        cur = Math.max(a[i], cur + a[i]);
        best = Math.max(best, cur);
    }
}
out.append(total > best ? "YES\n" : "NO\n");
```

`a` is a `long[]`, so `cur + a[i]` is computed in 64 bits. With `n` up to 2 · 10^5 numbers and 10^4 strips, read with the `In` reader and collect the answers in a `StringBuilder`.

## Writing The Solution

If the "misses an end" idea is clear, this part is short. Sanity checks first:

- Do the 2 passes cover exactly `a[1..n-1]` and `a[2..n]`, and never the whole strip as 1 block?
- Does `cur` restart for the second pass?
- Does `best` start at a real block (`a[1]`), not at a value that might be too high?
- Is the final test strict, `total > best`?
- Are all sums 64-bit?
- Do you print `YES` / `NO` in capitals, 1 per strip?

[[code-tabs]]

All 5 programs read a strip, add up its total, run Kadane's pass on the strip without its last plot and on the strip without its first plot, and compare strictly. C++, Java and C use 64-bit integers. JavaScript numbers are exact up to 2^53, about 9 · 10^15, so sums of 2 · 10^14 are safe. Java and C++ collect the output and print it once.

## Testing / Reflection

Let's run the code on Example 1 and watch the 2 passes.

[[visual:strip-dry-run]]

Pass 1 sees `3 -1 4 -1` and reaches a best of 6 (plots 1 to 3). Pass 2 sees `-1 4 -1 5` and reaches 8 (plots 3 to 5). The total 10 is larger than 8, so `YES`.

**Time complexity:** O(n) per strip: 1 pass for the total and 2 Kadane passes of `n - 1` plots each, so about `3n` steps, and O(2 · 10^5) for the whole file. The brute force is O(n²), about 2 · 10^10 block sums for 1 strip of 2 · 10^5 plots.

**Space complexity:** O(n) to hold the strip. The prefix and suffix view can even be done in O(1) extra space with 2 running sums.

Interesting observations:

- **"Every other block" has a simple shape.** It misses an end, so 2 Kadane passes on 2 slightly shorter arrays cover it exactly.
- **"Strictly more than every" is "strictly more than the largest".** The strict sign then decides ties.
- **The outside of a block is a prefix plus a suffix.** That turns the question into "are all proper prefixes and suffixes positive", a different proof of the same rule.
- **Negative inside is fine, negative at the edges is not.** The edges are exactly what the prefix and suffix checks look at.
- **An empty block would not change the answer here,** but only because a `YES` needs a positive total. That kind of "does it matter?" check is worth doing every time.

How we tested it:

- The O(n²) brute force checked every small test.
- Strips built to be `YES` with many losing plots inside, so a careless "all must be positive" idea fails.
- Strips with a tie: a pair `x, -x` in front of a `YES` strip, so the rest of the strip ties the whole. This catches "Kadane over everything equals the total".
- Strips whose last 2 plots are `y, -y`, so a block ending at the last plot is not positive. This catches "prefixes only".
- Strips of 10^9 everywhere, up to 6 · 10^4 plots, against 32-bit sums.
- `YES` strips of 2 · 10^5 plots, where the brute force has no early exit and needs about 2 · 10^10 steps.
- 10^4 tiny strips in 1 file, so per-strip work and output must be light.

A few edge tests, worked by hand, show what each one is for:

- `0 5`: plot 2 alone earns 5, the same as the whole strip. A tie, so `NO`. Only a strict test gets it right.
- `2 -1 2`: the total is 3; the best other blocks are the 2 single end plots with 2 each. `YES`, with a loss inside.
- `1 2 3 -6`: all prefixes are positive, but plots 1 to 3 earn 6 and the whole strip earns 0. `NO`, and only the suffix side sees it.
- `4 -2 -2 5 -1 2`: plots 1 to 3 earn exactly 0, so plots 4 to 6 earn the same as the whole strip, 6. `NO` by a tie hidden in the middle of the strip.
- `0 0` and `0 0 0`: every block earns 0, the same as the whole. `NO` twice.

Common mistakes:

- Treating a tie as a win, through `>=` or through "the best block equals the total". This is the strict vs non-strict trap; in the stage list it sits next to the **comparator with <=** mistake, because both put an equals sign where the rule has none.
- Checking prefixes only (or suffixes only): a forgotten case. The 2-sided rule comes from the chapter "Prefix sums".
- 32-bit sums: stage mistake **overflow**.
- Running Kadane over the whole array, so the whole strip competes with itself. The chapter "Subarrays and Kadane" gives the pass; this problem asks you to choose its range carefully.
- Trying all blocks, which times out on `YES` strips.
- Starting `best` at 0 in problems where every block can be negative: harmless here, wrong in many relatives, as the chapter "Subarrays and Kadane" warns.

Related problems in this ladder: `price-orders-in-bulletins` (a range rule turned into running sums), `telegraph-retries-letter-count` (prefixes everywhere), and `quarter-turn-board-repaint` (a short proof decides what to compare).

Interview follow-ups:

- **What if the son must keep at least `k` plots?** The other blocks are still those that miss an end, but now with length at least `k`. Use the minimum-length version of Kadane: the best block ending at `i` with length `≥ k` is `pre[i] - min(pre[0..i-k])`.
- **What if he may keep 2 separate blocks?** Then compute, for every split point, the best block on the left and the best block on the right (2 Kadane passes, one from each side), and combine.
- **What if we must print the best other block, not just YES or NO?** Track where `cur` restarted and where `best` was last improved in the pass that found it.
- **What if the strip is a circle, so a block may wrap around?** A wrapping block is the whole circle minus a non-wrapping block in the middle, so the best wrapping total is `total - (smallest block)`. Handle both kinds, and still exclude the whole circle.
- **What if the profits change between questions?** A segment tree that stores, for each segment, its total, best prefix, best suffix and best block can answer "best block in a range" in O(log n) after each update. That is a later stage.
- **What if `n = 1` were allowed?** Then the son has no block to pick, and "beats every other block" is true with nothing to check: `YES`. Our code would have to change, because it starts `best` at `a[1]`, which would then be the whole strip itself.
- **What if we must also say by how much the whole strip wins?** Print `total - best`. It is positive exactly for a `YES`, and it tells Ramdeen how much he loses by keeping only the best piece.

**Revision card:** every block except the whole misses `a[1]` or `a[n]`; Kadane (`cur = max(a[i], cur + a[i])`) on `a[1..n-1]` and on `a[2..n]`; `YES` iff `total > best`, strictly; same as "all proper prefixes and suffixes > 0"; O(n), 64-bit.

**When something must beat every part of itself, describe the parts by what they leave out; here every part leaves out an end, so 2 short Kadane passes and 1 strict comparison settle it.**
