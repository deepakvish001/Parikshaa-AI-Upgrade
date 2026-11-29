## Problem

**For each array, print `SORTED` if every value is at most the next one, otherwise the first index `i` with `a[i] > a[i + 1]`, using a recursive check that moves an index.**

```text
Input        Output
3            SORTED
4            1
3 5 5 8      SORTED
3
1 6 2
1
7
```

In `3 5 5 8` every pair is fine, and the two 5s next to each other are allowed. In `1 6 2` the pair at index 1 goes down, because `6 > 2`. An array with one value has no pair at all, so it is `SORTED`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, the word "sorted" alone is not enough. Ask: "Are equal neighbours allowed?" and "What do I return if it is not sorted?" The two answers change the code in two different places.

Let's break the statement into its **key parts**:

- We get `t` **arrays**. Each is checked on its own.
- An array is fine when `a[i] ≤ a[i + 1]` for **every neighbouring pair**. This is called **non-decreasing**.
- **Equal neighbours are fine.** `5 5` does not break the order. This is important.
- If the array is not fine, we print an **index**, and it must be the **first** pair that goes down, counted from 0.
- If the array is fine, we print the word `SORTED`, not a number.

Before any logic, let's write the shape of the code:

```cpp
int firstDrop(const vector<long long>& a, int i) {
    // base case: no pair left from i        -> -1
    // base case: a[i] > a[i + 1]            -> i
    // otherwise: check the pairs from i + 1 on
}
```

We do not know every detail yet, but we know the input (the array and an index), the output (an index or `-1`), and the idea: one pair per call.

### Questions about the arrays

- Can an array be empty? **No**, `n ≥ 1`.
- Can it have just one value? **Yes.** Then it is `SORTED`.
- Can values repeat? **Yes**, and equal neighbours are allowed.
- Can values be negative? **Yes**, from `-10^9` to `10^9`.

### Questions about the sizes

- How long is one array? **Up to 5000**, so the recursion is at most 5000 calls deep.
- How many values in all? **Up to 10^5**, so the total work is small.

### Questions about the output

- What do we print for a sorted array? **The word `SORTED`.**
- What range does the index have? **From 0 to `n - 2`**: the left value of the pair.
- If there are many drops, which one? **The first**, the smallest index.

> **Note:** These questions look small, but each one changes the code. If equal neighbours were not allowed, one `>` would become `>=`. If the last drop were wanted, the search would go the other way.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
2 4 9      ->  SORTED
```

**Why this example?** The simplest sorted array: every value is bigger than the one before. A good first check that nothing is reported by mistake.

```text
3 5 5 8    ->  SORTED
```

**Why this example?** It has two equal neighbours. A check with `<` instead of `≤` reports index 1 here, which is wrong.

```text
1 9 2 8 3  ->  1
```

**Why this example?** There are two drops, at index 1 (`9 > 2`) and at index 3 (`8 > 3`). We must print the first. Also, every value is at least the first value 1, so a check that compares with `a[0]` says `SORTED`, which is wrong.

```text
7          ->  SORTED
```

**Why this example?** One value, no pair. The base case must handle it before any comparison, or the code reads `a[1]`, which does not exist.

We will use `1 6 2` and `3 5 5 8` for our hand run. They are short, one is sorted and one is not, and one has a tie.

Some observations:

- Sortedness is about **neighbours** only. If every neighbouring pair is fine, the whole array is in order; we never need to compare far-apart values.
- An array of `n` values has exactly `n - 1` neighbouring pairs: `(0, 1)`, `(1, 2)`, ..., `(n - 2, n - 1)`.
- The answer must be the first drop, so once we find one we stop. Nothing after it can change the answer.
- If the pair at `i` is fine, the answer for "from `i` on" is exactly the answer for "from `i + 1` on".

That last line is already a recursion. Let's start from the most direct idea and then shape it.

### Brute force

The first idea many people have is a loop over all the pairs:

```python
answer = "SORTED"
for i in range(n - 1):
    if a[i] > a[i + 1]:
        answer = str(i)
        break
