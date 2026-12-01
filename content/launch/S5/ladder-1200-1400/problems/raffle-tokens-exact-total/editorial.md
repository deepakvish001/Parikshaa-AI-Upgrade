## Problem

**From the tokens `1, 2, ..., n`, choose `k` different ones whose numbers add up to exactly `S`. List the ways in dictionary order (each way written in increasing order) and print the first `m` of them, after a line with how many you print.**

```text
Input          Output
1              3
6 3 10 5       1 3 6
               1 4 5
               2 3 5
```

Three tokens from 1 to 6 make 10 in exactly three ways. That is fewer than `m = 5`, so all three are printed.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a ladder problem with a hidden topic. "List the ways" and "choose `k` of `n`" point to **backtracking**. But `n` can be 60, and there are more than `10^17` groups of 30 tokens. Backtracking survives here only with **pruning**: stopping every branch that cannot lead to a way. The second idea is a small **greedy** fact: the smallest and the largest totals of the remaining tokens are easy to compute, because they use the smallest and the largest tokens.

Let's break the statement into its **key parts**:

- Tokens are the **consecutive** numbers `1 .. n`. This will matter a lot.
- A way is a set of `k` **different** tokens, written in increasing order.
- Its total must be **exactly** `S`.
- Ways are listed in **dictionary order**, and we print only the **first `m`**.
- First the count line, then the ways. With no way at all, just `0`.
- Up to 20 questions, `n ≤ 60`, `S ≤ 2000`, `m ≤ 50`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<vector<int>> firstWays(int n, int k, long long s, int m);  // the first m ways, in order
```

### Questions about the input

- Can `k` be 1? **Yes.** Then the only way is the single token `S`, if `S ≤ n`.
- Can `k` equal `n`? **Yes.** Then the only group is all tokens, with total `n(n + 1) / 2`.
- Can `S` be impossible? **Yes**: too small, too large, or (with `k = 1`) bigger than `n`.

### Questions about the output

- How many lines per question? `1 + c`, where `c = min(m, number of ways)`.
- In what order? Dictionary order: compare the first numbers, then the second, and so on.
- Can there be millions of ways? **Yes**, but we print at most 50.

### Questions about the speed

- How many groups of `k` tokens are there? `C(60, 30)` is about `1.2 · 10^17`. **Far** too many to list.
- So the time must depend on the number of ways we **print**, not on all groups. That is called an **output-sensitive** search.
- How deep is the recursion? At most `k ≤ 60` levels. That is tiny.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 6, k = 3, S = 10   ->  1 3 6 / 1 4 5 / 2 3 5
```

**Why this example?** It is the first sample, small enough to list by hand. It shows the order: `1 3 6` before `1 4 5` (first numbers equal, then 3 < 4), and both before `2 3 5`.

```text
n = 10, k = 4, S = 32, m = 1   ->  5 8 9 10
```

**Why this example?** It is from the second sample. The largest total of 4 tokens is `7 + 8 + 9 + 10 = 34`, and 32 is just below it. Every way uses big tokens. A search that starts with `1 2 3 ...` and only notices "too big" at the end wanders through a huge number of groups that can never reach 32. This is the anti test idea in miniature.

```text
n = 5, k = 2, S = 20   ->  0
```

**Why this example?** Two tokens from 1 to 5 add up to at most 9. The answer is "no way". A good search knows this at the very first step, without trying anything.

### Which tool, and why

The clue "list the first ways in order" is a backtracking clue: build a way one token at a time, in increasing order, and the ways come out in dictionary order by themselves. The size, `C(60, 30)`, says a plain search is hopeless, so we need **pruning with bounds**. The bounds come from a greedy view: the smallest total of `r` more tokens uses the `r` smallest available tokens, and the largest uses the `r` largest. Because the tokens are consecutive, these two bounds are not just limits, they are **exact**: every total between them can be made. So we can stop every dead branch immediately, and the search does work only on branches that end in a way.

### Brute force

Go through all groups of `k` tokens in dictionary order, and keep the ones with total `S`:

```text
for group in all k-subsets of 1..n, in dictionary order:
    if sum(group) == S:
        print group; count += 1
        if count == m: stop
```

