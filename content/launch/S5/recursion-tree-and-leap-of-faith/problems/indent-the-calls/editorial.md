## Problem

**Print the call tree of `walk(n)`, one call per line in the order the calls start, with 2 spaces per level of depth, and then the line `calls: C`.**

```text
Input    Output
1        walk(3)
3          walk(2)
             walk(1)
             walk(0)
           walk(1)
         calls: 5
```

`walk(3)` calls `walk(2)` first, and `walk(2)` finishes its whole subtree before `walk(1)` at depth 1 starts.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the questions are about the picture: "what decides the spaces?" and "in what order do the lines come?"

Let's break the statement into its **key parts**:

- A line is printed **when a call starts**, before its children.
- The spaces come from the **depth** of the call, not from its value `n`.
- The first child is **`walk(n - 1)`**, the second is **`walk(n - 2)`**.
- `walk(0)` and `walk(1)` are **leaves**: one line each, no children.
- After each tree comes **`calls: C`**, the number of lines of that tree.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int walk(int n, int depth, string& lines) {
    // add 2 * depth spaces + "walk(n)" to lines
    // leaf: return 1
    // otherwise: walk(n - 1, depth + 1), walk(n - 2, depth + 1), return the count
}
```

We don't know every line yet. But we know what goes **down** (the depth) and what comes **up** (the count).

### Questions about the input

- Can `n` be 0? **Yes.** The tree is the single line `walk(0)`.
- How big is `n`? **Up to 16.**
- How many trees? **Up to 3.**

### Questions about the output

- How many lines for `n = 16`? **3193 calls**, so 3193 lines and one `calls` line.
- Spaces at the end of a line? **No.**
- How deep is the tree? **At most 15 levels** below the root, so at most 30 spaces.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 1   ->  walk(1)
            calls: 1
```

**Why this example?** It is a leaf. The function prints itself and stops, so the count is 1.

```text
n = 2   ->  walk(2)
              walk(1)
              walk(0)
            calls: 3
```

**Why this example?** It is the smallest tree with children. It shows the order: `walk(1)` before `walk(0)`, both at depth 1.

```text
n = 3   ->  walk(3)
              walk(2)
                walk(1)
                walk(0)
              walk(1)
            calls: 5
```

**Why this example?** The first child has its own children. All of them are printed before the second child, `walk(1)`, starts. This is the first sample, and we will run it by hand.

Let's run `walk(3, 0)` from the start and list the stack at each line:

```text
stack                         line printed
walk(3,0)                     walk(3)
walk(3,0) walk(2,1)           "  walk(2)"
walk(3,0) walk(2,1) walk(1,2) "    walk(1)"   returns 1
walk(3,0) walk(2,1) walk(0,2) "    walk(0)"   returns 1
walk(3,0) walk(2,1)           walk(2) returns 1 + 1 + 1 = 3
walk(3,0) walk(1,1)           "  walk(1)"     returns 1
walk(3,0)                     walk(3) returns 1 + 3 + 1 = 5
```

The **depth of a line is the number of frames below it on the stack**. That is why the depth must travel with the call.

Some observations:

- The tree of `walk(n)` contains the whole tree of `walk(n - 1)` and the whole tree of `walk(n - 2)`, one level deeper.
- So `calls(n) = 1 + calls(n - 1) + calls(n - 2)`, with `calls(0) = calls(1) = 1`. That gives 1, 1, 3, 5, 9, 15, 25, and 3193 for `n = 16`.
- The counts grow fast, by about 1.6 times per step of `n`. That is why `n` stops at 16.

### Brute force

One direct idea is to first build the tree as data, then print it:

```python
def build(n):
    if n < 2:
        return [n]
    return [n, build(n - 1), build(n - 2)]
```

Then a loop with a stack of `(node, depth)` pairs prints each node and pushes its children in reverse, so the first child comes out first. It works, but it keeps the whole tree in memory, and we must get the push order right by hand. Its time is the same as the direct recursion, one step per call. Building the tree as data only pays off when you need to look at the tree more than once.

### Optimal

Let's use the **leap of faith** twice.

- **Going down:** a call knows its own depth. Its children are exactly one level deeper, so we pass `depth + 1`.
- **Coming up:** assume `walk(n - 1, depth + 1)` prints its whole subtree correctly and returns its number of calls `left`, and the same for `walk(n - 2, depth + 1)` and `right`. Then this call only adds its own line and returns `1 + left + right`.

- **Base case:** `n < 2`. Add the line, return 1.
- **Recursive case:** add the line, call `walk(n - 1)`, then `walk(n - 2)`, return `1 + left + right`.

A wrong turn worth seeing: "the line of `walk(n)` gets `n` pairs of spaces". For `walk(3)` that gives the root 6 spaces and both leaves `walk(0)` none, so the picture is upside down. **Lesson: the depth is a property of the call's place in the tree, not of its argument. If you need it, pass it down.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the line added **before** the two calls? Yes, the calls start in that order.
- Is `walk(n - 1)` called **before** `walk(n - 2)`? Yes.
- Does a leaf return **1**, and an inner call **1 +** its children? Yes: the 1 is the call itself.
- In C++ and Java, do we collect the text and print once? Yes, `string` / `StringBuilder`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: lines go into `lines` on the way down, and the counts come back on the way up.

[[visual:indent-calls-dry-run]]

### What is the time complexity?

Each call writes one line of at most `2n + 8` characters. So the time complexity is `O(C · n)` for one tree, where `C = calls(n)` is at most 3193.

### What is the space complexity?

The stack is at most `n + 1` frames, so `O(n)`. The output text itself is `O(C · n)`.

### Interesting observations

- Printing **before** the calls gives this order, called preorder. Printing after the calls would list `walk(1)`, `walk(0)`, `walk(2)`, `walk(1)`, `walk(3)` for `n = 3`.
- The tree has repeated parts: `walk(2)` appears in the tree of `walk(4)` twice. Later you will learn to stop repeating them.

### Common mistakes

- Indenting by `n` instead of by depth.
- Calling `walk(n - 2)` first: the right count, the wrong picture.
- Returning `left + right` without the 1: counting only the leaves.

### Edge cases our tests check

`n = 0` and `n = 1`, `n = 2`, three trees in one test, and three trees of `walk(16)`.

### Interview follow-ups

- "Print each call when it **returns**, with its count." Move the print after the two calls.
- "Print the depth of the deepest leaf." It is `n - 1` for `n ≥ 1`; check it with your tree.

**Reflection: a recursive function can carry information down in its arguments and bring answers up in its return value, and the tree shows both.**
