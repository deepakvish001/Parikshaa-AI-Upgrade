## Problem

**Given a fence of `n` planks, each blue (`B`) or white (`W`), and a length `k`, find the fewest white planks we must repaint blue so that some `k` planks in a row are all blue.**

```
Input:
10 4
WBWWBBWBBW

Output:
1
```

The banner covers 4 planks in a row. Planks 5 to 8 are `BBWB`: only plank 7 is white, so 1 repaint is enough. No stretch of 4 planks is already all blue, so the answer cannot be 0. We print 1.

## Understand The Problem

Let's not jump to code. First, let's turn the story into a counting question.

The banner sits on **exactly `k` planks in a row**. Raju only repaints planks behind the banner, and only the white ones: a blue plank is already fine, and a plank outside the banner does not matter. So if we fix where the banner goes, the number of repaints is **the number of `W` in those `k` planks**. Nothing more, nothing less.

That changes the whole problem into this: **among all stretches of `k` planks, find the one with the fewest `W`, and print that count.**

How many stretches are there? With 0-based indices, a stretch that starts at index `start` covers `start, start + 1, ..., start + k - 1`. Its last index must be at most `n - 1`, so `start ≤ n - k`. The starts are `0, 1, ..., n - k`, which is **`n - k + 1` stretches**. In the example, `10 - 4 + 1 = 7`.

Check it at the 2 ends, because that is where off-by-one bugs live. With `k = n` there is `n - n + 1 = 1` stretch, the whole fence. With `k = 1` there are `n` stretches, 1 plank each. Both make sense.

In this chapter we will often name a window by its **last** index `i` instead of its first. The window that ends at `i` is `i - k + 1 .. i`. The first full window ends at `i = k - 1`, and the last ends at `i = n - 1`. Same `n - k + 1` windows, counted from the other side.

The shape of the solution, before we know it:

```
read n, k, s -> for every window of k planks: count its W -> keep the smallest -> print it
```

> **Note:** Turn the story into a count before you code. Here "repaints for a banner" is exactly "white planks in a window". Once you see that, the problem is a standard fixed-window count.

### Questions about the input

- How many planks? **From 1 to 2 · 10^5.**
- How long is the banner? **From 1 to `n`.** `k = n` is allowed: then the banner covers the whole fence.
- What letters can appear? **Only `B` and `W`.** The fence is given as 1 string with no spaces.
- Can the answer be 0? **Yes,** if some stretch is already all blue.
- Can the answer be `k`? **Yes,** if every stretch is all white, for example a fence of only `W`.

### Questions about the output

- Do we print where the banner goes? **No.** Only the number of repaints.
- Can 2 stretches tie? **Yes,** and it does not matter, since we only print the count.
- How big can the answer be? **At most `k ≤ 2 · 10^5`.** A normal `int` is enough.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 10, k = 4`, fence `WBWWBBWBBW` → `1`.

**Why this example?** It has 7 windows with different counts, the best count appears in the middle, and it appears twice. It is small enough to check by eye.

**Example 2:** `n = 7, k = 3`, fence `WBWWWBB` → `1`.

**Why this example?** The windows have 2, 2, 3, 2 and 1 white planks. The only best window is the very last one, planks 5 to 7. A loop that stops 1 window too early prints 2.

**Example 3:** `n = 4, k = 4`, fence `WWWW` → `4`.

**Why this example?** `k = n`, so there is exactly 1 window, the whole fence, and every plank is white. The answer equals `k`. It checks that our first window is counted correctly even when there is no sliding at all.

Let's start from index 0 on Example 1 and count each window by hand. The fence with its indices:

```
index: 0 1 2 3 4 5 6 7 8 9
plank: W B W W B B W B B W
```

- Window `0..3` = `WBWW`: 3 white.
- Window `1..4` = `BWWB`: 2 white.
- Window `2..5` = `WWBB`: 2 white.
- Window `3..6` = `WBBW`: 2 white.
- Window `4..7` = `BBWB`: 1 white.
- Window `5..8` = `BWBB`: 1 white.
- Window `6..9` = `WBBW`: 2 white.

The smallest count is 1. That is the brute force in words: for every window, count its `W`, keep the smallest.

Observations:

- **Repaints of a window = its number of `W`.** The `B` planks cost nothing.
- **There are `n - k + 1` windows,** and the best one can be anywhere: first, middle or last.
- **2 neighbouring windows share `k - 1` planks.** Windows `0..3` and `1..4` share indices 1, 2 and 3. Only index 0 leaves and index 4 enters.
- **So the count changes by at most 1 per step.** It goes up by 1 if a `W` enters, down by 1 if a `W` leaves, and stays if both or neither are `W`.

### Brute force

The plain way counts each window from scratch.

```
best = k
for start = 0 to n - k:
    w = 0
    for j = start to start + k - 1:
        if s[j] == 'W': w = w + 1
    best = min(best, w)
