## Problem

**We get `n` camera readings in time order and `q` vehicle codes. For each code we must return the 1-based position of its last reading, or `-1` if it never appears, using a function `lastPosition(a, x)`.**

```text
Input                 Output
6 3                   5
4 9 4 7 9 4           6
9 4 2                 -1
```

Code `9` was read at positions `2` and `5`, so the last time is `5`. Code `4` was read last at position `6`. Code `2` was never read, so we print `-1`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "First or last?" and "from 0 or from 1?" are the two questions that decide this whole problem.

Let's break the statement into its **key parts**:

- We get `n` **readings**, in the order the camera took them, and `q` **questions**.
- Each question is one code `x`. We answer each question **on its own**.
- We want the **last** reading equal to `x`, not the first.
- The answer is a **position counted from 1**. If `x` is not there, the answer is **`-1`**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int lastPosition(const vector<int>& a, int x) {
    // walk the readings, find the last box equal to x
    // return its position (from 1), or -1
}
```

We don't know the loop yet. But we know what goes in (the readings and one code), what comes out (one number), and the two kinds of answer: a position from `1` to `n`, or `-1`.

### Questions about the readings

- Can the list be empty? **No**. There is at least 1 reading.
- How long can it be? **Up to 2000 readings.**
- Can a code repeat? **Yes**, and that is the point: a vehicle can pass many times.
- How big is a code? **From 1 to 10^9.** An `int` is enough; we only compare codes.

### Questions about the answer

- If a code appears three times, which one? **The last**, the one nearest the end.
- Is the position counted from 0 or from 1? **From 1.**
- What if the code never appears? **Print `-1`.** It can never be a real position, so nobody can mistake it.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
4 9 4 7 9 4,  x = 9   ->  5
```

**Why this example?** Code `9` appears twice. A search that stops at the first match prints `2`, so this example tells "first" and "last" apart.

```text
3 1 2 2 2,  x = 3     ->  1
```

**Why this example?** The only match is the very first reading. A walk from the back must go all the way to box `0` and still find it.

```text
10 20 30,  x = 15     ->  -1
```

**Why this example?** The code is missing. The `-1` must come only after every box was checked.

We will use the first sample for our hand run.

Some observations:

- The lesson's linear search walks from box `0` and stops at the **first** match.
- If we walk from the **back**, the first match we meet is the **last** one in the list.
- Box `i` is position `i + 1`.

### Brute force

The most direct idea: walk the whole list from the front, and every time a box matches, remember its position. At the end, the remembered position is the latest one.

```python
latest = -1
for pos in range(1, n + 1):
    if a[pos - 1] == x:
        latest = pos
print(latest)
```

This is correct, and starting `latest` at `-1` handles the missing case for free. But it always checks all `n` boxes, even when the last box already matches.

### Optimal

Walk **from the back**: `i` starts at `n - 1` and goes down to `0`. The moment `a[i] == x`, return `i + 1`. If the loop ends, no box matched, so return `-1` **after** the loop.

```python
def last_position(a, x):
    for i in range(len(a) - 1, -1, -1):
        if a[i] == x:
            return i + 1
    return -1
```

Let's run it by hand on `4 9 4 7 9 4`, starting from the last box.

Code `9`:

- `i = 5`: `a[5] = 4`, not `9`. Go on.
- `i = 4`: `a[4] = 9`. Match. Return `4 + 1 = 5`.

Code `4`:

- `i = 5`: `a[5] = 4`. Match at once. Return `6`.

Code `2`:

- `i = 5, 4, 3, 2, 1, 0`: the boxes hold `4 9 7 4 9 4` read backwards, and none is `2`. The loop ends, and we return `-1`.

The answers are `5`, `6` and `-1`, the expected output.

A wrong turn worth seeing: after walking from the back, many people write `return i;`. For code `9` that prints `4`, which is the box number, not the position. Another slip is writing `else return -1;` inside the loop: for code `9` the loop checks only box `5`, sees `4`, and gives up with `-1`. **Lesson: decide which end to start from, convert the box to a position once, and put the `-1` after the loop.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `i` start at `n - 1` and run while `i >= 0`? Yes.
- Do we return `i + 1`, not `i`? Yes.
- Is `return -1` after the loop, not inside it? Yes.
- Does the harness call the function once per question? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: every box the walk checks, and where it stops.

[[visual:last-seen-dry-run]]

### What is the time complexity?

One question checks at most `n` boxes, so the time complexity is `O(n)` per question and `O(n·q)` in all. With `n` and `q` up to `2000`, that is at most `4·10^6` checks: fast.

### What is the space complexity?

`O(1)` extra. We keep only the index `i`.

### Interesting observations

- "First" and "last" are the same search started from different ends.
- Starting the brute force at `latest = -1` gives the missing case for free; the walk from the back gives it after the loop.
- Walking from the back stops early when the code was seen recently, which is often the case at a toll plaza.

### Common mistakes

- Walking from the front and stopping at the first match, which gives the first time, not the last.
- Returning `i` instead of `i + 1`.
- Writing `else return -1` inside the loop, which gives up after one box.

### Edge cases our tests check

One reading, found and not found, every reading equal, the only match at the first or the last box, the same question asked again, no question found, and `2000` readings with `2000` questions.

### Interview follow-ups

- "Return both the first and the last position." Two walks, one from each end, or one walk that remembers the first match and the latest match.
- "There are `10^5` questions on `10^5` readings." `O(n·q)` is too slow then; later chapters use sorting with binary search, or a hash map that stores the last position of every code.

**Reflection: the same linear search answers "first" or "last" depending only on where it starts, so pick the starting end on purpose.**