In Python, `itertools.combinations` yields the groups in exactly this order, so our `brute.py` is a few lines. For `n ≤ 16` it is fine. For `n = 60` it can take `10^17` steps before it finds a single way, or before it can say there is none.

The natural "first try" in backtracking is a little better: stop a branch when its total is already **above** `S`. Our `slow-only-low-bound.cpp` does that. It fails on the opposite problem: branches whose tokens are too **small** to ever reach `S` are explored to the bottom. When `S` is close to the largest total, almost every branch is like that, and the search runs for ages.

### Optimal

**Step 1: build in increasing order.** A partial way is a list of chosen tokens `path`, all smaller than the next one we may choose. We try the next token `v` from small to large. Because every way is written in increasing order, and we try smaller tokens first at every position, the ways are produced in dictionary order. So "the first `m` ways" are simply the first `m` the search finds.

**Step 2: the two bounds.** Suppose `r` more tokens must be chosen, all at least `v`, and they must add up to `rem`. Then:

- the **smallest** total of `r` tokens from `v .. n` is `v + (v + 1) + ... + (v + r - 1) = r · v + r (r - 1) / 2`;
- the **largest** total is `(n - r + 1) + ... + n`.

If `rem` is outside this range, no way exists from here. If we fix the next token to be `v`, the rest is `r - 1` tokens from `v + 1 .. n` with total `rem - v`, and the largest total of `v` plus the rest is `v + (r - 1) · n - (r - 1)(r - 2) / 2`.

**Step 3: the bounds are exact.** Here is the key fact. With **consecutive** tokens, every total between the smallest and the largest can be made. Start from the smallest choice, `v, v + 1, ..., v + r - 1`. Move the largest token up by 1 until it reaches `n`, then the next one, and so on. Each move raises the total by exactly 1 and keeps the tokens different and increasing. You end at the largest choice, `n - r + 1, ..., n`, having passed through every total in between.

So "the total is between the two bounds" is not just necessary, it is **sufficient**: a branch that passes the test always leads to at least one way.

**Step 4: the loop with the two tests.** In the loop over the next token `v`:

```text
pick(start, r, rem):
    if r == 0: record path; return
    for v in start .. n - r + 1:
        low  = r * v + r * (r - 1) / 2                 # v and the next r - 1 tokens
        if low > rem: break                             # a bigger v only raises low
        high = v + (r - 1) * n - (r - 1) * (r - 2) / 2  # v and the r - 1 largest tokens
        if high < rem: continue                         # v is too small, try a bigger one
        path.push(v); pick(v + 1, r - 1, rem - v); path.pop()
        if m ways are recorded: return
```

The `break` is safe because `low` grows with `v`: once it is too big, every later `v` is worse. The `continue` is needed because `high` also grows with `v`: a small `v` may be too small, but a bigger one may fit.

**Step 5: why it is fast.** Every branch we enter passes both tests, so by Step 3 it leads to a way. So the search never enters a dead branch. Finding one way walks at most `k` levels, and at each level the loop skips at most `n` values of `v`. So each printed way costs at most about `k · n` steps, and the whole question costs about `m · k · n`, which is `50 · 60 · 60 = 180000` steps at most. Compare that with `10^17`.

### Hand run of the first sample

`n = 6`, `k = 3`, `S = 10`. We write `pick(start, r, rem)`.

```text
pick(1, 3, 10):
  v = 1: low = 3 + 3 = 6 <= 10, high = 1 + 2*6 - 1 = 12 >= 10   choose 1
    pick(2, 2, 9):
      v = 2: low = 4 + 1 = 5, high = 2 + 6 = 8 < 9              skip
      v = 3: low = 7, high = 3 + 6 = 9 >= 9                     choose 3
        pick(4, 1, 6): v = 4, 5: high = v < 6, skip; v = 6: choose 6 -> way 1 3 6
      v = 4: low = 9, high = 10                                  choose 4
        pick(5, 1, 5): v = 5: choose 5 -> way 1 4 5
      v = 5: low = 11 > 9                                        break
  v = 2: low = 9 <= 10, high = 2 + 11 = 13                       choose 2
    pick(3, 2, 8):
      v = 3: low = 7, high = 9                                    choose 3
        pick(4, 1, 5): v = 4: skip; v = 5: choose 5 -> way 2 3 5
      v = 4: low = 9 > 8                                         break
  v = 3: low = 12 > 10                                           break
```