print best
```

Starting `best` at `k` is safe, since no window can have more than `k` white planks. This is clearly correct: it looks at every window and counts every plank in it.

How slow is it? It does `n - k + 1` windows of `k` checks each, so `(n - k + 1) · k` checks. At `k = 1` that is `n`, tiny. At `k = n` it is also `n`, 1 window of `n` planks. The worst is in the middle, near `k = n / 2`: about `n^2 / 4`. For `n = 2 · 10^5` that is **10^10 checks**. A computer does around 10^8 to 10^9 simple steps per second, so this needs many seconds. Our tests use exactly this case, and the brute force in Java runs out of time there. On small tests it is a fine checker, and it is our `brute.py`.

> **Note:** For a cost like `(n - k + 1) · k`, the slow case is not `k = 1` or `k = n` but `k` near `n / 2`. When you test a window solution for speed, try that `k`.

### Optimal

The waste is clear from the observations: windows `0..3` and `1..4` share 3 planks, and we count those 3 planks again. Instead, let's **keep the count and fix it** as the window moves.

Say `w` is the number of `W` in the window that ends at index `i - 1`, which is `i - k .. i - 1`. The next window ends at `i`, which is `i - k + 1 .. i`. Compared with the old one:

- index `i` **comes in**: if `s[i]` is `W`, `w` goes up by 1;
- index `i - k` **goes out**: if `s[i - k]` is `W`, `w` goes down by 1;
- every index in between stays, so nothing else changes.

That is the whole trick of this chapter: **one in, one out**. Each step costs 2 checks, no matter how big `k` is.

So the plan is:

1. Count the `W` in the first window, indices `0 .. k - 1`. That is `k` checks, once.
2. Set `best = w`.
3. For `i = k` to `n - 1`: add `s[i]`, remove `s[i - k]`, and set `best = min(best, w)`.

Let's check the index arithmetic before trusting it. When `i = k`, the plank that goes out is `i - k = 0`, the very first plank. Correct: the window moves from `0..k-1` to `1..k`. When `i = n - 1`, the window is `n - k .. n - 1`, the last window. So the loop visits all windows after the first, `n - k` of them, and together with the first that makes `n - k + 1`. The count matches.

Let's walk Example 1 with the slide. The first window `0..3` = `WBWW` has `w = 3`, so `best = 3`.

- `i = 4`: `s[4] = B` comes in (+0), `s[0] = W` goes out (−1). `w = 2`, window `1..4`. Fewer, so `best = 2`.
- `i = 5`: `s[5] = B` in (+0), `s[1] = B` out (−0). `w = 2`, window `2..5`.
- `i = 6`: `s[6] = W` in (+1), `s[2] = W` out (−1). `w = 2`, window `3..6`.
- `i = 7`: `s[7] = B` in (+0), `s[3] = W` out (−1). `w = 1`, window `4..7`. Fewer, so `best = 1`.
- `i = 8`: `s[8] = B` in (+0), `s[4] = B` out (−0). `w = 1`, window `5..8`.
- `i = 9`: `s[9] = W` in (+1), `s[5] = B` out (−0). `w = 2`, window `6..9`.

We print 1. The counts 3, 2, 2, 2, 1, 1, 2 match the hand count above, which is the best check that the slide is right.

**Why is it correct?** Before the loop, `w` is the count of window `0..k-1`, by direct counting. If `w` is right for the window ending at `i - 1`, then after adding `s[i]` and removing `s[i - k]` it is right for the window ending at `i`, because those 2 windows differ in exactly those 2 planks. So `w` is right for every window, and `best` is the smallest of them all.

Now the tempting wrong turns.

The first is to **count the wrong letter**. "We want blue planks, so let's count `B`" sounds natural. **But this gives the wrong answer!** The cost of a window is the number of planks Raju must paint, and those are the white ones. On Example 2 the window `WWW`, planks 3 to 5, has 0 blue planks, so "fewest blue" prints 0. Yet that window needs 3 repaints, and the true answer is 1. Counting blue and printing `k - maxBlue` would be right, but "fewest blue" is not. The lesson: write down what one unit of the answer costs before you choose what to count.

The second wrong turn is to **look at the first window only**. A learner reads "the banner must cover `k` planks in a row" and pictures it at the left end. On Example 1 the first window needs 3 repaints, but planks 5 to 8 need 1. The banner can go anywhere.

The third is the **loop bound**. Writing `for (i = k; i < n - 1; i++)` stops before `i = n - 1`, so the window that ends on the last plank is never counted. On Example 2 that window is the only one with 1 white plank, and the short loop prints 2. Check it with `k = n - 1`: there are 2 windows, and the loop must run exactly once.

> **Note:** In a sliding loop, `i` is the index that comes in, and it runs from `k` to `n - 1` inclusive. The index that goes out is always `i - k`. If you remember only one line of this chapter, remember that pair.

**C++: count the first window, then slide.**

```cpp
int w = 0;
for (int i = 0; i < k; i++)
    if (s[i] == 'W') w++;
