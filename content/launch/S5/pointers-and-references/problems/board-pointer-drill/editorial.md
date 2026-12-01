## Problem

**Run a short script of boxes and arrows (`new`, `=`, `.val`, `null`) and print what every `print` and `same` line shows.**

```text
Input              Output
11                 7
a = new 5          NO
b = a              YES
b.val = 7          9
print a            7
c = new 7
same a c
same a b
a = c
c.val = 9
print a
print b
```

`b = a` makes two arrows to one box, so `b.val = 7` is seen through `a`. Boxes `a` and `c` both hold 7 but are different boxes, so `same a c` is `NO`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For trace questions the key question is: "does this line change a box, or move an arrow?"

Let's break the statement into its **key parts**:

- A **variable** holds an arrow, not a number.
- A **box** holds the number. Boxes are made only by `new`.
- `x = y` **copies the arrow**. It never copies a box.
- `x.val = v` **changes a box**. Every name pointing there sees it.
- `same` compares **boxes**, not numbers.
- A variable never assigned is `null`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<string> runScript(const vector<string>& lines) {
    // keep: for every name, which box it points to (or null)
    // keep: for every box, its number
    // for each line: change a box, move an arrow, or print
}
```

We don't know every line yet, but we know we need two tables: names to boxes, and boxes to numbers.

### Questions about the input

- Can a name be used before it is set? **Yes**, and then it is `null`.
- Can `x.val = v` happen when `x` is `null`? **No**, the input promises it.
- Can numbers be negative? **Yes**, from `-10^9` to `10^9`.
- How many lines? **Up to 20000.**

### Questions about the output

- Two `null` names in `same`? **YES.**
- Equal numbers in different boxes? **NO.**

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
p = new 3 / q = p / p = null / print p / print q   ->  null, 3
```

**Why this example?** Moving `p` to `null` moves only `p`'s arrow. The box with 3 is still there, and `q` still leads to it.

```text
a = new 7 / b = new 7 / same a b   ->  NO
```

**Why this example?** Equal numbers, different boxes. This is Java's `==` on two objects with equal fields.

```text
a = new 1 / b = a / a = new 2 / print b   ->  1
```

**Why this example?** `a = new 2` makes a new box and moves `a`. It does not touch the box that `b` still holds.

Some observations:

- Each line does exactly one of three things: **makes a box**, **moves one arrow**, or **changes one box**.
- An arrow can be stored as a box number. Then "same box?" is just "same number?" on those box numbers.
- No line ever copies a box. So we never copy numbers between boxes.

### Brute force

The most literal way is to let the language do it. In Python, make a real `Box` object for every `new`, keep a dictionary from names to objects (or `None`), and answer `same` with `is`. This is exactly what the script means, and it is our `brute.py`. It is correct; it just hides the arrows inside Python.

### Optimal

Let's make the arrows visible. Give every box an id `0, 1, 2, …` in the order `new` makes them.

- `ref[name]` = the id of the box the name points to, or `-1` for `null`.
- `vals[id]` = the number inside box `id`.

Then each line is one step:

```python
if p[0] == "print":
    box = ref.get(p[1], -1)
    out.append("null" if box == -1 else str(vals[box]))
elif p[0] == "same":
    out.append("YES" if ref.get(p[1], -1) == ref.get(p[2], -1) else "NO")
elif p[0].endswith(".val"):
    vals[ref[p[0][:-4]]] = int(p[2])
elif p[2] == "new":
    vals.append(int(p[3]))
    ref[p[0]] = len(vals) - 1
elif p[2] == "null":
    ref[p[0]] = -1
else:
    ref[p[0]] = ref.get(p[2], -1)
```

Let's run it by hand on the first sample, from the first line:

```text
a = new 5   vals = [5]       ref: a->0
b = a       vals = [5]       ref: a->0, b->0
b.val = 7   vals = [7]       box 0 changes
print a     prints 7         a->0 holds 7
c = new 7   vals = [7, 7]    ref: c->1
same a c    prints NO        0 != 1
same a b    prints YES       0 == 0
a = c       ref: a->1        only a moves
c.val = 9   vals = [7, 9]    box 1 changes
print a     prints 9
print b     prints 7         b still at box 0
```

> **Note:** Notice `same a c`: both boxes hold 7, and the answer is still `NO`. We compare ids `0` and `1`, never `vals[0]` and `vals[1]`.

A wrong turn worth seeing: store numbers in the variables directly, so `b = a` copies 5 into `b`. Then `b.val = 7` changes only `b`, and `print a` prints 5 instead of 7. **Lesson: `b = a` on objects copies the arrow; after it there is one box, not two.**

A second wrong turn is in `x = new v`: "x already has a box, so just write `v` into it". That changes the old box for every alias. On the third example above, `a = new 1 / b = a / a = new 2 / print b`, it prints 2 instead of 1. **Lesson: `new` always makes a fresh box, and only the name on the left moves to it.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does a missing name read as `-1` (`null`)? Yes.
- Does `same` compare box ids, not numbers? Yes.
- Does `new` always append a new box? Yes.
- Are numbers stored as 64-bit or at least 32-bit signed? Yes, `|v| ≤ 10^9` fits `int`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: watch `ref` (the arrows) and `vals` (the boxes) change one line at a time.

[[visual:drill-dry-run]]

### What is the time complexity?

Each line is one hash map lookup or update and one array step, so `O(1)` on average per line. The time complexity is `O(m)`, plus splitting the lines.

### What is the space complexity?

`O(m)`: at most one box per line and one entry per name.

### Interesting observations

- The two rules from the lesson are the whole program: **a field assignment changes the box; a variable assignment moves one arrow.**
- A box with no arrow left is still in `vals`. In Java the garbage collector would free it; in C++ it would be a leak.
- `same` with two `null` names is `YES`, just like `null == null` in Java.

### Common mistakes

- Copying the number on `x = y`: aliases stop seeing changes.
- Comparing numbers in `same`: equal values in different boxes say `YES`.
- Reusing the old box on `x = new v`: other aliases see the new number.
- Crashing on a name never set: read it as `null`.

### Edge cases our tests check

Names used before they are set, `same` on two `null` names, equal numbers in different boxes, `new` on a name that shares its box, long chains of `x = y`, negative numbers, and 20000 lines.

### Interview follow-ups

- "Add `x.next = y` so boxes can point to boxes." Store a second array `nxt[id]`; that is a linked list.
- "Which boxes have no arrow left at the end?" Count boxes that no `ref` value points to: those are what a garbage collector frees.

**Reflection: every pointer puzzle becomes easy when you keep two tables, names to boxes and boxes to values, and ask of every line: does it change a box, or move an arrow?**