```

Let's run it from index 0 on `1 6 2`: `a[0] = 1`, `a[1] = 6`, `1 > 6` is false. `a[1] = 6`, `a[2] = 2`, `6 > 2` is true, so the answer is `1` and we stop. On `3 5 5 8`: `3 > 5` false, `5 > 5` false, `5 > 8` false. The loop ends with `SORTED`.

This is correct, and it is `O(n)`. Two details are easy to get wrong even here: the loop must run to `n - 2` (the range `range(n - 1)`), not to `n - 1`, and the `break` must be there, or the loop keeps going and the answer becomes the **last** drop.

The brute force is not slow. In this chapter, though, the task is to see the same check as a recursion on an index. The loop helps us check our recursive answer.

### Optimal

Let's turn the observations into a function `first_drop(a, i)`: "the first drop at index `i` or later".

**Base case 1.** If `i + 1 >= n`, there is no pair `(i, i + 1)` left. Nothing can go down, so return `-1`. This covers the one-value array (`i = 0`, `n = 1`) and the end of every longer array.

**Base case 2.** If `a[i] > a[i + 1]`, the pair at `i` goes down. Return `i`. It is the first one, because we only reach index `i` after every earlier pair was checked and was fine.

**Recursive case.** Otherwise the pair at `i` is fine, so the first drop from `i` on is the first drop from `i + 1` on. Here comes the **leap of faith**: trust that `first_drop(a, i + 1)` returns exactly that, and return it unchanged.

```python
def first_drop(a, i):
    if i + 1 >= len(a):
        return -1
    if a[i] > a[i + 1]:
        return i
    return first_drop(a, i + 1)
```

Notice the order. The end check comes **first**, before `a[i + 1]` is read. That order is what keeps us inside the array.

Let's run it by hand on `1 6 2`, starting from index 0:

```text
firstDrop(a, 0): 1 > 6? no          -> ask index 1
  firstDrop(a, 1): 6 > 2? yes       -> return 1
firstDrop(a, 0) returns 1
```

- `i = 0`: there is a pair `(0, 1)`. `1 > 6` is false, so we ask the call for index 1 and wait.
- `i = 1`: there is a pair `(1, 2)`. `6 > 2` is true. This call returns 1.
- Back in `i = 0`: it returns the 1 it got, unchanged. We print `1`.

And on `3 5 5 8`:

```text
firstDrop(a, 0): 3 > 5? no          -> ask index 1
  firstDrop(a, 1): 5 > 5? no        -> ask index 2
    firstDrop(a, 2): 5 > 8? no      -> ask index 3
      firstDrop(a, 3): 3 + 1 >= 4   -> return -1
