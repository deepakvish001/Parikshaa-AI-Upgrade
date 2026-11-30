## Problem

**`n` roll numbers from `1` to `10^6` are scanned in order. Print the first roll number that is scanned for the second time, or `-1` if none repeats. Write `firstRepeated(rolls)`.**

```text
Input                      Output
8                          41
52 41 23 17 9 41 23 17
```

The sixth scan is `41` again, and no repeat happens before it. `17` and `23` repeat too, but later.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** "First" is a slippery word. In an interview, ask: first **in the input**, or first **by size**? Here it means the earliest second scan, and the statement's example `3 8 5 8 3` proves it.

Let's break the statement into its **key parts**:

- We get `n` **scans**, in time order.
- A roll number is a **repeat** at the moment it is scanned for the **second** time.
- We want the repeat that happens **earliest in the input**. This is important: it is not the smallest repeated number.
- If nothing repeats, print **`-1`**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int firstRepeated(const vector<int>& rolls) {
    // return the first roll number seen for the second time, or -1
}
```

We don't know the body yet. But we know what goes in (the scans), and what comes out (one roll number or `-1`).

### Questions about the scans

- Can there be only one scan? **Yes**, and then the answer is `-1`.
- How big can a roll number be? **Up to `10^6`.** That decides the size of our array.
- Can a roll number be `0`? **No**, it starts at `1`.
- Can one roll be scanned three or more times? **Yes**, but only the second scan matters.

### Questions about the output

- Is there always a repeat? **No**, so `-1` is a real answer.
- Can `-1` be confused with a roll number? **No**, roll numbers are positive.

> **Note:** A value range of `10^6` is fine for a count array: about `4` MB of `int`. A range of `10^9` would not be, and that is when you need hashing, in a later stage.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
7 7          ->  7
```

**Why this example?** The smallest case with a repeat: the second scan is the answer.

```text
3 8 5 8 3    ->  8
```

**Why this example?** Both `3` and `8` repeat. The second `8` (position 4) comes before the second `3` (position 5). The smallest repeated value would be `3`, which is wrong.

```text
1000000 1 999999 2   ->  -1
```

**Why this example?** Nothing repeats, and it has the biggest roll number. It checks `-1` and the size of the array together.

For the hand run we will use the first sample, `52 41 23 17 9 41 23 17`: it has three repeated numbers, and the first to repeat is not the smallest.

Some observations:

- At scan `j`, the only question is: **was this number scanned before?**
- The answer is decided at the **first** scan where that question says yes. After that we can **stop**.
- Roll numbers are at most `10^6`, so one box per roll number fits in memory.

### Brute force

For each scan `j`, look back at every earlier scan `i`. If some `rolls[i] == rolls[j]`, then `rolls[j]` is the answer.

```python
for j in range(n):
    for i in range(j):
        if rolls[i] == rolls[j]:
            return rolls[j]
return -1
```

This is correct, and it respects the input order. But when nothing repeats, it compares every pair: about `5·10^9` checks for `10^5` scans. Far too slow.

### Optimal

The look-back loop only answers "seen before?". A count array answers that in one step. Keep `cnt`, one box per roll number, all `0`. At each scan `x`, do `cnt[x]++`. **If the box just became `2`, this scan is the first repeat. Return `x` at once.**

How many boxes? Roll numbers go up to `10^6`, and roll `x` lives in box `x`. So box `10^6` must exist: **`10^6 + 1` boxes**. That is a big array, so in C++ we make it a **global** (outside any function, it starts at `0` and does not use the small stack memory), and in Java a **static** field.

```python
cnt = [0] * (MAXV + 1)

def first_repeated(rolls):
    for i in range(len(rolls)):
        x = rolls[i]
        cnt[x] += 1
        if cnt[x] == 2:
            return x
    return -1
```

Let's run it by hand on `52 41 23 17 9 41 23 17`, starting from index 0:

- `i = 0`: `x = 52`, `cnt[52] = 1`. Not `2`, go on.
- `i = 1`: `x = 41`, `cnt[41] = 1`.
- `i = 2`: `x = 23`, `cnt[23] = 1`.
- `i = 3`: `x = 17`, `cnt[17] = 1`.
- `i = 4`: `x = 9`, `cnt[9] = 1`.
- `i = 5`: `x = 41`, `cnt[41] = 2`. Return `41`.

We never even look at the last two scans.

A wrong turn worth seeing: count everything first, then walk the boxes `1, 2, 3, ...` and print the first box with `cnt >= 2`. On our sample that prints `17`, because the walk over boxes goes **by size**, not by time. **Lesson: to answer a question about input order, walk the input, not the count array.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `cnt` have `10^6 + 1` boxes, so `cnt[1000000]` is legal? Yes.
- Is the big array global (C++) or static (Java)? Yes.
- Do we check `cnt[x] == 2` **after** adding? Yes; checking `== 1` before adding is the same idea.
- Do we return `-1` after the loop? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each scan fills a box, until a box reaches `2`.

[[visual:first-repeated-roll-dry-run]]

### What is the time complexity?

Each scan does one `cnt[x]++` and one check, and we may stop early. The time complexity is `O(n)`. The global array starts at `0` for free; in Python, making the list costs `O(10^6)` once.

### What is the space complexity?

`O(10^6)` for the count array, about `4` MB in C++ and Java.

### Interesting observations

- The brute force searched the past again for every scan. The count array **remembers** the past, so each check is one step.
- Stopping early is safe, because nothing after the first repeat can come earlier.
- Here only "seen or not" matters, so a `bool` array would also work.

### Common mistakes

- Walking the boxes instead of the input, which gives the smallest repeat.
- Making `10^6` boxes instead of `10^6 + 1`. Roll `1000000` goes out of range.
- A local array of `10^6` ints in C++ `main`, which can overflow the stack.
- Forgetting the `-1` case.

### Edge cases our tests check

One scan, two equal scans, a repeat only at the very end, every scan equal, no repeat at all, roll number `1000000` first and repeated, and inputs where the first repeat is the biggest of the numbers before it while a smaller number repeats later.

### Interview follow-ups

- "Print the position of the repeat too." Return `i` along with `x`.
- "What if roll numbers were up to `10^9`?" The array is too big; use a hash set, the same idea with less memory.

**Reflection links a new idea to an old one: this is the early-exit search you already know, and the count array is what makes each look-back one step.**
