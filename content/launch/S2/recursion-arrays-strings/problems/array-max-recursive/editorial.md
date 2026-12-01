## Problem

**Given `n` temperature readings (often negative, sometimes equal), print the largest reading and the first index where it appears, using a recursive function `bestIndexFrom(a, i)` that returns an index.**

```text
Input                      Output
6                          -15 1
-40 -15 -32 -15 -50 -21
```

The warmest reading is `-15`. It appears at index 1 and again at index 3, and we print the first one, 1.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For a maximum, ask "can every value be negative?" and "what do I print on a tie?". Each answer changes one line of the code.

Let's break the statement into its **key parts**:

- We get **one array** of `n` readings.
- We print **two numbers**: the largest reading **and** its index. Both are needed.
- On a tie we print the **first** index. This is important.
- We must write `bestIndexFrom(a, i)` **recursively**, with the array by reference and an index.

Before any logic, let's write the shape of the code:

```cpp
int bestIndexFrom(const vector<long long>& a, int i) {
    // base case: one value left
    // recursive case: compare a[i] with the best of the rest
}
```

Why return an **index** and not the value? Because from the index `k` we get both answers: the value is `a[k]` and the position is `k`. A function that returns the value would need a second search for the position.

### Questions about the array

- Can it be empty? **No.** `n ≥ 1`, so there is always an answer.
- How long? **Up to 5000**, so up to 5000 calls deep.
- Can a reading be negative? **Yes.** In a cold room most of them are.
- Can readings be equal? **Yes**, and the largest can repeat.

### Questions about the output

- Which index on a tie? **The first one.**
- Is the index 0-based? **Yes.**

> **Note:** "Can every value be negative?" decides the base case. If the answer is yes, the function must never start from 0 as "the largest so far", because 0 might not be in the array at all.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1
-7     ->  -7 0
```

**Why this example?** One reading. The answer is that reading and index 0, with no comparison at all. This is our base case.

```text
5
1 2 3 4 5   ->  5 4
```

**Why this example?** The largest is the very last value, so the answer comes straight from the deepest call and travels all the way up.

```text
6
-40 -15 -32 -15 -50 -21   ->  -15 1
```

**Why this example?** Every reading is negative, so starting from 0 fails. And the largest value appears twice, so a strict `>` gives index 3 instead of 1. One example checks both traps. We will use it for our hand run.

Some observations:

- The largest of `a[i ..]` is either `a[i]` itself or the largest of `a[i + 1 ..]`. Nothing else.
- When only `a[n - 1]` is left, it is the largest of its part, so the base case is `i == n - 1` and it returns `i`.
- On a tie between `a[i]` and `a[j]`, the index `i` is smaller (it is to the left), so `i` should win.

### Brute force

Two plain loops: one to find the largest value, one to find where it first appears.

```python
best = a[0]
for x in a:
    if x > best:
        best = x
k = 0
while a[k] != best:
    k += 1
```

This is correct and `O(n)`. Notice it starts `best` from `a[0]`, a real reading, not from 0. But it is two passes and no recursion, and the point here is the recursive form.

### Optimal

We use the **leap of faith**. Suppose `bestIndexFrom(a, i + 1)` already returns `j`, the first index of the largest value in `a[i + 1 ..]`. Then the whole answer for `a[i ..]` is one comparison:

```python
def best_index_from(a, i):
    if i == len(a) - 1:
        return i
    j = best_index_from(a, i + 1)
    if a[i] >= a[j]:
        return i
    return j
```

The **base case** is one value left: return `i`. The **recursive case** compares `a[i]` with `a[j]` using `>=`. If `a[i]` is bigger, `i` wins. If they are equal, `i` also wins, because it is the earlier index. Otherwise `j` wins.

Let's run it by hand on `-40 -15 -32 -15 -50 -21`, from the deepest call back up:

- `bestIndexFrom(a, 5)` is the base case and returns 5 (`a[5] = -21`).
- `i = 4`: `a[4] = -50`, `a[5] = -21`. Is `-50 >= -21`? No. Return 5.
- `i = 3`: `a[3] = -15`, `a[5] = -21`. Is `-15 >= -21`? Yes. Return 3.
- `i = 2`: `a[2] = -32`, `a[3] = -15`. No. Return 3.
- `i = 1`: `a[1] = -15`, `a[3] = -15`. Is `-15 >= -15`? Yes, a tie. Return 1.
- `i = 0`: `a[0] = -40`, `a[1] = -15`. No. Return 1.

So `bestIndexFrom(a, 0) = 1`, and we print `a[1] = -15` and `1`.

> **Note:** The tie is decided at `i = 1`, deep in the middle of the stack. With `>` instead of `>=`, that frame would return 3, and every frame above it would pass 3 up. One character in one frame changes the final answer.

A wrong turn worth seeing: a common first version is `maxFrom(a, i)` that returns a value, with the base case `if i == n: return 0`, "the largest of nothing is 0". It works on the arrays chapter's positive examples. On our sample it returns 0, and 0 is not even in the array. **Lesson: the base case must return a real answer for its part. The largest of one value is that value; "the largest of nothing" does not exist, so stop at one value left.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the base case `i == n - 1`, returning `i`? Yes, and `n ≥ 1` means it is always reached.
- Do we compare with `>=`, so ties keep the first index? Yes.
- Do we print `a[k]` and `k`, the value first? Yes.
- Is the array passed by reference in C++? Yes, `const vector<long long>&`.
- Is the depth safe? At most 5000 frames; Python raises its limit to 20000.

[[code-tabs]]

Notice how short this part is. The real work was in the base case and one comparison.

## Testing / Reflection

Let's watch the code on the first sample: each frame compares its reading with the best one after it.

[[visual:array-max-recursive-dry-run]]

### What is the time complexity?

There are `n` calls, each with one comparison, so the time complexity is `O(n)`.

### What is the space complexity?

Up to `n` frames on the call stack at once, so `O(n)`. The loop version is `O(1)`.

### Interesting observations

- Returning an index is more useful than returning a value: the value is always one lookup away.
- `>=` versus `>` is the whole difference between "first index" and "last index". If the problem asked for the last index, `>` would be right.
- The comparisons happen **on the way back**, from the right end to the left. The earliest reading is compared last, and that is exactly why `>=` lets it win.

### Common mistakes

- Starting from 0 as "the largest so far": wrong when every reading is negative.
- Strict `>`: prints the last index of a tied maximum.
- Base case `i == n` with no real value to return.
- Printing only the value, or only the index.

### Edge cases our tests check

One reading, all equal, all negative, the largest first and the largest last, the largest value repeated three times, the values `-10^9` and `10^9`, and arrays of 5000 readings.

### Interview follow-ups

- "Find the smallest reading and its last index." Return `i` only if `a[i] < a[j]`: the strict `<` lets a tie keep `j`, the later index.
- "Do it without recursion for `n = 10^6`." One loop, with `best` started at index 0.

**Reflection links a new idea to an old one: the running maximum from the arrays chapter becomes a comparison between "this value" and "the best of the rest", and the tie rule that was one `if` in the loop is one `>=` in the recursion.**
