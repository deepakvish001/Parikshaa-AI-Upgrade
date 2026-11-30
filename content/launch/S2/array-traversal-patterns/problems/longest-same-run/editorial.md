## Problem

**We get the water level of every hour. We must find the longest block of equal neighbouring readings and return its length and its value, the first such block on a tie, in one walk, inside a function `longestSameRun(a)`.**

```text
Input                  Output
9                      3 7
4 4 7 7 7 -2 -2 -2 5
```

The blocks are `4 4` (length 2), `7 7 7` (length 3), `-2 -2 -2` (length 3) and `5` (length 1). Two blocks share the longest length, 3. The block of `7` comes first, so the answer is `3 7`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. This problem has three small rules (what a block is, what happens on a tie, and where the list ends), and each one is a place where code goes wrong.

Let's break the statement into its **key parts**:

- We get `n` and then `n` **readings**, in time order.
- A **block** is a group of **neighbouring** boxes that hold the **same** value. It cannot be made longer on either side.
- Every box belongs to **exactly one** block. A box that differs from both neighbours is a block of length 1.
- We want the **longest** block: its **length** and its **value**. Both are important; the value alone is not enough.
- On a **tie** in length, the block that comes **first** wins.
- We must do it in **one walk**, with a counter for the current block.

Before any logic, let's write the shape of the code we will fill in:

```cpp
struct RunInfo {
    int length;
    int value;
};

RunInfo longestSameRun(const vector<int>& a) {
    // walk once, count the current block, remember the best block
    return {bestLen, bestVal};
}
```

We don't know the loop yet. But we know what comes out: a small record with two fields, the same idea as returning a pair from a function. And we can already guess the variables: one for the current block, two for the best block.

### Questions about the list

- Can the list be empty? **No**. There is at least 1 reading.
- How long can it be? **Up to 10^5 readings.**
- Can the whole list be one block? **Yes**, if every reading is the same.
- Can every block be of length 1? **Yes**, if no two neighbours are equal.

### Questions about the readings

- Can a reading be negative? **Yes**. Below the danger mark.
- How big? **From -10^9 to 10^9.** An `int` holds it, and we never add readings, we only compare them.
- Do we compare readings for "bigger"? **No**. Only for **equal**. The size of a value does not matter at all here.

### Questions about the words

- Are `5 5 3 5 5` one block of `5` or two? **Two**. The `3` breaks them. Equal values far apart are not a block.
- Does the value of the block decide the tie? **No**. Only the position: the first block wins, even if a later block has a smaller or bigger value.

> **Note:** "Can the whole list be one block?" looks like a silly question. It is not. A whole-list block never "ends" inside a loop, and that is exactly where one common bug hides.

### Questions about the output

- Smallest possible length? **1**: every reading forms a block of at least 1.
- Biggest possible length? **n**: all readings equal.
- Is there always an answer? **Yes**, since `n >= 1`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
4 4 7 7 7 -2 -2 -2 5      ->  3 7
```

**Why this example?** It has blocks of length 2, 3, 3 and 1, a tie for the longest, negative values, and a last block of length 1. Most of the rules show up in one line.

```text
-1000000000 3 3 3 3 3     ->  5 3
```

**Why this example?** The longest block is at the **very end** of the list. A loop that compares a block only when a different value arrives never compares this one.

```text
8                         ->  1 8
```

**Why this example?** One reading is one block of length 1. The loop does not run, so the start values must already be the answer.

```text
5 5 3 5 5                 ->  2 5
```

**Why this example?** The same value forms two different blocks. If we counted all the `5`s together we would say `4`, which is the counting problem, not this one.

We will use the first example for our hand run. Nine readings and four blocks give enough steps to see every rule, and it still fits in our head.

Some observations:

- A block **grows** when a box equals the box **just before it**: `a[i] == a[i - 1]`. So the comparison is with the neighbour, not with the start of the block and not with the best value.
- A block **ends** when a box differs from the one before it. That same box is the **first box of a new block**, so the new block already has length `1`.
- Every box is part of exactly one block, so if we walk the boxes once, we see every block once.
- At least `O(n)`: the longest block can be anywhere, so we must look at every box.

### Brute force

The most direct idea: try every box as the start of a block. From a start box, walk forward while the next reading is the same, and measure the length. Keep the longest one, with a strict `>` so the first one stays on a tie.

```python
best_len, best_val = 0, None
for start in range(n):
    end = start
    while end + 1 < n and level[end + 1] == level[start]:
        end += 1
    length = end - start + 1
    if length > best_len:
        best_len, best_val = length, level[start]
