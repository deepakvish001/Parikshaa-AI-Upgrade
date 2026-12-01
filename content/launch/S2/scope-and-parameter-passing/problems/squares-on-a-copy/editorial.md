## Problem

**Given a list of errors, print it, then the square of every error, then the list again. The function that makes the squares must return a new list and must not change the original.**

```text
Input              Output
6                  3 -4 0 7 -1 2
3 -4 0 7 -1 2      9 16 0 49 1 4
                   3 -4 0 7 -1 2
```

Every error is squared: `-4 * -4 = 16`. The third line is the same as the first, which proves the function left the register alone.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "May I change the input?" is one of the best questions you can ask. Here the answer is **no**, and that answer shapes the whole function.

Let's break the statement into its **key parts**:

- We get **one list** `a` of `n` errors.
- The function **returns a new list** of the same size with the squares.
- The original list must **stay as it was**. `main` prints it a second time after the call, so any change shows up on line 3.

Before any logic, let's write the shape of the code:

```cpp
vector<long long> squaredCopy(const vector<long long>& a) {
    vector<long long> b(a.size());
    // fill b from a
    return b;
}
```

Look at the parameter: `const vector<long long>& a`. The `&` means the vector is **not copied** into the function. The `const` means the function **promises not to change it**; if we write `a[i] = ...` by mistake, the program does not even compile. That is the safest way to say "read only" in C++.

Java has no `const` for arrays. A Java method gets a copy of the **reference**, an arrow to the caller's boxes. So `a[i] = a[i] * a[i]` inside the method changes the caller's array. We must simply never write into `a`.

### Questions about the errors

- Can an error be negative? **Yes**. The square of a negative is positive: `-4 * -4 = 16`.
- Can an error be zero? **Yes**, and its square is `0`.
- How big can a square be? **Up to `10^5 * 10^5 = 10^10`.** That is more than 2^31 − 1, so the squares need `long long` (C++) or `long` (Java).
- Can errors repeat? **Yes**. We print every value in its own place.

### Questions about the output

- Three lines, each with `n` numbers and single spaces.
- Line 1 and line 3 must be equal. If they are not, the function changed `a`.

> **Note:** A test that prints the input again after a call is a simple and strong way to catch a function that changes what it should only read. Remember it for your own debugging.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1 2 3    ->  1 4 9
```

**Why this example?** It is the simplest case: small positive numbers. We can check the squares in our head.

```text
-2 0 2   ->  4 0 4
```

**Why this example?** A negative and its positive twin give the same square, and `0` stays `0`. It checks signs.

```text
3 -4 0 7 -1 2   ->  9 16 0 49 1 4
```

**Why this example?** It mixes positive, negative and zero values, and it is long enough to see the original survive. We use it for the hand run.

Some observations:

- Each square depends on **one** value only, so one pass over the list is enough.
- We need a **second set of boxes** for the squares. If we write the squares into `a`, the originals are gone.
- The new list has the **same size** as `a`, so we can make it before the loop.

### Brute force

The most direct idea skips the function: print each `x * x` while walking the list.

```python
print(" ".join(str(x * x) for x in a))
```

This is correct and prints the right three lines. But it never builds the list of squares. The lab report needs that list as a value it can keep and pass on, and the problem asks for a function that returns it.

### Optimal

Make a new list `b` of the same size, fill it from `a`, and return it:

```python
def squared_copy(a):
    b = [0] * len(a)
    for i in range(len(a)):
        b[i] = a[i] * a[i]
    return b
```

Let's run it by hand on `3 -4 0 7 -1 2`, starting from index 0:

- `b = [0, 0, 0, 0, 0, 0]`: six new boxes.
- index 0: `b[0] = 3 * 3 = 9`. `a[0]` is still `3`.
- index 1: `b[1] = -4 * -4 = 16`. `a[1]` is still `-4`.
- index 2: `b[2] = 0`.
- index 3: `b[3] = 49`.
- index 4: `b[4] = 1`.
- index 5: `b[5] = 4`.

The function returns `b = 9 16 0 49 1 4`, and `a` is still `3 -4 0 7 -1 2`.

A wrong turn worth seeing: in Java a first try often writes `long[] b = a;` and then fills `b`. It looks like a copy. It is not. An array variable holds an **arrow** to the boxes, and `b = a` copies only the arrow. Now `b` and `a` point to the **same six boxes**, so `b[0] = 9` also makes `a[0]` equal to `9`. The third line prints the squares. **Lesson: to get new boxes you must ask for them with `new long[a.length]`. Copying an array variable never copies the boxes.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `b` a **new** array (`vector<long long> b(a.size())`, `new long[a.length]`, `[0] * len(a)`)? Yes.
- Does the loop only **read** from `a`? Yes, every write goes to `b`.
- Are the squares 64-bit? Yes.
- Does the function return `b`, not `a`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch both lists on the first sample: `b` fills up box by box while `a` stays the same.

[[visual:squares-copy-dry-run]]

### What is the time complexity?

One pass with `O(1)` work per value, so the time complexity is `O(n)`.

### What is the space complexity?

`O(n)` extra for the new list `b`. That is the price of keeping the original safe, and here it is the point of the problem.

### Interesting observations

- "Return a new array" and "change the array in place" are two different promises. The signature should say which one a function makes: `const vector<long long>&` plus a return value says "I only read".
- In Java the signature cannot say "read only", so the promise lives in your code: never write `a[i] = ...`.
- Squaring removes the sign, so `-5` and `5` give the same square. A function that loses information like this is one more reason to keep the original.

### Common mistakes

- Writing the squares into `a` and returning `a`.
- `long[] b = a;` in Java (or `b = a` in Python): a second name, not a copy.
- Squaring in `int`. `46341 * 46341` already overflows.
- Forgetting to return `b`, so the caller gets an empty or zero list.

### Edge cases our tests check

A single `0`, a single negative value, all zeros, values with the same square, `46340` and `46341` (the last square that fits in `int` and the first that does not), `100000` and `-100000`, and long lists of `2·10^4` values.

### Interview follow-ups

- "Do it in place, and say what you lose." Then `a` holds the squares and the signs are gone forever.
- "Return the squares sorted." Since `a` must stay as it is, sort the new list `b`, never `a`.

**Reflection links a new idea to an old one: an array variable is only an arrow, so a real copy always starts with new boxes.**