int best = w;
for (int i = k; i < n; i++) {
    w += (s[i] == 'W') - (s[i - k] == 'W');
    if (w < best) best = w;
}
cout << best << "\n";
```

In C++, a comparison like `s[i] == 'W'` is a `bool`, and in arithmetic it becomes 1 or 0. So 1 line adds the plank that comes in and removes the plank that goes out.

**Java: the same, with `charAt` and a small `? :`.**

```java
int w = 0;
for (int i = 0; i < k; i++)
    if (s.charAt(i) == 'W') w++;
int best = w;
for (int i = k; i < n; i++) {
    w += (s.charAt(i) == 'W' ? 1 : 0) - (s.charAt(i - k) == 'W' ? 1 : 0);
    if (w < best) best = w;
}
System.out.println(best);
```

Java does not turn a `boolean` into a number, so we write `? 1 : 0`. Read the fence with `in.next()`, which gives the whole string as 1 token.

## Writing The Solution

If the slide is clear, the code is short. Sanity checks first:

- Do we count `W`, the planks that cost a repaint, and not `B`?
- Is the first window `0 .. k - 1`, counted before the loop?
- Does `best` start from the first window's count?
- Does the slide loop run `i` from `k` to `n - 1`, both included?
- Is the plank that goes out `s[i - k]`, not `s[i - k + 1]`?
- With `k = n`, does the program still print the first window's count?

[[code-tabs]]

All 5 programs count the first window directly, then make 1 pass that adds the plank coming in and removes the plank going out, and keep the smallest count. Python and C++ use the fact that a comparison is 1 or 0; Java and JavaScript use `? 1 : 0`. Every value fits easily in a 32-bit `int`, because a count is at most `k`.

## Testing / Reflection

Let's run the code on Example 1 and watch the count move by at most 1 per step.

[[visual:banner-slide-dry-run]]

The first window has 3 white planks. The slide gives 2, 2, 2, 1, 1 and 2. The best drops to 2 at the first slide and to 1 when planks 5 to 8 are reached, then nothing is smaller.

**Time complexity:** O(n). The first window costs `k` checks, and each of the `n - k` slides costs 2. For `n = 2 · 10^5` that is under 4 · 10^5 steps, against 10^10 for the brute force at `k = n / 2`.

**Space complexity:** O(1) besides the input string: just `w` and `best`.

Interesting observations:

- **A story cost often hides a plain count.** Repaints are white planks; once you see that, the problem is a window count.
- **The count moves by at most 1 per slide.** Only 2 planks change, so only 2 checks are needed.
- **The window's last index `i` runs from `k - 1` to `n - 1`.** The first is counted directly, the rest by sliding.
- **The brute force is slowest at `k` near `n / 2`.** That is where the tests push.
- **`k = n` is the simplest bound test.** There is 1 window and no sliding at all.

How we tested it:

- The brute force, counting every window, checked every small test.
- Tests where the only best window is the last one catch a loop that stops at `n - 2`.
- Tests where the best window is not the first catch a solution that looks at the first window only.
- Tests with few blue planks, where "fewest `B`" and "fewest `W`" differ, catch counting the wrong letter.
- Tests with `k = n`, all `W` and all `B` check the 2 extreme answers, `k` and 0.
- Tests with `n = 2 · 10^5` and `k` near `n / 2` make the brute force do about 10^10 checks.

Common mistakes:

- Counting `B` instead of `W`.
- Looking at the first window only.
- Stopping the slide loop at `i < n - 1`.
- Removing `s[i - k + 1]` instead of `s[i - k]`, which removes a plank that is still inside.
- Starting `best` at 0, which is smaller than every real count except an all-blue window.
- Recounting every window, O(n · k).

Related problems in this chapter: `vowel-rich-window` (the same slide, counting vowels and keeping the largest count), `window-sums-printout` (the same slide with sums, printing every window), and `first-negative-each-window` (a window that needs a little more than a count).

Interview follow-ups:

- **What if Raju can also paint blue planks white, and the banner needs all white?** Count `B` instead; the slide is the same.
- **What if the banner may be any length of at least `k`?** Longer windows never need fewer repaints than the best `k`-window inside them, so the answer does not change.
- **What if we must also print where the banner goes?** Keep the index of the best window, using `<` so the first best window stays.
- **What if Raju has only `r` repaints, and we want the longest all-blue run he can make?** Then the window length is not fixed: grow the right end and shrink the left end while the window has more than `r` white planks. That is the variable-size window, the next chapter.
- **What if the fence is a circle?** Append the string to itself and slide over the first `n + k - 1` letters, or use `i % n`.

**Revision card:** repaints of a window = its `W` count; count `0..k-1`, then for `i = k..n-1` add `s[i]`, remove `s[i - k]`, keep the minimum; `n - k + 1` windows; O(n).

**When neighbouring windows share all but 2 items, never recount them: let 1 item in, let 1 item out, and the answer for every window costs O(1).**