```

Let's count by hand on `4 4 7 7 7 -2 -2 -2 5`, starting from index 0. Start `0`: `4 4`, length 2, the best so far. Start `1`: `4`, length 1. Start `2`: `7 7 7`, length 3, a new best. Starts `3` and `4` are inside the same block and give 2 and 1. Start `5`: `-2 -2 -2`, length 3, a tie, and `3 > 3` is false, so `7` stays. The rest are shorter. The answer is `3 7`.

This is correct, because every block is measured from its first box. But look at the work. When every reading is equal, start `0` walks `n - 1` steps, start `1` walks `n - 2` steps, and so on. That is about `n * n / 2` steps: `5·10^9` for `10^5` readings. Far too slow.

What makes it slow? It measures the same block again and again, from every box inside it. Let's list the usual ways to get faster:

- `O(n log n)` usually means sorting. But sorting would put equal values together that are not neighbours, and destroy the blocks. No.
- `O(n)` means one walk with `O(1)` work per box. Every box is in one block, so if each box only **adds 1** to the length of its block, we are done in one walk.

So the target is one walk, and the brute force tells us what to keep: the length of the block we are in right now.

### Optimal

We keep three variables:

- `cur`: the length of the block that **ends at box `i`**;
- `bestLen` and `bestVal`: the longest block seen so far and its value.

At box 0, the only block is `a[0]` alone: `cur = 1`, `bestLen = 1`, `bestVal = a[0]`. Then for each `i` from `1`:

1. If `a[i] == a[i - 1]`, the block goes on: `cur += 1`.
2. Otherwise a new block starts **at box `i`**: `cur = 1`.
3. If `cur > bestLen`, the block that ends at `i` is the new best: `bestLen = cur`, `bestVal = a[i]`.

Rule 3 runs at **every** step, not only when a block ends. That is the key choice, and we will see why in a moment.

```python
def longest_same_run(a):
    best_len = 1
    best_val = a[0]
    cur = 1
    for i in range(1, len(a)):
        if a[i] == a[i - 1]:
            cur += 1
        else:
            cur = 1
        if cur > best_len:
            best_len = cur
            best_val = a[i]
    return best_len, best_val
```

Let's run it by hand on `4 4 7 7 7 -2 -2 -2 5`, starting from index 0:

- `i = 0`: `cur = 1`, `bestLen = 1`, `bestVal = 4`.
- `i = 1`: `4 == 4`, `cur = 2`. `2 > 1`, so `bestLen = 2`, `bestVal = 4`.
- `i = 2`: `7 != 4`, a new block, `cur = 1`. `1 > 2`? No.
- `i = 3`: `7 == 7`, `cur = 2`. `2 > 2`? No.
- `i = 4`: `7 == 7`, `cur = 3`. `3 > 2`, so `bestLen = 3`, `bestVal = 7`.
- `i = 5`: `-2 != 7`, `cur = 1`. No.
- `i = 6`: `-2 == -2`, `cur = 2`. No.
- `i = 7`: `-2 == -2`, `cur = 3`. `3 > 3`? No. The tie keeps `7`.
- `i = 8`: `5 != -2`, `cur = 1`. No.

The answer is `3 7`, the same as the expected output. Notice step `i = 7`: the strict `>` is what keeps the first block on a tie. A later block must be **strictly** longer to take over.

Now the second example, `-1000000000 3 3 3 3 3`. The block of `3` grows to `cur = 5` at `i = 5`, and rule 3 sees `5 > 1` right there, inside the loop. Nothing is left for after the loop.

The last two examples are quick checks. On `8` the loop does not run at all, and the start values already say `1 8`. On `5 5 3 5 5`: at `i = 1` the first block reaches `cur = 2` and becomes the best; at `i = 2` the `3` starts a new block, `cur = 1`; at `i = 3` the `5` differs from the `3`, so it starts **another** new block, `cur = 1`, even though `5` was seen before; at `i = 4`, `cur = 2`, and `2 > 2` is false. The answer is `2 5`, and it comes from the first block. The code never asks whether a value was seen before. It only asks whether the box **just before** holds the same value.

> **Note:** Running the plan on every example, not only on the one you chose, takes a minute and catches most bugs before they are written. People who check their plan this way also remember the problem better later, because they have explained it to themselves twice.

#### Two places to compare

There is another natural way to write this: compare a block with the best only **when it ends**, that is, when a different value arrives.

```text
if a[i] == a[i - 1]: cur += 1
else: (compare cur with the best) ; cur = 1
```

That is a fine plan, and it even does fewer comparisons. But the last block of the list never ends inside the loop: no different value arrives after it. So this style needs **one more comparison after the loop**. Forget it, and on `-1000000000 3 3 3 3 3` the block of five `3`s is never compared. The code prints `1 -1000000000`. With one reading only, nothing at all is compared.

Comparing at every step, as we do, removes the special case: the best is always up to date, including at the last box.

#### Three wrong turns

Let's collect the slips, because each one is a real habit.

- **Forgetting the last block.** Explained above. **Lesson: when you act "at the end of a group", the last group needs its own check after the loop. Or act at every step.**
- **Using `>=` on the tie.** On our first example the block of `-2` reaches `cur = 3` at `i = 7`, and `3 >= 3` lets it take over. The code prints `3 -2`. It gets worse on `1 2 3`: every block has length 1, and `>=` replaces the best at every box, so we print `1 3` instead of `1 1`. **Lesson: strict `>` keeps the first; `>=` keeps the last.**
- **Resetting `cur` to 0.** It feels natural to "clear" a counter. But the box that breaks a block is itself the first box of the new block, so the new block already has length 1. With `cur = 0`, every block after the first is counted one short. On our example the blocks of `7` and `-2` look like length 2, and the code prints `2 4`. **Lesson: ask what the counter means. Here `cur` is "the length of the block ending at `i`", and that is never 0.**

#### Recap

1. One walk; `cur` is the length of the block ending at box `i`.
2. Equal to the neighbour: `cur += 1`. Different: `cur = 1`.
3. Compare at every step with a strict `>`, and save `a[i]` as the value.

As pseudocode:

```text
bestLen = 1, bestVal = a[0], cur = 1
for i = 1 .. n-1:
    cur = (a[i] == a[i-1]) ? cur + 1 : 1
    if cur > bestLen: bestLen = cur, bestVal = a[i]
