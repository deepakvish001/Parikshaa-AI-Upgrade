## Problem

**For each depth `d`, print `d` opening brackets and then `d` closing brackets, built by a recursive function `brackets(d) = "(" + brackets(d − 1) + ")"`. Depth 0 is an empty line.**

```text
Input    Output
3        (())
2
0        ((()))
3
```

Depth 2 is a box inside a box: `(())`. Depth 0 has no box, so its line is empty. Depth 3 is `((()))`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. When the output is a picture, ask for the smallest picture first: it is usually your base case.

Let's break the statement into its **key parts**:

- We get `t` **depths**.
- Each depth `d` gives **one line**: `d` times `(`, then `d` times `)`.
- The pairs are **nested**, one inside the other, not side by side.
- `d = 0` gives an **empty line**, but the line is still there.
- The string is built by **recursion**: one pair around the answer for `d − 1`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
string brackets(int d) {
    // base case: d == 0, no box
    // recursive case: one pair around the smaller packing
}
```

We don't know every line yet. But we know it takes a depth and returns a string, and that it calls itself with `d − 1`.

### Questions about the input

- Can `d` be 0? **Yes**, and then we print an empty line.
- How big can `d` be? **2000.** The line then has 4000 characters, and the recursion is 2001 frames deep.
- How many depths in all? **Up to 1000**, and they add up to at most 200000, so the output stays small.

### Questions about the output

- Any spaces between the brackets? **No.**
- Is the line for `d = 0` skipped? **No**: it is an empty line, so the next answer stays on its own line.

> **Note:** "What do I print for 0?" is a real question, not a detail. If you skip the empty line, every answer after it moves up one line and all of them are judged wrong.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
d = 0   ->  (empty line)
```

**Why this example?** It is the smallest input, and it gives the base case: the empty string.

```text
d = 1   ->  ()
```

**Why this example?** One box. It is the empty string with one pair around it: `"(" + "" + ")"`.

```text
d = 3   ->  ((()))
```

**Why this example?** Nesting really shows here. Side by side would be `()()()`, which is wrong. Look at it as `(` + `(())` + `)`: the depth-2 answer, wrapped once more.

We will use the first sample for the hand run: it has a normal depth, the empty case, and a deeper one.

Some observations:

- Every answer **contains** the answer for one less, in the middle.
- The first half is all `(` and the second half is all `)`. No `)` comes before the last `(`.
- The length of the line is `2d`.

### Brute force

The most direct idea is string repetition: `d` opening brackets, then `d` closing ones.

```python
line = "(" * d + ")" * d
```

It is correct and short. But it hides the nesting, and this chapter is about seeing a problem as a smaller copy of itself.

### Optimal

Let's use the **leap of faith**. Suppose `brackets(d − 1)` already returns the packing of depth `d − 1`. A packing of depth `d` is one more box around it.

- **Base case:** `d == 0`. Return the empty string `""`.
- **Recursive case:** return `"(" + brackets(d − 1) + ")"`.

```python
def brackets(d):
    if d == 0:
        return ""
    return "(" + brackets(d - 1) + ")"
```

Let's run it by hand on `d = 3` and draw the call stack:

```text
brackets(3)  waits
  brackets(2)  waits
    brackets(1)  waits
      brackets(0)  base case, returns ""
    brackets(1)  returns "(" + "" + ")" = ()
  brackets(2)  returns "(" + "()" + ")" = (())
brackets(3)  returns "(" + "(())" + ")" = ((()))
```

Each frame waits for the inner string, then adds **one `(` before it and one `)` after it**. The innermost pair is made first, by the frame just above the base case.

> **Note:** The `(` of frame 3 is the first character and its `)` is the last. Frame 3 "opens" first and "closes" last, exactly like the call itself: entered first, finished last.

A wrong turn worth seeing: put the pair **next to** the smaller answer instead of around it.

```python
def brackets(d):
    if d == 0:
        return ""
    return "()" + brackets(d - 1)
```

For `d = 1` it gives `()`, which is right. For `d = 3` it gives `()()()`: three boxes in a row, not one inside another. Another wrong turn is a base case that returns `"()"`: then every answer has one pair too many, and `d = 0` prints `()` instead of an empty line. **Lesson: check the smallest case (the base) and the first case after it (one wrap) by hand.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the base case return the **empty** string? Yes.
- Does the recursive case put the pair **around** the inner string? Yes: `(` before, `)` after.
- Does `d = 0` still print a line? Yes, we print the empty string and a newline.
- Is the depth safe? At most 2001 frames.

In C we print instead of building a string: `(` before the call and `)` after it. It is the same idea, and it shows the "before the call / after the call" rule from the lesson.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the base case returns the empty string, and each frame wraps it once more.

[[visual:brackets-dry-run]]

### What is the time complexity?

There are `d + 1` calls, but each one copies the inner string to build a longer one: `2 + 4 + ... + 2d`, about `d²` characters. So the time complexity is `O(d²)` per line, at most about 4 million character copies for `d = 2000`. The C version, which prints, is `O(d)`.

### What is the space complexity?

`d + 1` frames on the stack, and the strings being built: `O(d)` at any moment if old strings are freed, plus the output.

### Interesting observations

- The first `d` characters come from the frames on the way **down** (the `(` before the call), and the last `d` from the frames on the way **up** (the `)` after the call). The C version makes this visible.
- Building strings by `+` is simple but copies a lot. For `d = 2000` it is fine; for `d = 10^6` you would print or use a builder.
- This shape, "open, do the inside, close", is how many nested things work: brackets, folders inside folders, function calls themselves.

### Common mistakes

- Pairs side by side: `()()()`.
- Base case `"()"`: one pair too many everywhere.
- Skipping the line for `d = 0`: every later answer moves up a line.
- Printing spaces between brackets.

### Edge cases our tests check

`d = 0` alone and between other depths, `d = 1`, `d = 2`, the largest `d = 2000`, many zeros in a row, and 1000 depths in one test.

### Interview follow-ups

- "Print `d` pairs side by side instead." Return `"()" + brackets(d − 1)`: the wrong turn above becomes the right answer.
- "Check if a string of brackets is nested like this." Strip one `(` from the front and one `)` from the back, and check the middle recursively.

**Reflection links a new idea to an old one: string building with `+` from the strings chapter, and the call stack from this lesson, together draw the stack itself: each pair is one frame.**