Three ways, in dictionary order. Notice that no branch was a dead end: every "choose" led to a way. The skipped values (`v = 2` at the second level, `v = 4, 5` at the third) were rejected **before** going deeper.

### Hand run of a high total

The first question of the second sample, `n = 10`, `k = 4`, `S = 32`, `m = 1`, shows the upper bound at work.

```text
pick(1, 4, 32):
  v = 1: high = 1 + 3*10 - 3 = 28 < 32     skip
  v = 2: high = 29 < 32                     skip
  v = 3: high = 30;  v = 4: high = 31       skip, skip
  v = 5: low = 4*5 + 6 = 26, high = 32      choose 5
    pick(6, 3, 27):
      v = 6: high = 6 + 2*10 - 1 = 25 < 27  skip
      v = 7: high = 26 < 27                 skip
      v = 8: low = 24 + 3 = 27, high = 27   choose 8
        pick(9, 2, 19): v = 9: low = 19, high = 19   choose 9
          pick(10, 1, 10): v = 10            choose 10 -> way 5 8 9 10
```

The search enters only 5 calls in all. The four tokens below 5 are rejected by one formula each, without going deeper. Without the upper bound, the same question makes 352 calls; with `n = 24`, `k = 10` and a total 2 below the top it is 11 calls against more than 4.5 million.

```text
n, k     S (2 below the top)   calls without the upper bound   calls with both bounds
10, 4    32                    352                             5
16, 6    79                    14741                           7
20, 8    130                   263320                          9
24, 10   193                   4537838                         11
```

The left column grows more than 15 times with each step down the table; at `n = 60` it is far beyond anything a computer can do. The right column is just `k + 1`: one call per token of the way, and the root.

### Wrong turns

**Wrong turn 1: only the lower bound.** "Stop when the total is passed" is the first pruning everybody writes. It is right, but it misses the other half: branches that are too small. With `n = 60`, `k = 30` and `S` near the top total `1365`, the search starts `1, 2, 3, ...` and must explore an astronomic number of groups before it accepts that small tokens cannot work. Our anti tests are exactly these.

**Wrong turn 2: an off-by-one in the top total.** The `r` largest tokens are `n - r + 1, ..., n`. Writing `n - r, ..., n - 1` loses token `n`, so branches that need `n` look impossible. The first sample already breaks it: `1 3 6` needs token 6.

**Wrong turn 3: big tokens first.** Trying `v` from `n` down to 1 can be fast too (it is the same search, mirrored), but it finds the **last** ways in dictionary order, not the first. With `m` smaller than the number of ways, the output is wrong. The order of the loop is the order of the output.

**Wrong turn 4: reusing a token.** Calling `pick(v, ...)` instead of `pick(v + 1, ...)` allows `2 4 4`. Tokens must be different.

**Wrong turn 5: counting all ways first.** "Print the count first" tempts some to count **all** ways, which can be astronomic. We only need `min(m, all ways)`, so we stop at `m`. In C, which prints as it goes, we run the same pruned search once to count (stopping at `m`) and once to print.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the loop try `v` upward? Yes, for dictionary order.
- Does it stop at `n - r + 1`? Yes, so `r` tokens still fit.
- Is the `low` test a `break` and the `high` test a `continue`? Yes.
- Does the search return as soon as `m` ways are found? Yes, at every level.
- Is a **copy** of the path saved, not the path itself? Yes. Saving the list object would make every saved way change as the search goes on (trap 3 of the ladder lesson).

A few notes on the languages:

- **C++**: a global `vector<int> path` and `vector<vector<int>> ways`; `ways.push_back(path)` copies.
- **Java**: an `int[] path` with a `depth` index; `Arrays.copyOf(path, depth)` saves a copy.
- **Python**: `ways.append(path[:])`; the slice is the copy.
- **C**: the search prints each way at once; a first pruned pass counts the ways (up to `m`) so the count line comes first.
- **JavaScript**: `path.slice()` copies. Numbers stay small, so plain numbers are exact.

