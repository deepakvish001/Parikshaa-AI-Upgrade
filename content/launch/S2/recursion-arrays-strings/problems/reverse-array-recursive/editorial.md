## Problem

**Reverse a list of `n` coach numbers in place and print it, using a recursive function `reverseFrom(a, i)` that swaps `a[i]` with its mirror `a[n - 1 - i]` and then handles the middle part.**

```text
Input                        Output
8                            40 9 26 18 5 31 7 12
12 7 31 5 18 26 9 40
```

The first coach becomes the last, the second becomes the second-last, and so on. Four swaps reverse eight numbers.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For a reversal, ask "may I change the array, or must I build a new one?" and "can the length be odd?". The first decides the function shape, the second the base case.

Let's break the statement into its **key parts**:

- We get **one array** of `n` coach numbers.
- We print the **same numbers in reverse order**, on one line.
- The function changes the array **in place**. It returns nothing; the result is the changed array.
- `reverseFrom(a, i)` works on the pair `i` and `j = n - 1 - i`, then **recurses on `i + 1`**.

Before any logic, let's write the shape of the code:

```cpp
void reverseFrom(vector<long long>& a, int i) {
    // j is the mirror of i
    // base case: i and j met or crossed
    // recursive case: swap a[i] and a[j], then the middle part
}
```

Notice the parameter is `vector<long long>&` **without** `const`: the function must change the caller's array. If we pass a copy, the swaps happen on the copy and the caller sees nothing.

### Questions about the array

- Can `n` be 1? **Yes.** Then there is nothing to swap.
- Can `n` be even? **Yes**, and odd too. Both must work.
- Can numbers repeat? **Yes.** It does not matter for a reversal.
- How long? **Up to 5000.** Each call handles a pair, so the depth is about 2500.

### Questions about the output

- One line, single spaces, `n` numbers. With `n = 1` it is just that number.

> **Note:** An even and an odd length end differently. For `n = 8` the last pair is `(3, 4)` and then `i = 4, j = 3` have **crossed**. For `n = 5` the last pair is `(1, 3)` and then `i = j = 2` **meet** on the middle element. One base case, `i >= j`, covers both.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
2
1 2      ->  2 1
```

**Why this example?** It is the smallest case with real work: exactly one swap, `(0, 1)`, and then `i = 1, j = 0` have crossed.

```text
5
1000000000 3 3 8 1   ->  1 8 3 3 1000000000
```

**Why this example?** An odd length. Two swaps, then `i = j = 2`: the middle element stays. It also has a repeated value and the largest allowed number.

```text
8
12 7 31 5 18 26 9 40   ->  40 9 26 18 5 31 7 12
```

**Why this example?** An even length with all numbers different, so every wrong swap shows. The last pair `(3, 4)` sits right in the middle, where an "off by one" stop goes wrong. We will use it for our hand run.

Some observations:

- After swapping the two ends, the part still to reverse is `a[i + 1 .. j - 1]`: **the same job on a smaller part**. That is the recursive case.
- Each call moves `i` right by one and `j` left by one, so they always meet or cross.
- Every element is touched once, so the work is `O(n)`.

### Brute force

Build a new array from the end to the start:

```python
b = []
for k in range(n - 1, -1, -1):
    b.append(a[k])
```

This is correct, but it needs a second array of size `n`, and it does not reverse **in place**. The swap idea from the arrays chapter does better, and here we write it recursively.

### Optimal

We use the **leap of faith**. Suppose `reverseFrom(a, i + 1)` correctly reverses the middle part. Then `reverseFrom(a, i)` only has to fix the outer pair first:

```python
def reverse_from(a, i):
    j = len(a) - 1 - i
    if i >= j:
        return
    a[i], a[j] = a[j], a[i]
    reverse_from(a, i + 1)
```

The **base case** is `i >= j`: zero or one element is left in the middle, and that is already reversed. The **recursive case** swaps the outer pair and trusts the call on `i + 1` for the rest. Here the work happens **before** the call, on the way down; nothing happens on the way back.

Let's run it by hand on `12 7 31 5 18 26 9 40`, starting from `i = 0`:

- `i = 0, j = 7`: swap 12 and 40 → `40 7 31 5 18 26 9 12`.
- `i = 1, j = 6`: swap 7 and 9 → `40 9 31 5 18 26 7 12`.
- `i = 2, j = 5`: swap 31 and 26 → `40 9 26 5 18 31 7 12`.
- `i = 3, j = 4`: swap 5 and 18 → `40 9 26 18 5 31 7 12`.
- `i = 4, j = 3`: `i >= j`, base case, return. Every frame above it returns too.

We print `40 9 26 18 5 31 7 12`.

> **Note:** All five frames work on the **same** array. Only `i` is different in each frame. That is why the caller sees the reversed array after `reverseFrom(a, 0)` returns, even though the function returns nothing.

A wrong turn worth seeing: a common first try uses the base case `if i >= n: return`, "stop at the end of the array". It swaps `(0, 7)`, `(1, 6)`, `(2, 5)`, `(3, 4)`, and then keeps going: `(4, 3)`, `(5, 2)`, `(6, 1)`, `(7, 0)`. Each of those swaps a pair **back**. The output is the original array. **Lesson: in a two-index walk, the stop is where the indexes meet, not where the array ends. Half the work is the whole job.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `j` computed as `n - 1 - i`, not `n - i`? Yes; `n - i` would read past the end at `i = 0`.
- Is the base case `i >= j`, so both the "meet" and the "cross" end the walk? Yes.
- Is the array passed by reference (non-`const` in C++)? Yes, so the swaps reach the caller.
- Do we swap safely? Yes: the code saves `a[i]` in `tmp` first (the short Python above swaps both at once), so no value is lost.
- Is the depth safe? About 2501 frames for `n = 5000`.

[[code-tabs]]

Notice how short this part is. The real work was in choosing where to stop.

## Testing / Reflection

Let's watch the code on the first sample: four swaps on the way down, then the base case.

[[visual:reverse-array-recursive-dry-run]]

### What is the time complexity?

There are about `n / 2` calls, each with one swap, so the time complexity is `O(n)`.

### What is the space complexity?

The array is changed in place, so no second array. The call stack holds about `n / 2` frames, so `O(n)` extra space for the stack. The loop version with two indexes is `O(1)`.

### Interesting observations

- This recursion does its work **before** the call. The sum and max recursions did their work **after** it, on the way back. Both are fine; ask which order the problem needs.
- The function returns nothing (`void`). It is useful only because the array is shared by reference.
- The mirror index `n - 1 - i` is the same idea as the palindrome check: there we **compare** the pair, here we **swap** it.

### Common mistakes

- Recursing until `i` reaches `n`: every pair is swapped twice and nothing changes.
- Stopping at `i + 1 >= j`: for an even `n` the middle pair is left unswapped.
- Using `j = n - i`: reads one past the end.
- Passing the array by value in C++: the caller's array is unchanged.

### Edge cases our tests check

`n = 1`, `n = 2`, odd and even lengths, a palindrome, all equal values, the two middle values different, the largest numbers, and arrays of 5000 coaches.

### Interview follow-ups

- "Reverse only the part from index `l` to `r`." Pass both indexes: `reverseRange(a, l, r)` swaps and calls `reverseRange(a, l + 1, r - 1)`.
- "Do it without recursion." The same swap in a `while (i < j)` loop, using `O(1)` space.

**Reflection links a new idea to an old one: the two-index swap loop from the arrays chapter becomes a recursion where each frame swaps one pair and hands the middle to the next frame.**
