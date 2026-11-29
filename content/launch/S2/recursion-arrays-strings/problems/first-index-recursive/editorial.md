## Problem

**For each query `x`, print the first index of `x` in the array, or `-1`, using a recursive search that starts at index 0.**

```text
Input          Output
5              1
4 7 2 7 9      -1
2
7 5
```

`7` is at index 1 and again at index 3; the first one is 1. `5` is not in the array, so the answer is `-1`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask what to return when the value is missing, and what to return when it appears twice. Here: `-1`, and the **first** (smallest) index.

Let's break the statement into its **key parts**:

- We get an **array** of `n` values and then `q` **queries**.
- For each query `x`, we print an **index**, counted **from 0**.
- If `x` appears many times, we want the **first** one. This is important.
- If `x` is not there, we print **`-1`**, never 0 (0 is a real index).

Before any logic, let's write the shape of the code:

```cpp
int firstIndex(const vector<long long>& a, int i, long long x) {
    // base case: i == a.size()  -> not found
    // base case: a[i] == x      -> found at i
    // otherwise: search the rest, from i + 1
}
```

The array goes in by reference, and only the index `i` moves. That is the main idea of this chapter.

### Questions about the array

- Can it be empty? **No**, `n ≥ 1`.
- Can values repeat? **Yes.** We want the first.
- Can values be negative or 0? **Yes**, from `-10^9` to `10^9`.

### Questions about the queries

- How many? **Up to 200.**
- Can a query be missing from the array? **Yes**, then `-1`.

### Questions about the output

- What range? From `-1` up to `n - 1`.
- How deep is the recursion? **At most 5001 calls**: indices 0 to 5000, the last one being the "past the end" call.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
a = 4 7 2 7 9,  x = 4   ->  0
```

**Why this example?** The easiest: found in the very first call. It also shows why "not found" cannot be 0.

```text
a = 4 7 2 7 9,  x = 7   ->  1
```

**Why this example?** `7` appears twice. A search from the end finds index 3 first and gives the wrong answer.

```text
a = 4 7 2 7 9,  x = 9   ->  4
```

**Why this example?** The value is only in the last box. A base case that stops one step early misses it.

We will use `a = 4 7 2 7 9` with `x = 7` and `x = 5` for our hand run.

Some observations:

- If `a[i] == x`, then `i` is the answer, **because every index before `i` was already checked** and was not `x`.
- If `a[i] != x`, the answer for `i` is exactly the answer for `i + 1`.
- If `i == n`, nothing is left to look at: the answer is `-1`.

### Brute force

The loop version from the left:

```python
answer = -1
for i in range(n):
    if a[i] == x:
        answer = i
        break
```

It is correct and simple. The `break` matters: without it, the loop keeps going and `answer` ends up as the **last** index.

### Optimal

The recursive version says the same thing, one index per call. Use the **leap of faith**: trust that `first_index(a, i + 1, x)` returns the first `x` in the part after `i`.

```python
def first_index(a, i, x):
    if i == len(a):
        return -1
    if a[i] == x:
        return i
    return first_index(a, i + 1, x)
```

There are **two base cases**: past the end (`-1`) and found (`i`). The **recursive case** moves one step right and returns whatever that call returns, unchanged.

Let's run it by hand on `x = 7`, starting from index 0:

```text
firstIndex(a, 0, 7): a[0] = 4, not 7  -> ask index 1
  firstIndex(a, 1, 7): a[1] = 7       -> return 1
```

- At index 0 the value is 4, so we ask the call for index 1.
- At index 1 the value is 7: found. It returns 1, and index 0 passes the 1 up unchanged.

And on `x = 5`:

```text
firstIndex(a, 0, 5) -> 1 -> 2 -> 3 -> 4 -> firstIndex(a, 5, 5): i == 5, return -1
```

- Indices 0 to 4 hold 4, 7, 2, 7, 9, none of them 5.
- The call with `i = 5` is past the end and returns `-1`. Every frame passes the `-1` up.

> **Note:** Because the array is passed by reference, each call costs `O(1)` memory. If each call made a copy of the rest of the array, 5000 values would mean about 12.5 million copied values.

A wrong turn worth seeing: return `0` when the search runs past the end. It looks harmless, but then "not found" and "found at index 0" print the same thing. **Lesson: the "not found" value must be one that can never be a real answer.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the end check `i == n` done **before** reading `a[i]`? Yes, so we never read past the end.
- Is the last value `a[n - 1]` checked? Yes, the call with `i = n - 1` checks it.
- Does every search start at index 0? Yes, `firstIndex(a, 0, x)`.
- Is the array passed without a copy? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in the two base cases.

## Testing / Reflection

Let's watch the code on the first sample: the search for `7` stops at index 1, the search for `5` walks to the end.

[[visual:first-index-recursive-dry-run]]

### What is the time complexity?

One query makes at most `n + 1` calls, each `O(1)`. With `q` queries the time complexity is `O(q · n)`, at most about a million calls.

### What is the space complexity?

The stack holds at most `n + 1` frames, so `O(n)`.

### Interesting observations

- The search stops at the first match, so it never even looks at the later copies.
- Searching from the right end finds the **last** index instead. Both are useful; they are different questions.
- The recursion here is the loop with `break`, written as a function. Every simple recursion like this has a loop version.

### Common mistakes

- Searching from the end: the last index, not the first.
- Returning 0 for "not found".
- Stopping at `i == n - 1`, so the last value is never checked.
- Reading `a[i]` before checking `i == n`.

### Edge cases our tests check

`n = 1` (found and not found), a value only at the last index, a value in every box, many repeated values, negative values and 0, queries that are all missing, and `n = 5000` with missing queries for the deepest recursion.

### Interview follow-ups

- "Return the last index." Start from `n - 1` and go down, or search from the left and keep going.
- "Return how many times `x` appears." Return `(a[i] == x) + count(a, i + 1, x)`, with 0 at the end.

**Reflection links a new idea to an old one: the loop search from the arrays chapter becomes a function of one index, and the first match is the first base case it reaches.**
