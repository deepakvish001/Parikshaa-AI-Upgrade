## Problem

**A survey team measures the height of a road at `n` posts in a row. A flat stretch is a group of consecutive posts with the same height. Print the length of the longest flat stretch and the post where it starts. If several stretches share the longest length, print the earliest one.**

```
Input:
8
3 3 5 5 5 2 5 5

Output:
3 3
```

The stretches are `3 3` (posts 1 to 2), `5 5 5` (posts 3 to 5), `2` (post 6) and `5 5` (posts 7 to 8). The longest has length 3 and starts at post 3. Note that the 5 at posts 7 and 8 do not join the earlier 5s: post 6 breaks the stretch.

We follow the 4 steps of this chapter: understand, plan, code, check.

## Understand The Problem

**Step 1: understand.** Restate it.

> **Note:** Restated: "cut the list into blocks of equal neighbours; report the size and the first index of the biggest block, taking the first one on a tie". The word **consecutive** is the key. Equal heights that are apart do not count together.

Break the statement into parts:

- **Consecutive posts, same height.** Order matters; we may not sort.
- **Two numbers to print.** The length, then the starting post.
- **Posts are numbered from 1.** Arrays in code start at 0, so we add 1 when we print.
- **Tie: the earliest wins.** This rule changes the code, as we will see.

### Questions about the input

- How many posts? **1 to 10^5.**
- How high? **1 to 10^6.** They fit in an `int`.
- Can a stretch have length 1? **Yes.** A single post is a stretch.

### Questions about the output

- What if every post has a different height? Every stretch has length 1, so the answer is `1 1`.
- What if every post has the same height? The answer is `n 1`.

## Coming Up With The Solution

**Step 2: plan.** Small examples, edge cases, brute force, observation.

**Example 1:** `4 4 1 7 7 5` → `2 1`.

**Why this example?** 2 stretches have length 2: posts 1 to 2 and posts 4 to 5. The rule says the earliest wins, so we print post 1.

**Example 2:** `1 2 3 3 3` → `3 3`.

**Why this example?** The longest stretch is the last one. No different height comes after it to "end" it, which breaks a common way of coding this.

**Example 3:** `6 6 7 6 6` → `2 1`.

**Why this example?** There are 4 posts of height 6 in total, but not in a row. The answer is 2, not 4.

Edge cases found in this step:

- Only 1 post: the answer is `1 1`.
- All posts equal: the answer is `n 1`.
- All posts different: the answer is `1 1`.
- The longest stretch at the very end.
- A tie for the longest length.

### Brute force

Start a walk at every post `i`, and go right while the height stays the same:

```
best = 0
for i in 0 .. n-1:
    j = i
    while j < n and h[j] == h[i]: j = j + 1
    if j - i > best: best = j - i, start = i
```

It is correct, and the strict `>` keeps the earliest start. But if all 10^5 posts are equal, the walk from post `i` goes all the way to the end. That is about n²/2 = 5 · 10^9 steps. Too slow.

### Optimal

**Observation:** the brute force walks the same stretch many times. When we start at post `i` inside a stretch, we only see a shorter piece of a stretch we already measured. So every stretch should be measured only once, from its first post.

Walk the posts once. Keep `runStart`, the first post of the current stretch. At each post `i`, if `h[i]` differs from `h[i − 1]`, the stretch from `runStart` to `i − 1` has just ended. Its length is `i − runStart`. Compare it with the best, then start a new stretch at `i`.

There is one trap. **The last stretch never meets a different height**, so the "it just ended" check never fires for it. We fix this with a wall: let `i` run up to `n`, and treat `i == n` as "the stretch ends here". Now every stretch, the last one too, is closed by the same code.

A tempting change is to compare with `>=` so that "equal is also fine". **But this gives the wrong answer!** On `4 4 1 7 7 5` the stretch at post 4 has the same length as the one at post 1, and `>=` replaces the earlier one. The output becomes `2 4`. Only a strict `>` keeps the earliest stretch.

> **Note:** The ending condition "`i == n` or the height changes" is a common pattern. Any time you group neighbours in one pass, ask: who closes the last group?

## Writing The Solution

**Step 3: code.** Pseudocode with a helper:

```
longestFlat(h):
    bestLen = 0, bestStart = 0, runStart = 0
    for i in 1 .. n:
        if i == n or h[i] != h[i-1]:
            runLen = i - runStart
            if runLen > bestLen: bestLen = runLen, bestStart = runStart
            runStart = i
    return bestLen, bestStart + 1
```

Sanity checks:

- Does the loop run to **`i == n`**, inclusive? And is `i == n` tested **before** `h[i]`? Otherwise `h[n]` is read outside the array.
- Is the comparison a **strict** `>`?
- Is the start printed as `bestStart + 1`, a post number, not an index?
- Does `n = 1` work? The loop runs once, with `i = 1 = n`, and gives `1 1`.
- In C++, read with `cin` after `ios::sync_with_stdio(false)`. In Java, use `StreamTokenizer`, not `Scanner`.

[[code-tabs]]

> **Note:** In C++ and Java the `||` operator stops at the first true part. So `i == n || h[i] != h[i - 1]` never touches `h[n]`. Swap the 2 parts and the C++ program reads past the array, and the Java program throws an exception.

## Testing / Reflection

**Step 4: check.** Run the samples. Run the edge cases from step 2: 1 post, all equal, all different, the longest at the end, and a tie. Then stress test against the brute force on random short lists with heights from 1 to 3. With so few heights, long stretches and ties appear in almost every test.

Let's watch the code on `5 5 2 2 2 9 9`.

[[visual:flat-stretch-dry-run]]

**Time complexity:** O(n), one pass. The brute force was O(n²) when the stretches are long.

**Space complexity:** O(n) for the heights.

What each step gave us:

- **Understand** found the word "consecutive" and the tie rule.
- **Plan** found the last-stretch trap and the observation "measure each stretch once".
- **Code** closed every stretch in one place, with a wall at `i == n`.
- **Check** compared with a brute force on lists full of ties.

Common mistakes:

- Forgetting to close the last stretch.
- Using `>=`, which keeps the latest stretch on a tie.
- Printing the 0-based index instead of the post number.

Related problems in this chapter: `smallest-missing-roll` (edge cases decide the answer) and `window-of-k-sum` (another single pass over a list).

Interview follow-ups:

- What if the latest stretch should win a tie? Change `>` to `>=`. One character, so read the tie rule carefully.
- What if a stretch may differ by at most 1 in height between neighbours? Keep the same pass, and change only the "has the stretch ended?" test.

**In every one-pass grouping, ask who closes the last group.**
