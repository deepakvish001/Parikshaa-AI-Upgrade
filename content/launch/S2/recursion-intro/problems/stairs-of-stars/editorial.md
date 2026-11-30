## Problem

**Print a staircase of `n` rows: row `i` has `i` stars. Do it with a recursive function `stairs(n)` that first prints the smaller staircase and then the last row.**

```text
Input    Output
4        *
         **
         ***
         ****
```

The staircase of 4 is the staircase of 3 with one more row of 4 stars under it.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the questions decide the base case, and the base case is the part people most often get wrong.

Let's break the statement into its **key parts**:

- We get **one number** `n`.
- We print **exactly `n` lines**. Not `n + 1`, not `n − 1`.
- Line `i` has **exactly `i` stars**, with no spaces before or after.
- The **smallest row comes first**. The order of the rows is the whole point of this problem.
- The rows are chosen by **recursion**, not by a loop.

Before any logic, let's write the shape of the function we will fill in:

```cpp
void stairs(int n) {
    // base case: n == 0, print nothing
    // recursive case: the smaller staircase, then one row of n stars
}
```

We don't know every line yet. But we know what goes in (a number of steps), what comes out (rows of stars), and that the function calls itself.

### Questions about the input

- Can `n` be 0? **No**. `n` is at least 1, but our function will still reach `stairs(0)` from inside.
- How big can `n` be? **500.** So the recursion is at most 501 frames deep: safe in every language.
- How many stars in total? **About 125,000** for `n = 500`, so the output is small.

### Questions about the output

- Does any line have spaces? **No**, only stars.
- Is there an empty line anywhere? **No**. Every line has at least one star.

> **Note:** "Is there an empty line?" sounds silly, but it catches a real bug: a base case at the wrong place prints one row of 0 stars, which is an empty line.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 1   ->  *
```

**Why this example?** It is the smallest input. One row, one star. It shows that `stairs(1)` is "nothing, then one star".

```text
n = 2   ->  *
            **
```

**Why this example?** It is the first input where the order matters. If the big row comes first, we see it here at once.

```text
n = 4   ->  *  **  ***  ****   (four lines)
```

**Why this example?** It is long enough to watch the calls go down and come back, and short enough to hold in your head. We will use it for the hand run.

Some observations:

- The staircase of `n` **contains** the staircase of `n − 1`: the same rows, in the same order, at the top.
- So the problem is defined in terms of a **smaller copy of itself**. That is the sign that recursion fits.
- The smallest staircase is the one with **0 steps**. It has no rows at all.

### Brute force

The most direct idea is a loop: for `i` from 1 to `n`, print a row of `i` stars.

```python
for i in range(1, n + 1):
    print("*" * i)
```

This is correct and simple. But the problem asks us to practise recursion, so let's find the recursive form. The loop is still useful: it is a second opinion we can compare against.

### Optimal

Let's use the **leap of faith**. Suppose `stairs(n − 1)` already works: it prints rows 1 to `n − 1`, in order. What is left for `stairs(n)`? Only **one row of `n` stars, printed after it**.

That gives the two parts:

- **Base case:** `n == 0`. Print nothing and return.
- **Recursive case:** call `stairs(n − 1)`, then print `n` stars.

```python
def stairs(n):
    if n == 0:
        return
    stairs(n - 1)
    print("*" * n)
```

Every call moves towards the base case: `n` goes down by 1 each time, so it must reach 0.

Let's run it by hand on `n = 4` and draw the call stack. Each box is one frame with its own `n`:

```text
stairs(4)  waits
  stairs(3)  waits
    stairs(2)  waits
      stairs(1)  waits
        stairs(0)  base case, returns
      stairs(1)  prints *
    stairs(2)  prints **
  stairs(3)  prints ***
stairs(4)  prints ****
```

On the way down nothing is printed: every frame is waiting at the call. On the way back up, each frame continues from where it stopped and prints its own row. **The print is after the call, so it runs on the way back up, smallest first.**

> **Note:** Each frame has its own `n`. When `stairs(1)` prints one star, the frame of `stairs(4)` below it still has `n = 4`, untouched.

A wrong turn worth seeing: put the print **before** the call.

```python
def stairs(n):
    if n == 0:
        return
    print("*" * n)
    stairs(n - 1)
```

For `n = 4` this prints `****`, `***`, `**`, `*`: the staircase is upside down. For `n = 1` it is still right, which is why a test with only `n = 1` would not catch it. **Lesson: code before the call runs going down, code after the call runs coming back up. Moving one line across the call reverses the order.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is there a base case that returns **without** calling itself? Yes, `n == 0`.
- Does every call get **smaller**? Yes, `n − 1`.
- Is the base case `n == 0`, not `n < 0`? With `n < 0`, the call `stairs(0)` prints a row of 0 stars: an empty first line.
- Is the row printed **after** the call? Yes.

We collect the rows in `out` and print them at the end; that is faster than printing one row at a time.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the base case, then each frame adding its row on the way back.

[[visual:stairs-dry-run]]

### What is the time complexity?

There are `n + 1` calls. Call `i` builds a row of `i` stars, so the total work is `1 + 2 + ... + n`, about `n²/2` stars. The time complexity is `O(n²)`, which is the size of the output itself: we cannot print the stars faster than one by one.

### What is the space complexity?

The call stack holds at most `n + 1` frames, so `O(n)` for the stack. The output text is `O(n²)` characters.

### Interesting observations

- The recursive code reads like the definition: "a staircase is a smaller staircase plus one row".
- Only the **position of the print** decides the order. Before the call gives n down to 1, after the call gives 1 up to n.
- The depth here is at most 501, so recursion is safe. For `n = 10^6` a loop would be the better tool.

### Common mistakes

- Printing before the call: the staircase is upside down.
- Base case `n < 0`: one extra empty line at the top.
- No base case at all: the calls go to `n = −1, −2, ...` until the stack overflows.
- Adding a space after each star. The checker compares whole lines.

### Edge cases our tests check

`n = 1` (one star), `n = 2` (the first case where order matters), small values from 3 to 10, random sizes, and the largest staircase `n = 500` with about 125,000 stars.

### Interview follow-ups

- "Print the staircase upside down." Move the print before the call.
- "Print it right-aligned, with spaces before the stars." The row of `i` stars gets `n − i` spaces first, so the function needs `n` as a second parameter.

**Reflection links a new idea to an old one: the loop from 1 to `n` and the recursion are the same staircase; the recursion just builds it from the top row while the stack unwinds.**