[[code-tabs]]

The pruning is two lines inside the loop, and they are the whole difference between `10^17` steps and a few thousand.

## Testing / Reflection

Let's watch the code on the first sample: each token chosen only when the rest can still be made exactly, and each way recorded when the last token is placed.

[[visual:raffle-tokens-dry-run]]

### What is the time complexity?

Every branch entered leads to a way (Step 3), and we stop after `m` ways. Each way needs at most `k` choices, and each choice loops over at most `n` values. So the **time complexity** is O(m · k · n) per question, at most about `1.8 · 10^5` steps, plus the output. For 20 questions that is a few million steps.

### What is the space complexity?

O(k) for the path and the recursion, plus O(m · k) for the saved ways. The recursion is at most 60 calls deep, so no language needs a bigger stack here, unlike the deep recursions of some other S5 problems.

### The proof that every total in between can be made, once more

Let's check Step 3 on a small case: `r = 3` tokens from `1 .. 6`. The smallest is `1 2 3` (6), the largest `4 5 6` (15). The walk:

```text
1 2 3 (6) -> 1 2 4 (7) -> 1 2 5 (8) -> 1 2 6 (9) -> 1 3 6 (10) -> 1 4 6 (11)
-> 1 5 6 (12) -> 2 5 6 (13) -> 3 5 6 (14) -> 4 5 6 (15)
```

Each step raises one token by 1, the tokens stay different and increasing, and the total rises by exactly 1. So every total from 6 to 15 is reachable. This is why our bounds are exact. With tokens that are **not** consecutive (say `1, 2, 10, 11`), the totals have gaps, and the same bounds would only be necessary conditions; the search could then enter dead branches.

### Reading the code once more

The two tests use the **current** `r`, the number of tokens still to choose **including** `v`. Inside, `high` adds `v` to the `r - 1` largest tokens. It is easy to compute "the `r` largest" instead, which ignores that `v` itself is one of the `r` and is usually smaller than those. That gives a bound that is too generous: still correct (it never rejects a good branch), but no longer exact, so dead branches come back.

The early `return` after `m` ways must be checked **after** the recursive call, at every level. If only the bottom level checked it, the loops above would keep running and print extra ways.

### Why the slow idea is really slow

Take `n = 60`, `k = 30`, `S = 1360` (5 below the top). Every way uses tokens near the top. The lower-bound-only search starts with `1`, then `2`, and so on, and it only learns that a branch is hopeless when the last tokens cannot fill the gap. The number of branches that start with token 1 alone is `C(59, 29)`, about `5.9 · 10^16`. Our C++ version did not finish one such test in 10 seconds. The pruned search rejects `v = 1` at the first level with one `high` test, because `1 + (the 29 largest)` is far below 1360.

### Saving a copy: the classic backtracking trap

The recorded way must be a **copy** of `path`. In Python, `ways.append(path)` stores a reference to the one list that the search keeps changing. After the search, `path` is empty again (every `append` was matched by a `pop`), so every saved "way" prints as an empty line. In C++ `ways.push_back(path)` does copy, because a `vector` is copied by value; in Java, `ways.add(path)` with an `int[]` would store the same array every time, so we save `Arrays.copyOf(path, depth)`. In JavaScript, `path.slice()` is the copy.

This trap is number 3 in the ladder lesson's list of the most common S5 mistakes. A quick test catches it: print the ways of the first sample, and if all lines look the same (or empty), the copy is missing.

### Which bound matters more?

Both bounds are needed for the guarantee, but on a given test one of them does most of the work. For a total near the **bottom**, almost every branch is killed by `low > rem` (the tokens are too big too early), and the plain "stop when passed" search is already fast. For a total near the **top**, almost every branch is killed by `high < rem`. Our anti tests use high totals for exactly that reason: they are where the natural first try has no defence. When you test a pruned search, always try both ends of the range, because a missing bound shows up only on its own side.

### Interesting observations