```

- `5 > 5` is false, so the tie passes, as it should.
- At `i = 3` there is no `a[4]`, so the base case returns `-1` without reading anything.
- Each frame passes the `-1` back up. We print `SORTED`.

Why can we trust the leap of faith here? Think of the arrays from the right end. For the last index, `first_drop(a, n - 1)` is a base case and returns `-1`, which is right: one value has no pair. Now suppose the call for `i + 1` is right, whatever `i` is. The call for `i` either sees a drop at `i` and returns `i`, which is right because it is the leftmost place still being looked at, or it sees no drop and returns the answer for `i + 1`, which we just agreed is right. So the call for `i` is right too. Step by step this reaches `i = 0`. This is exactly the reasoning behind every recursion in this chapter, and it is why we never have to follow all 5000 frames in our head.

How deep does the stack go? On a sorted array with 5000 values the calls go `i = 0, 1, ..., 4999`, so 5000 frames are open at the deepest point. Java's default stack holds roughly 10^4 small frames and JavaScript's a similar number, so 5000 is safe in every language we use. If an array could have 10^6 values, the same code would crash with a stack overflow, and the loop would be the right choice. Knowing the depth limit is part of choosing between recursion and a loop.

The loop and the recursion are the same steps in a different dress. The loop variable `i` becomes the parameter `i`. The loop condition `i < n - 1` becomes the base case `i + 1 >= n` (the opposite test, because the base case says when to **stop**). The `break` becomes the `return i`. The step `i += 1` becomes the call with `i + 1`. If you can turn one into the other in both directions, you understand both.

Recap of what we found:

1. Only neighbouring pairs matter.
2. One call checks one pair; the end check comes first.
3. The first drop is the first base case we reach, because we move from left to right.

> **Note:** Because the array goes in by reference, every call shares the same array. Making a new copy of `a[i + 1..]` in each call would copy about `n² / 2` values, 12.5 million for `n = 5000`. Moving an index costs nothing.

Now a wrong turn worth seeing. A tempting base case is "`i == n`, return `-1`", the same as in a linear search. Let's try it on `3 5 5 8`. At `i = 3` the check `i == 4` is false, so the code compares `a[3] > a[4]`. But `a[4]` is outside the array. In Python that is an `IndexError`; in C++ it is **undefined behaviour**: the program reads whatever bytes lie after the array, and the answer depends on luck. **Lesson: when a call looks at two values, `a[i]` and `a[i + 1]`, the base case must stop one step earlier, at `i + 1 >= n`.**

A second wrong turn: "every value must be at least the first value". It sounds like sorting, but `1 9 2 8 3` passes it, because no value is smaller than 1, and that array is clearly not sorted. **Lesson: order is about each value and its neighbour, not each value and the first one.**

A third: using `a[i] >= a[i + 1]` as the drop test. Then `5 5` counts as a drop, and `3 5 5 8` prints `1`. **Lesson: read the exact rule. Non-decreasing allows ties; strictly increasing does not.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the end check `i + 1 >= n` done before reading `a[i + 1]`? Yes, it is the first line.
- Is the drop test a strict `>`, so that ties pass? Yes.
- Is the answer the first drop? Yes, we return as soon as we find one.
- Does the one-value array print `SORTED`? Yes, `0 + 1 >= 1` at once.
- Does every check start at `i = 0`, with the array passed by reference? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in the order of the two base cases and in one comparison sign.

## Testing / Reflection

Let's watch the code on the first sample: four pairs checked for `3 5 5 8`, two for `1 6 2`, and none for `7`.

[[visual:is-sorted-recursive-dry-run]]

### What is the time complexity?

One array of `n` values makes at most `n` calls, each `O(1)`, so it is `O(n)`. Over all arrays the time complexity is `O(sum of n)`, at most 10^5 calls in all.

### What is the space complexity?

The stack holds at most `n` frames, one per pair plus the last call, so `O(n)` extra space for the deepest array. The arrays themselves are stored once.

### Interesting observations

- We never compare values that are not neighbours, yet we learn about the whole array. Order is a **local** property: if each step is fine, the whole walk is fine.
- The recursion stops at the first drop. On an unsorted array it can finish after a single call, while a sorted array always needs all `n` calls.
- The recursive call is the last thing the function does, and its answer goes up unchanged. A loop with `break` does exactly the same; every simple recursion like this has a loop version.
- Sorting itself comes in S3. Checking whether an array is already sorted is the first step of many of those algorithms, and it is a useful sanity check after you sort.

### A test plan you can write yourself

Before you submit, write five tiny arrays and the answer you expect for each:

- `7`: one value, `SORTED`.
- `4 4`: a tie, `SORTED`.
- `4 3`: a drop at index 0, `0`.
- `1 2 3 2`: a drop only at the last pair, `2`.
- `1 9 2 8 3`: two drops and a small first value, `1`.

These five cover every base case and every wrong turn above. Writing the expected answers **before** you run the code is a habit from the science of learning: a guess that turns out wrong is remembered much better than an answer that was only read.

### Common mistakes

- Using `>=` for the drop, so equal neighbours are reported.
- Comparing every value with `a[0]` instead of with its neighbour.
- Base case `i == n`, which reads `a[n]` in the last call.
- Printing `-1` instead of the word `SORTED`.
- Searching from the right end, which gives the last drop, not the first.

### Edge cases our tests check

Arrays of one value, two equal values, two values that go down, long runs of equal values with a drop right after them, a drop only at the very last pair, a drop at index 0, all values equal, negative values, the extreme values `-10^9` and `10^9`, and arrays of 5000 values for the deepest recursion.

### Related problems

`first-index-recursive` walks an array the same way and stops at the first match. `array-max-recursive` and `array-sum-recursive` visit every value with no early stop. `string-palindrome-recursive` compares two values per call, like this problem, but from both ends at once.

### Interview follow-ups

- "Check for strictly increasing instead." Change `>` to `>=`. Ties now count as drops.
- "Count all the drops." Return `(a[i] > a[i + 1]) + count(a, i + 1)`, with 0 at the end; there is no early stop.
- "Is the array sorted in either direction?" Run the check for non-decreasing and for non-increasing (flip the sign), and say yes if either passes.
- "Do it for a string of letters." The same code: characters compare like numbers.

**Reflection links a new idea to an old one: the neighbour check from the arrays chapter becomes a function of one index, and the two base cases, "no pair left" and "this pair goes down", carry the whole answer.**
