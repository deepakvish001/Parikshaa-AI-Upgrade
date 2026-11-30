## Problem

**A box of `n` sweets splits into boxes of `n / 2` rounded down and `n / 2` rounded up, and every box with more than one sweet splits again, until all boxes hold 1. For each `n` up to `10^18`, print how many different box sizes ever appear.**

```text
Input          Output
3              4
5              1
1              5
10
```

For `n = 5` the sizes are 5, then 2 and 3, then 1, 1, 1 and 2, then 1s: four different sizes, 5, 3, 2 and 1. For `n = 1` nothing splits. For `n = 10` the sizes are 10, 5, 3, 2 and 1.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later. This chapter asks for Polya's four steps on every problem: understand, plan, code, check. We start with step one.

> **Note:** This is a revision problem, so the statement does not name the tool. "Every new box is split again in the same way" describes a problem that contains smaller copies of itself, which is the recursion chapter's signal. But `10^18` is the other half of the clue: whatever we do, we cannot visit every box.

Let's break the statement into its **key parts**:

- A box of size `n > 1` becomes **two** boxes: `n / 2` rounded down and `n / 2` rounded up. For an even `n` both are the same.
- **Every** new box with more than one sweet is split again. A box of 1 never splits.
- We count **different sizes**, not boxes. Two boxes of size 3 are one design.
- The first box of `n` counts, and so does size 1.
- We get `t` separate values of `n`, one answer each.

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read t
    // for each test: read n (it can be 10^18, so 64-bit)
    //     count the different box sizes while splitting n down to 1s
    //     print the count
    return 0;
}
```

We do not know yet how to count without making every box. Let's ask questions first.

### Questions about the input

- How many tests? **Up to `10^4`.**
- How big is `n`? **From 1 to `10^18`.** That is far above an `int` (about `2.1·10^9`), so `n` and every size we compute must be `long long` (Java `long`).
- Can `n` be 1? **Yes**, and then the only size is 1, so the answer is 1.

### Questions about the splitting

- How many boxes are made in total? Every split turns one box into two, and we stop with `n` boxes of 1. So about `2n` boxes. For `n = 10^18` that is far too many to make one by one.
- How many **levels** are there? Each level halves the sizes, so about `log2(n)` levels: about 60 for `10^18`.

### Questions about the output

- One number per test. It is at least 1, and as we will see, it is small: at most about 120.

> **Note:** "How many things does the simple plan touch?" is the first question about speed. Here the simple plan touches `2·10^18` boxes, so we know before writing any code that we need a different idea.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

This is step two of Polya: the plan. Let's look at a few examples first.

```text
n = 7  ->  7 | 3 4 | 1 2 2 2 | 1 1 1 1 1 1   ->  sizes 7, 4, 3, 2, 1  ->  5
```

**Why this example?** It is the statement's example. Level 3 has the sizes 1 and 2 mixed, and level 2 has 3 and 4: two sizes on one level.

```text
n = 1  ->  1   ->  1
```

**Why this example?** The smallest case. Nothing splits, and the answer is not 0.

```text
n = 3  ->  3 | 1 2 | 1 1   ->  sizes 3, 2, 1  ->  3
```

**Why this example?** Size 1 appears on **two** levels: once as a half of 3, and again as a half of 2. A plan that counts each level's sizes and adds them up gets 4 here.

We will use `n = 10` from the first sample for our hand run. It has five levels, which is enough to see the pattern and still small.

Let's draw the levels for a bigger number, `n = 13`:

```text
level 1:  13
level 2:  6 7
level 3:  3 3 3 4
level 4:  1 2 1 2 1 2 2 2
level 5:  1 1 1 1 1 1 1 1 1 1
```

Some observations:

- On **every level, the sizes differ by at most 1**. Level 2 is `6, 7`; level 3 is `3, 4`; level 4 is `1, 2`.
- Why? If a level only has sizes `a` and `a + 1`, then the halves of `a` and the halves of `a + 1` are all between `a / 2` rounded down and `(a + 1) / 2` rounded up, and those two differ by at most 1.
- So every level has **at most two different sizes**, even though the number of boxes doubles each time.
- The sizes **never grow**: the biggest size of a level is never more than the smallest size of the level above. So a size can only appear again on the next level, as with size 1 for `n = 3`, or size 2 for `n = 5`.

### Brute force

The recursion chapter gives a natural first plan: a function that handles one box, writes down its size if it is new, and calls itself on both halves.

```python
def split(s, seen):
    if s not in seen:
        seen.append(s)
    if s == 1:
        return
    split(s // 2, seen)
    split((s + 1) // 2, seen)
```

It is correct, and it is a fine checker for small `n`. But it makes one call per box: about `2n` calls. For `n = 10^6` that is already `2·10^6` calls, and for `10^18` it would run for thousands of years.

This is the same problem as plain recursive Fibonacci from the recursion chapter: **the same call is made again and again**. For `n = 13`, the call for size 3 happens three times, and each one splits its own boxes all the way down.

A first fix is to work **level by level** and keep only the different sizes of each level: a level has at most two, so the list stays tiny. We keep one more list of every size seen so far, and check each new size against it. This is fast, about 60 levels with two sizes each. Our brute-force checker does exactly this.

### Optimal

We can make that idea simpler with the observations. A level is fully described by **two numbers**, its smallest size `lo` and its biggest size `hi`, where `hi` is `lo` or `lo + 1`. And because sizes never grow, a size is **new** exactly when it is smaller than the **last** size we counted. So we need no list of seen sizes at all: one number, `last`, is enough.

The next level is made from the boxes that still split, which are all boxes of size more than 1:

- if `lo > 1`, both `lo` and `hi` split, and the next level runs from `lo / 2` (down) to `(hi + 1) / 2` (up);
- if `lo = 1` and `hi = 2`, only the 2s split, and the next level is just 1;
- if `hi = 1`, nothing splits. This is the **base case**.

```python
def count_sizes(lo, hi, last):
    new = 0
    if hi < last:
        new += 1
        last = hi
    if lo < last:
        new += 1
        last = lo
    if hi == 1:
        return new
    small = lo if lo > 1 else hi
    return new + count_sizes(small // 2, (hi + 1) // 2, last)
```

We start with `count_sizes(n, n, n + 1)`: the first level holds only `n`, and `last = n + 1` means "nothing counted yet", so `n` itself is counted. Notice the order of the two checks: `hi` first, then `lo`. That keeps the sizes in decreasing order, so the `last` rule works inside a level too, and when `lo = hi` the second check sees `lo < last` is false and does not count the same size twice.

This is still recursion, as the statement's shape suggests, but now **one call per level** instead of one call per box: at most about 60 calls deep, which is very safe.

Let's run it by hand for `n = 10`, starting from the first call:

- `count_sizes(10, 10, 11)`: 10 is new (`10 < 11`), `last = 10`; the second check `10 < 10` is false. `lo = 10 > 1`, so `small = 10`, and the next level is `10 / 2 = 5` to `11 / 2 = 5`.
- `count_sizes(5, 5, 10)`: 5 is new, `last = 5`. Next level `5 / 2 = 2` to `6 / 2 = 3`.
- `count_sizes(2, 3, 5)`: 3 is new (`3 < 5`), then 2 is new (`2 < 3`), `last = 2`. That is 2 new sizes. `lo = 2 > 1`, so `small = 2`, next level `2 / 2 = 1` to `4 / 2 = 2`.
- `count_sizes(1, 2, 2)`: `hi = 2` is **not** new (`2 < 2` is false): it was counted one level up. 1 is new. `lo = 1`, so `small = hi = 2`, next level `1` to `3 / 2 = 1`.
- `count_sizes(1, 1, 1)`: nothing is new. `hi = 1`: base case, return 0.

Adding up on the way back: `1 + 1 + 2 + 1 + 0 = 5`, the expected answer. The fourth call is the interesting one: the 2 on level 4 is the same size as the 2 on level 3, and the `last` rule skips it.

> **Note:** When a recursion is too slow, ask "which calls are the same?" before anything else. Here the many boxes of one level collapse into two sizes, and the `2^60` calls collapse into 60.

Let's recap what we found:

1. Each level has at most two sizes, `lo` and `hi = lo` or `lo + 1`.
2. Sizes never grow from one level to the next, so a size is new exactly when it is below the last size counted.
3. One recursive call per level, carrying `lo`, `hi` and `last`.
4. About 60 calls for `n = 10^18`, all in 64-bit numbers.

Now the wrong turns, because each one is a real mistake.

**Wrong turn 1: recursion on every box.** The plain recursion is correct, which makes it tempting to submit. It passes every small test and then never finishes on `10^18`. **Lesson: before writing a recursion, count its calls. Two calls per step for 60 steps is `2^60`.**

**Wrong turn 2: adding up the sizes of every level.** If each level counts its own sizes (1 or 2) and we add them, then `n = 3` gives `1 + 2 + 1 = 4`, because size 1 is counted on level 2 and again on level 3. For `n = 5`, size 2 is counted twice. **Lesson: "different" means different over the whole process, not only inside one level. Ask where a value can appear again.**

**Wrong turn 3: `int` sizes.** In Java, `(int) n` for `n = 10^18` keeps only the low 32 bits, which gives `-1486618624`, and the program happily answers for that number. In C++, reading `10^18` into an `int` fails outright. **Lesson: the type of every variable follows the biggest input, here `10^18`, so `long long` everywhere: `lo`, `hi`, `last` and `small`.**

**Wrong turn 4: forgetting the base case `hi == 1`.** Without it, the level `1..1` would make a next level `0..1`, and then the same level `0..1` again and again. The recursion would never stop, and a box of 0 sweets does not even exist. A recursion needs a base case that the calls really reach, as the recursion chapter taught.

## Writing The Solution

This is step three: code. If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are `n`, `lo`, `hi`, `last` and `small` all 64-bit? Yes: `long long` in C++, `long` in Java. Python integers have no limit. In JavaScript a number is exact only up to about `9·10^15`, so the JavaScript reference uses `BigInt`.
- Does the first call use `last = n + 1`, so that `n` is counted? Yes. `n + 1` is at most `10^18 + 1`, which still fits in 64 bits.
- Is `hi` checked before `lo`? Yes, so a level with `lo = hi` counts its size once.
- Is the base case `hi == 1`, before the next level is built? Yes.
- Is the next level `small / 2` to `(hi + 1) / 2`, with `small = hi` when `lo` is 1? Yes.
- In C++ the count is called `fresh` instead of `new`, because `new` is a keyword there.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

This is step four: check. Let's watch the code on the first sample, one call per level.

[[visual:binary-gift-boxes-dry-run]]

### What is the time complexity?

One call per level, and the sizes halve each level, so one test costs `O(log n)`: about 60 calls for `10^18`. The time complexity is `O(t · log n)`, about `6·10^5` calls for `10^4` tests.

### What is the space complexity?

`O(log n)` for the call stack, about 60 frames. We store no list of sizes.

### Interesting observations

- The **number of boxes** grows to `2n - 1`, but the **number of different sizes** stays about `2 · log2(n)`. A huge structure can have a tiny summary, and finding the summary is the whole problem.
- The fix for the slow recursion was to **merge equal calls**: all boxes of size 3 behave the same, so we handle size 3 once. The same idea makes Fibonacci fast, and later it grows into a whole technique of remembering answers to repeated calls.
- For a power of two, `n = 2^k`, every level has one size, so the answer is `k + 1`. For `n = 2^k + 1` or `2^k - 1`, most levels have two sizes, and the answer is close to `2k`.
- The answer for `10^18` is 101, so the output is tiny even when the input is huge.

> **Note:** Explaining an idea in one sentence is a good test of understanding. Try it here before you move on: "each level has at most two sizes, and sizes never grow, so one call per level with a 'last counted' number is enough."

### Common mistakes

- Recursing on both halves of every box.
- Adding each level's sizes without checking the level above.
- `int` for `n` or for the sizes.
- Checking `lo` before `hi`, which breaks the decreasing order of the `last` rule.
- Building the next level from `lo / 2` when `lo = 1`, which gives 0, a size that never exists.
- In JavaScript, using `Number` for `10^18`, which is not exact.

### How can we test it ourselves?

The plain recursion on every box is slow but correct, so it is a perfect checker for small `n`: compare the two for every `n` from 1 to 2000. Then compare the level-by-level brute force with the fast version on random huge values and on powers of two with their neighbours, `2^k - 1`, `2^k` and `2^k + 1`, where the level shapes change.

### Edge cases our tests check

`n = 1`, `n = 2`, `n = 3`, small `n` where sizes repeat across levels, powers of two and their neighbours up to `2^59`, values just around `2^31` and `2^32` (where an `int` breaks), `n = 10^18` itself, and `10^4` tests in one input.

### Interview follow-ups

- "How many boxes are made in total?" Every split adds one box, and there are `n - 1` splits, so `2n - 1` boxes.
- "How many levels are there?" The number of calls of our recursion: `1 +` the number of halvings until `hi` reaches 1.
- "How many boxes of each size are there?" Carry two counts per level, one for `lo` and one for `hi`, and work out how many of each the next level gets.
- "Only boxes with more than `k` sweets are split." The levels look the same, and only the base case changes: stop when `hi ≤ k`, and let `small` be the smallest size above `k`.

**Reflection links a new idea to an old one: the recursion chapter showed that plain Fibonacci is slow because it repeats equal calls; here we merge the equal boxes of each level into at most two sizes, and `2^60` calls become 60.**
