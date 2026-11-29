## Problem

**A straight fence is `L` metres long. A post stands at 0 metres, then 1 post every `g` metres, and 1 post at the very end. Count the posts with a loop and print the count.**

```text
Input:  12 3
Output: 5
```

This is the most famous off-by-one problem there is. It even gives the whole family its name: the fence-post error. Almost everyone's first answer is `L / g`, and almost everyone is 1 short. The fix is not a trick. You list the positions where the loop runs, you look at the first one and the last one, and you count.

## Understand The Problem

**Input.** One line with 2 whole numbers, `L` and `g`. The starter has already read them into `int` variables called `L` and `g`.

- Can `g` be equal to `L`? **Yes.** Then there is 1 post at 0 and 1 post at `L`: 2 posts.
- Can `g` be 1? **Yes.** Then every metre has a post, and there are `L + 1` posts.
- Can `g` fail to divide `L`? **No.** The statement promises that `g` divides `L`, so the last post lands exactly on `L`.
- Can the answer pass the `int` limit? **No.** The biggest answer is 1000001, for `L` = 10^6 and `g` = 1. An `int` is enough.

**Output.** One line with 1 number: how many posts, both end posts included.

**Process.** Let a variable `pos` walk over the post positions 0, `g`, `2g`, and so on. In every round, add 1 to a counter. Stop after the round for `L`. Print the counter.

> **Note:** A fence has posts and gaps. With 4 gaps you need 5 posts, because each gap needs a post on its left, and the last gap also needs a post on its right. Gaps are `L / g`. Posts are 1 more.

## Coming Up With The Solution

Let us walk along Devraj's field and count by hand.

**Example 1:** `12 3` → posts at 0, 3, 6, 9, 12 → `5`

Why this example? It is the first sample. It shows the gap between the two answers: 12 / 3 is 4 gaps, but there are 5 posts. If your program prints 4, you have the fence-post bug.

**Example 2:** `10 10` → posts at 0 and 10 → `2`

Why this example? The gap is the whole side, so the loop runs only 2 rounds. A loop with `pos < L` runs only the round for 0 and prints 1. A fence with 1 post is not a fence.

**Example 3:** `1 1` → posts at 0 and 1 → `2`

Why this example? It is the smallest input. It checks that the program still counts both ends when the fence is tiny.

**Example 4:** `1000000 1` → 1000001 posts

Why this example? It is the largest answer. The loop runs 1000001 rounds. That is fast in every language, and the answer still fits in an `int`.

**Observations.**

- The first position is 0, not `g`. The post at the start is real and must be counted.
- The last position is `L`. So the loop must still run when `pos` equals `L`. The condition is `pos <= L`.
- The positions are 0, `g`, …, `L`. That is the values `k × g` for `k` = 0, 1, …, `L / g`. From 0 to `L / g` both included there are `L / g + 1` values. This is the formula.

### Brute force

The most literal way is to walk the fence 1 metre at a time and ask at each metre: is there a post here?

```text
READ L, g
posts ← 0
FOR metre FROM 0 TO L (both included):
    IF metre MOD g = 0:
        posts ← posts + 1
PRINT posts
```

A post stands at every multiple of `g`, and 0 is a multiple of every number. This loop does `L + 1` checks, so it is slower when `g` is large. But it is hard to get wrong, which makes it a good tool to check the faster loop.

### Optimal

Jump straight from post to post:

```text
READ L, g
posts ← 0
pos ← 0
WHILE pos <= L:
    posts ← posts + 1
    pos ← pos + g
PRINT posts
```

The loop runs once per post, so it does `L / g + 1` rounds. In C, C++, Java and JavaScript this is one `for` line: `for (pos = 0; pos <= L; pos += g)`. In Python it is `for pos in range(0, L + 1, g)`. The `+ 1` is needed because `range` stops before its end value.

Once you trust the loop, you can also print `L / g + 1` directly. The loop is still worth writing here: it shows where the `+ 1` comes from.

**A wrong turn: `L / g`.** "12 metres, a post every 3 metres, so 4 posts." This counts the gaps. The sample prints 4 instead of 5. It is wrong on every single test, which is lucky: you find it fast.

**Another wrong turn: `pos < L`.** Many loops in C++ are written `i < n`, so the hand types `<` by habit. Then the round for `pos = L` never runs. The posts at 0, 3, 6 and 9 are counted, and the end post is lost. For `10 10` it prints 1.

> **Note:** Ask the two questions from the lesson before you run any loop. What is the first value of `pos`? 0. What is the last value? `L`. Now read your condition: does it let `pos = L` in? `pos < L` does not.

## Writing The Solution

Check these before you submit:

- Does `pos` start at 0, not at `g`?
- Is the condition `pos <= L`, so that the end post is counted?
- Does `pos` grow by `g` every round, not by 1?
- Is the counter printed after the loop, only once?
- In Python, is the range `range(0, L + 1, g)`, with the `+ 1`?
- Does `10 10` give 2, and does `1 1` give 2?

[[code-tabs]]

All 5 tabs use the same loop. The `int` type is enough everywhere, because the count is at most 1000001 and `pos` is at most 10^6.

## Testing / Reflection

Let us dry-run the code on the first sample, `12 3`.

[[visual:fence-dry-run]]

| Round | pos | pos <= 12? | posts after |
|---|---|---|---|
| 1 | 0 | yes | 1 |
| 2 | 3 | yes | 2 |
| 3 | 6 | yes | 3 |
| 4 | 9 | yes | 4 |
| 5 | 12 | yes | 5 |
| – | 15 | no: stop | 5 |

The last row is the check that ends the loop. `pos` becomes 15, and 15 is more than 12. The program prints 5.

> **Note:** The invariant of this loop is: "`posts` is the number of positions already visited". It is true at the start, because 0 positions were visited and `posts` is 0. Each round visits 1 position and adds 1. So at the end `posts` is the number of positions, which is the number of posts.

**What is the time complexity?** O(L / g): the loop runs `L / g + 1` rounds, and each round does 1 addition. The brute force is O(L), because it looks at every metre. The formula `L / g + 1` is O(1).

**What is the space complexity?** O(1). We keep only `pos` and `posts`.

**Interesting observations.**

- The number of posts is the number of gaps plus 1. This is true for every straight fence, whatever the gap.
- If the fence went round a closed field, the first post and the last post would be the same post. Then posts and gaps are equal. Count with care when the ends meet.
- The same idea counts many things: the floors you pass in a lift, the days from Monday to Friday, the pages from 12 to 20.

**Common mistakes.**

- Printing `L / g`, which counts gaps.
- Writing `pos < L`, which skips the end post.
- Starting `pos` at `g`, which skips the start post.
- Writing `range(0, L, g)` in Python, which stops before `L`.
- Moving `pos` by 1 instead of by `g`, which counts metres, not posts.

**Related problems.** `inclusive-seat-range` counts seats from `f` to `l` with both ends included, the same `+ 1` in another story. `every-kth-number` prints the positions `k`, `2k`, … up to `n`, and the last one is again the easy one to lose.

**Interview follow-up.** What if `g` does not divide `L`, and the last gap may be shorter? Then the posts are at 0, `g`, `2g`, … as long as they stay at most `L`, plus 1 extra post at `L` if `L` is not a multiple of `g`. Trace `10 3` by hand: posts at 0, 3, 6, 9 and 10, so 5 posts.

**Posts are gaps plus 1: loop `pos` from 0 while `pos <= L`, step by `g`, and count every round.**