return bestLen, bestVal
```

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Do all three variables start from box 0 (`cur = 1`, `bestLen = 1`, `bestVal = a[0]`)? Yes.
- Does the loop start at `i = 1`, so `a[i - 1]` always exists? Yes.
- Is the comparison `a[i] == a[i - 1]`, with the neighbour? Yes.
- Does a new block start at `1`, not `0`? Yes.
- Is the best checked at **every** step, so the last block is never missed? Yes.
- Is it a strict `>`, so the first block wins a tie? Yes.
- Do `bestLen` and `bestVal` change together? Yes, in the same `if`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: how `cur` grows and resets, and when the best changes.

[[visual:longest-same-run-dry-run]]

### What is the time complexity?

One walk with `n - 1` steps, and each step does two comparisons and one assignment, so the time complexity is `O(n)`. The brute force was `O(n^2)` on a list of equal readings.

### What is the space complexity?

`O(1)` extra: `cur`, `bestLen` and `bestVal`. We never store the blocks themselves.

### Interesting observations

- The brute force measured each block from every box inside it. The walk measures each block **once**, by letting each box add 1. Finding repeated work is the usual way from slow to fast.
- `cur` has a clear meaning, "the length of the block ending at `i`". Every rule (start at 1, add 1, reset to 1) follows from that sentence.
- Where you compare matters: "at the end of a group" needs an extra check after the loop; "at every step" does not.
- Sorting would ruin this problem: it moves equal values together and creates blocks that were not there.

### Common mistakes

- Comparing only when a block ends and forgetting the last block.
- `>=` instead of `>`, which keeps the last block on a tie.
- `cur = 0` on a new block, which makes every later block one short.
- Comparing `a[i]` with the value of the best block instead of with `a[i - 1]`.

### Edge cases our tests check

One reading, two equal and two different readings, every reading equal, no two neighbours equal, the longest block at the very end, ties between two and three blocks, the same value in two separate blocks, readings of `-1000000000` and `1000000000`, and long lists of `75000` and `100000` readings with both short and long blocks.

### Interview follow-ups

- "Return where the longest block starts." When `cur > bestLen`, the block started at `i - cur + 1`; save that.
- "Find the longest block of **rising** readings." The same walk with `a[i] > a[i - 1]` instead of `==`.
- "Allow one different reading inside a block." That needs two counters, and is a good step towards sliding windows.

### Related problems

`max-and-its-count` also keeps a value with a counter that starts again; `biggest-jump` compares each box with its neighbour; `top-two-sum` keeps two variables in one walk.

**Reflection links a new idea to an old one: the longest block is the max pattern on a counter, and the counter is just counting with a reset.**