- The number of ways can be computed by a DP over (tokens used, count, total) in `O(n · k · S)`, but listing them still needs a search. The bounds make the search as fast as the output.
- The ways for `S` and for `k (n + 1) - S` are mirror images: replace every token `x` by `n + 1 - x`. So the "high" anti tests are the mirror of "low" tests. A search with only the lower bound is fast on low totals and slow on high ones.
- The smallest and largest totals are the sums of an arithmetic run, so the bounds are O(1) formulas, not loops.
- The first way can be built without any search at all: at each position take the smallest token that passes both tests. The search does exactly that for the first way, and then backs up only as far as needed for the next one.
- Changing "different tokens" to "tokens may repeat" changes the exact bounds: with repeats, `r` tokens from `v .. n` make every total from `r · v` to `r · n`. Same idea, simpler formulas.

### Quick checks on any answer

- Every printed line has `k` different numbers in increasing order, all between 1 and `n`, with total `S`.
- The lines are in dictionary order, with no repeats.
- The count line equals the number of lines that follow, and it is at most `m`.
- If `S` is below `k (k + 1) / 2` or above `k (2n - k + 1) / 2`, the answer is `0`.

### How our anti tests are built

- **High totals**: `n` close to 60, `k` between a third and two thirds of `n`, and `S` a little below the largest total. The lower-bound-only search wanders through `10^16` and more branches.
- **Impossible totals** just above the top or below the bottom: a good search answers at once.
- **Middle totals** with a huge number of ways: the search must stop after `m`.
- **Small `n`** with every shape, for the brute force comparison.

### How to test your own code

Use `itertools.combinations` (or your own k-subset loop) as the brute force, for `n ≤ 16`, and compare the full output on thousands of random questions, including impossible totals and `m = 1`. Then time a question with `n = 60`, `k = 30` and `S = 1360`: it must answer at once.

### Common mistakes

Most mistakes are about the bounds or the order.

- Only the lower bound.
- The top total of `r` tokens off by one.
- `break` and `continue` swapped.
- Trying tokens from the biggest down.
- Reusing a token.
- Saving the path itself instead of a copy.
- Not stopping after `m` ways, or stopping only at the deepest level.
- Counting all ways before printing.
- Forgetting the count line, or printing it after the ways.

### Edge cases our tests check

One token, a token that is too small, `k = 1`, the largest total of 30 tokens, all 60 tokens, the single biggest token, middle totals with a huge number of ways, the smallest and largest totals of 3 tokens and one beyond each, more ways than `m` and fewer, pairs with many, one and no ways, and many random shapes.

### Where this shows up for real

Choosing items with a fixed total, in order, is everyday work: picking banknote serial numbers for a bundle, choosing roll numbers for a team with a fixed sum of ranks, or listing ticket combinations in a lottery audit. The lesson carries over to every search: compute a lower **and** an upper bound for what the rest of a branch can achieve, and if the bounds are exact, the search costs only as much as its output.

At the fest itself, Gauri can do the search with a pencil. She writes the smallest tokens first, and before writing each new token she asks two quick questions: "if I take the smallest tokens after this one, am I already over?" and "if I take the biggest tokens left, can I still reach the total?" If the first answer is yes, she stops trying bigger tokens at this place. If the second answer is no, she tries the next bigger token. She never has to cross anything out, because every token she writes down ends in a correct way.

### Interview follow-ups

- "Print the number of ways instead." A DP: `ways[c][s]` over the tokens one by one, `O(n · k · S)`.
- "Tokens have arbitrary values, not `1 .. n`." The bounds are still valid but no longer exact, so the search can hit dead ends. Sorting the values and using the same two bounds is still a good speed-up; for counting, use a DP.
- "Print the `m`-th way directly." Use the counting DP to skip whole branches: at each level, count how many ways start with `v`, and go down only into the branch that contains the `m`-th way.
- "Tokens may repeat." Change `pick(v + 1, ...)` to `pick(v, ...)` and use the bounds `r · v` and `r · n`.
- "Each way must also avoid two neighbouring tokens (like 4 and 5)." The bounds change: the smallest is `v, v + 2, v + 4, ...` and the largest `n, n - 2, ...`. With that spacing, the totals in between are again all reachable, so the exact-pruning idea still works.

**Reflection: backtracking is fast when every branch it enters can still succeed. Here the tokens are consecutive, so the smallest and largest totals of the remaining picks are exact bounds, and with both of them the search costs only as much as the ways it prints.**
