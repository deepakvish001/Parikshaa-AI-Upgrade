## Problem

**A line of brackets describes boxes: `()` is an empty box worth 1, boxes side by side add, and a box with things inside is worth twice the inside. Print the total value modulo `1000000007`. Write it as `boxValue(s)`.**

```text
Input        Output
(()(()))     6
```

The big box holds `()` (worth 1) and `(())` (worth `2 · 1 = 2`). Its inside is worth 3, so the big box is worth `2 · 3 = 6`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here two questions shape everything: "how deep can the boxes go?" (it decides recursion or not) and "how big can the value get?" (it decides the modulo and the types).

Let's break the statement into its **key parts**:

- The input is a **balanced** string of `(` and `)`: every box opens and closes.
- An **empty** box `()` is worth **1**.
- Boxes **side by side** **add**.
- A box with something inside is worth **twice** the inside.
- The answer is printed **modulo `1000000007`**.
- The string can have **400000** characters, and boxes can nest **200000** deep.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long boxValue(const string& s) {
    // returns the total value of the row s, modulo 1000000007
}
```

We don't know the inside yet. But we know the input is one string, the output is one number, and the rules talk about "inside" and "side by side": the structure is **nested**.

### Questions about the input

- Is the string always balanced? **Yes.** We do not need to check it.
- Can the outermost level have several boxes? **Yes**, like `()()()`. They are side by side on the table, so they add.
- Can a box hold several boxes? **Yes**, like `(()())`, whose inside is worth `1 + 1 = 2`, so the box is worth 4.
- Are there any other characters, like spaces or letters? **No**, only `(` and `)` on one line.
- How deep can it go? **200000** boxes, one inside the other, when the string is all `(` then all `)`.

### Questions about the value

- Can the value be huge? **Yes.** A nest of depth `d` is worth `2^(d−1)`. With `d = 200000`, that is a number with about 60000 digits.
- Does `long long` hold it? **No.** `2^63` already overflows. So we take the remainder modulo `1000000007` as we go. Sums and doubles both behave well with remainders: `(a + b) mod M` and `(2a) mod M` can be computed from `a mod M` and `b mod M`.
- Is any intermediate value bigger than `2 · M`? **No**, if we reduce after every step. `2 · 1000000006` is about `2 · 10^9`, which fits in a 64-bit integer easily (and even in a JavaScript `Number`).

### Questions about the output

- Can the answer be 0? It is the remainder of a positive number, so in principle a value could be a multiple of `1000000007`. That is very unlikely in our tests, but the code must not treat "remainder 0" as "empty box". Keep this in mind; it decides how we detect an empty box.

> **Note:** "Deep nesting" is the trap of this problem. The rules are recursive, so a recursive function looks natural. But a recursion 200000 calls deep overflows the default stack in C++ (about 8 MB), in Java (often about 512 KB to 1 MB), in Python (the limit is 1000 frames by default) and in JavaScript. Recursion on substrings is also slow. We want one loop and an explicit stack.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
()()()   ->   1 + 1 + 1 = 3
```

**Why this example?** Only the "side by side" rule. No box is inside another.

```text
((()))   ->   innermost 1, middle 2 · 1 = 2, outer 2 · 2 = 4
```

**Why this example?** Only the "inside" rule. Each level doubles, so depth 3 gives `2^2 = 4`.

```text
()(())((()))   ->   1 + 2 + 4 = 7
```

**Why this example?** Both rules together, three separate nests on the table. A good check that "side by side" happens at every level, including the table.

We will use the first sample, `(()(()))`, for the hand run: it has an empty box inside a box, side by side with a deeper box.

Some observations:

- When we read a `)`, the box that closes is the **most recently opened** box that is still open. That is the stack property: last opened, first closed.
- At that moment we know everything inside it, so we can compute its value.
- Its value must then be **added** to the box around it, which is still open, and which is now the most recent open box.
- So we need, for every open box, a **running total** of the values of the boxes found inside it so far. And for the table (the outermost level), one more running total.

It helps to draw the first sample as a tree once. Each box is a node, and the boxes directly inside it are its children; the table is the root:

```text
table
└── big box            2 · (1 + 2) = 6
    ├── A  ()          1
    └── B  (())        2 · 1 = 2
        └── C  ()      1
```

The value of a node needs the values of its children first: it is computed **bottom-up**. A recursive function walks this tree top-down and combines on the way back. The string, read left to right, meets every node's closing bracket only after all its children have closed. So a single left-to-right pass meets the nodes in exactly the bottom-up order we need, and a stack holds the nodes whose children are still being collected. We never build the tree; the brackets are the tree.

### Which tool and why

The words "inside" and "the box that closes is the latest one opened" are the clue for a **stack**, the same tool as checking balanced brackets. Here the stack does not only remember **that** a box is open; each entry also carries a **running total** for that box. When the box closes, its total is popped, turned into the box's value, and added into the entry below. This is the "expressions with a stack" pattern: brackets build a tree, and a stack lets us compute bottom-up without ever building the tree or recursing. The size clue agrees: 400000 characters means one pass, and 200000 levels means no recursion.

### Brute force

The rules read like a recursive function. Split the row into its top-level boxes by counting brackets, and value each box from its inside:

```python
def value(s, lo, hi):          # value of the row s[lo:hi]
    total = 0
    i = lo
    while i < hi:
        find j, the bracket that closes s[i], by counting depth
        if j == i + 1:
            total += 1                         # empty box
        else:
            total += 2 * value(s, i + 1, j)    # box with things inside
        i = j + 1
    return total
```

It is correct, and with exact Python integers and `% M` at the end it is our `brute.py` for small strings.

Two things go wrong on big input:

1. **Time.** Finding `j` scans the whole box. For a deep nest `((((...))))`, the outer call scans all `n` characters, the next call scans `n − 2`, then `n − 4`, and so on. That is about `n^2 / 4` steps: `4 · 10^10` for `n = 400000`. Far too slow.
2. **Depth.** The calls go 200000 deep. In C++ that is usually a stack overflow; in Python it needs a raised recursion limit and a thread with a big stack just to start.

Let's see the scanning cost on a small deep nest, `((((()))))` with `n = 10`:

```text
value(0, 10): scan from 0 to find the close of s[0]: 10 characters
  value(1, 9): scan 8 characters
    value(2, 8): scan 6 characters
      value(3, 7): scan 4 characters
        value(4, 6): scan 2 characters, empty box: 1
total scanned: 10 + 8 + 6 + 4 + 2 = 30
```

For `n` characters the total is `n + (n − 2) + (n − 4) + ... ≈ n^2 / 4`. Doubling `n` makes it four times slower. The stack solution reads each character exactly once.

### Optimal

Read the string once, left to right, with a stack `st` of running totals. Start with `st = [0]`: the table, with nothing on it yet.

- On `(`: a box opens. Push `0`: the new box has nothing inside yet.
- On `)`: a box closes. Pop its total `inside`.
  - If the previous character is `(`, the box is **empty**: its value is 1.
  - Otherwise its value is `2 · inside` (modulo `M`).
  - Add the value to the new top (the box around it, or the table), modulo `M`.

At the end the stack is back to one entry, the table, and that is the answer.

```python
st = [0]
for i, ch in enumerate(s):
    if ch == "(":
        st.append(0)
    else:
        inside = st.pop()
        if s[i - 1] == "(":
            val = 1
        else:
            val = 2 * inside % MOD
        st[-1] = (st[-1] + val) % MOD
return st[0]
```

Let's run it by hand on the first sample, `(()(()))`, characters numbered from 0. The stack is written bottom to top; the bottom is the table.

```text
i  ch  action                                   stack after
0  (   open the big box                         [0, 0]
1  (   open box A                               [0, 0, 0]
2  )   A closes, previous is (: empty, val 1    [0, 1]
3  (   open box B                               [0, 1, 0]
4  (   open box C                               [0, 1, 0, 0]
5  )   C closes, empty, val 1, add to B         [0, 1, 1]
6  )   B closes, inside 1, val 2, add to big    [0, 3]
7  )   big closes, inside 3, val 6, add        [6]
```

The answer is `st[0] = 6`. Notice how the stack is exactly the list of boxes that are open at each moment, plus the table at the bottom, and each entry knows how much has been found inside it.

One more, `()(())((()))`, three nests side by side on the table:

```text
i   ch  stack after       note
0   (   [0, 0]
1   )   [1]               empty box on the table: +1
2   (   [1, 0]
3   (   [1, 0, 0]
4   )   [1, 1]            empty box: +1 to its box
5   )   [3]               that box is 2 · 1 = 2: table 1 + 2
6   (   [3, 0]
7   (   [3, 0, 0]
8   (   [3, 0, 0, 0]
9   )   [3, 0, 1]
10  )   [3, 2]
11  )   [7]               2 · 2 = 4: table 3 + 4
```

The table entry collects `1 + 2 + 4 = 7`. The "side by side" rule is just the addition into the entry below, at every level, the table included.

### Why the stack is correct

Here is the invariant, the fact that stays true after every character: **the stack holds one entry for the table and one for each box that is open right now, from outermost to innermost, and each entry equals (modulo `M`) the total value of the closed boxes that sit directly inside it so far.**

- At the start, nothing is open and nothing is closed: `[0]`. True.
- On `(`, a new box opens with nothing closed inside it yet: we push `0`. The other entries do not change. True.
- On `)`, the innermost open box closes. Its entry is the total of the boxes directly inside it, which is all of its contents, because every box inside it has already closed (the string is balanced). So its value is 1 if that content is empty, and twice the total otherwise, exactly the rules. That box is a closed box directly inside the next entry, so we add its value there. True again.

At the end every box is closed, only the table is left, and its entry is the total value of the boxes directly on the table, which is the answer.

Now the second sample: 40 boxes in a nest, then one empty box beside them. The innermost box is empty and gives 1. Each of the 39 boxes around it doubles the value: `2^39 = 549755813888`. With the remainder taken at every doubling, the numbers stay below `2 · 10^9`, and at the end the nest adds `549755813888 mod 1000000007 = 755810045` to the table. The empty box beside it adds 1. Answer: `755810046`.

Let's check that remainder by hand: `1000000007 · 549 = 549000003843`, and `549755813888 − 549000003843 = 755810045`. The program never needs the number `2^39` itself, only its remainders along the way; at depth 70 a 64-bit variable could not even hold the exact value.

> **Note:** We decide "empty" by looking at the **previous character**, not by checking `inside == 0`. Because we keep only remainders, a box with things inside could, in theory, have `inside ≡ 0 (mod M)`, and the check `inside == 0` would then call it empty and give 1 instead of 0. The previous-character test is exact and costs nothing: `()` is empty, and anything else between the brackets is not.

A wrong turn worth seeing: "a box adds 1 to its contents (the box itself)". That rule gives `(()) = 2` by luck (inside 1, plus 1), so it looks right on the smallest test. But `(()()) = 3` instead of `4`, and the first sample gives 4 instead of 6. **Lesson: test a rule on a case where two different rules disagree, not on the case where they happen to agree.**

A second wrong turn: "Python and Java have big numbers, so compute exactly and take `% M` at the end". In Java, `long` silently overflows after 63 doublings: a nest of depth 68 already prints garbage. In Python the exact number is right but has tens of thousands of digits, and every addition costs time proportional to its length. **Lesson: when the statement says "modulo", reduce after every step.**

A third wrong turn is a clever one: "the value is the sum, over empty boxes, of `2^depth`". It is true if `depth` counts the boxes **around** the empty box, not including itself: an empty box on the table has depth 0 and is worth `2^0 = 1`. If `depth` includes the box itself, every term is doubled, and so is the answer. **Lesson: check a formula on the base case first: `()` must give 1.**

That third idea is actually a fine second solution. Let's see why it is correct: each doubling comes from one box that contains the empty box, so an empty box with `d` boxes around it is counted with factor `2^d` in the total. And the sum rule makes the total exactly the sum of these contributions. With a running `depth` counter and powers of 2 modulo `M` (doubling a running power, or `pow(2, d, M)`), it is also `O(n)`.

```python
depth, total = 0, 0
for i, ch in enumerate(s):
    if ch == "(":
        depth += 1
    else:
        if s[i - 1] == "(":
            total = (total + pow(2, depth - 1, MOD)) % MOD
        depth -= 1
```

On the first sample the empty boxes are at positions 1–2 (one box around them, `depth − 1 = 1`, worth 2) and 4–5 (two boxes around, worth 4): `2 + 4 = 6`. Same answer. The stack version is the one to learn here, because it generalises to rules that are not a simple sum of powers, like different multipliers for different kinds of brackets.

A fourth, smaller wrong turn: starting with an **empty** stack, because "the stack holds the open boxes, and at the start no box is open". Then the last `)` of `()` pops the only entry and has nowhere to add its value: in Python `st[-1]` on an empty list raises an error, in C++ `st.back()` on an empty vector is undefined. **Lesson: the outermost level (the table) needs its own entry, exactly like every box does.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the stack start with **one** entry for the table? Yes, `[0]`.
- Is "empty" decided by the **previous character** being `(`? Yes.
- Is `% M` taken after the doubling **and** after the addition? Yes.
- Are the types big enough for `2 · (M − 1) + (M − 1)`? That is about `3 · 10^9`: `long long` / `long` in C++, C and Java. In JavaScript a `Number` is exact up to `2^53`, far more than enough.
- Is there **no recursion**? Yes: depth 200000 is safe because the stack is our own array.
- Does the code read `s[i − 1]` only when `s[i]` is `)`? Yes, and then `i ≥ 1` always holds, because a balanced string never starts with `)`.

[[code-tabs]]

Language notes:

- **Java** uses a `long[]` of size `n / 2 + 2` as the stack, with an index `top`, instead of `ArrayDeque<Long>`, which would box every number. The input is one long line; the `In` class reads it with a big buffer. With 400000 characters, reading the line once and walking it with `charAt` is fast; building a new `String` for every character would not be.
- **C** keeps the string in a static array of 400005 characters and the stack in one `malloc` of `n / 2 + 2` numbers.
- **C++** uses a `vector<long long>` with `push_back` / `pop_back`; `st.back()` is the top.
- **Python** and **JavaScript** use lists; `st[-1]` and `st[st.length - 1]` are the top.

Why not just raise the recursion limit and keep the recursive brute force? Here is what each language does with 200000 nested calls by default:

```text
C++ / C     about 8 MB of stack: often a crash (segmentation fault) somewhere above 10^5 frames
Java        about 512 KB to 1 MB on many judges: StackOverflowError far earlier
Python      limit 1000 frames: RecursionError, and raising it can crash the interpreter
JavaScript  about 10^4 frames: RangeError: Maximum call stack size exceeded
```

You can work around each of these (a thread with a big stack in Java and Python), and S5 shows how. But the recursion here is also `O(n^2)`, so the workaround fixes only half of the problem. The loop with an explicit stack fixes both.

## Testing / Reflection

Let's watch the code on the first sample, step by step: every `(` pushes a new running total, and every `)` pops one, turns it into a box value and adds it to the box around it.

[[visual:gift-box-dry-run]]

### What is the time complexity?

Each character is read once and does `O(1)` work: one push, or one pop with a multiplication, an addition and two remainders. So the time complexity is `O(n)`: 400000 steps, instant in every language. Compare that with the `n^2 / 4 = 4 · 10^10` character reads of the recursive brute force on a deep nest: the difference is not a constant factor, it is the difference between a blink and many minutes.

### What is the space complexity?

The stack holds one entry per open box plus the table: at most `depth + 1 ≤ 200001` numbers, `O(depth)`, which is `O(n)` in the worst case. That is about 1.6 MB of 64-bit numbers, far below the memory limit. The same depth as a recursion would need 200001 call frames, each holding a return address, saved registers and local variables: many times more memory, and on the small system stack instead of the large heap.

### Interesting observations

- The stack at any moment is a picture of the boxes that are open, from the table (bottom) to the innermost (top). This is the same stack a recursive solution would use, but here it is our own array, so its depth is limited only by memory.
- The value has a closed form: the sum over empty boxes of `2^d`, where `d` is the number of boxes around that empty box. So the value is always a sum of powers of 2, and two strings with the same multiset of empty-box depths are worth the same, whatever their shape.
- The biggest value for a given length `n` is a single deep nest (`2^(n/2 − 1)`), and the smallest is a flat row (`n / 2`).
- Box values are always powers of 2 or sums of them, so before the remainder every value is a positive integer, and the answer is 0 only if the exact value is a multiple of `1000000007`. Because `1000000007` is odd, a pure nest `2^(d−1)` is never a multiple of it, so its remainder is never 0.
- Checking "empty" by the previous character also works for the very first `)` of the string, because the first character of a balanced string is always `(`, so `s[i − 1]` exists whenever `s[i]` is `)`.

### Common mistakes

- `(A) = A + 1` instead of `2 · A`.
- Taking the remainder only at the end: overflow in C++ and Java, slowness in Python.
- `inside == 0` as the test for an empty box: wrong when the remainder of a non-empty inside is 0.
- Recursion: a stack overflow at depth 200000, and `O(n^2)` if each call scans for its matching bracket.
- Starting the stack empty (no entry for the table): the last `)` has nowhere to add its value.

### A quick stress test

Generate random balanced strings of length 2 to 24 (a random walk that never goes below 0 and ends at 0), and compare the stack solution with `brute.py`, which uses exact Python integers. Add special shapes by hand: `()()...()`, `((((...))))`, and a "comb" `(()(()(()...)))`, where each level has an empty box and the next level. For big inputs, compare the stack solution with the "sum of `2^depth`" solution: two different correct ideas that agree on 400000 characters are good evidence.

### How the tests catch each wrong solution

- **`A + 1` instead of `2 · A`:** fails the first sample at once (4 instead of 6), and every test with two boxes inside one box.
- **No remainder until the end:** right while the deepest nest is below 64 levels; wrong on the edge test with 68 levels, the deep boundary test and the big random tests.
- **Depth counted with the box itself:** every answer is exactly double. It fails even `()`.
- **Recursion on substrings:** right on small tests, but the deep tests (199998 levels) and the combs make it scan about `10^10` characters: time limit exceeded.

### Edge cases our tests check

A single `()`; `(())`; a flat row of three; `(()())` (the `A + 1` trap); a nest of depth 3; the comb; nests of depth 1, 2 and 3 side by side; a nest 68 deep (passes 64 bits); a nest 62 deep (its exact value `2^61` still fits in a signed 64-bit `long`, so only the remainder step is tested); 200000 empty boxes in a row; a nest 199998 deep with empty boxes around it; random strings of 400000 characters, bushy rows of small nests, and deep combs, where any `O(n^2)` idea is far too slow.

### Interview follow-ups

- "Also print how deep the deepest empty box is." Keep a depth counter (it is `len(st) − 1`) and its maximum.
- "Three kinds of brackets, `()`, `[]`, `{}`, with different multipliers (2, 3, 5)." Push the multiplier with the running total, or look at the closing character: the stack shape stays the same.
- "The string may be unbalanced: print `-1` then." Check `len(st) > 1` before every pop and `len(st) == 1` at the end.
- "Rohan also writes letters between the brackets for the gifts, each worth its own price." Add the price of a letter to the top entry when you read it; the rest of the loop is unchanged. This is the step from a bracket checker to a small expression evaluator.
- "Print the value of every box, in the order the boxes close." Output `val` at every `)`; the stack already computes it.
- "Find the most valuable single box." Keep the maximum of `val` over all boxes, but compare exact values, not remainders: compare depths and sizes, or keep the values as logarithms, because remainders do not preserve order.
- "Answer many queries: the value of the substring between positions `l` and `r`, where it is balanced." Precompute for every position the depth and prefix sums of `2^depth` over empty boxes, then each query is the difference of two prefix sums divided by `2^(depth at l)` (with a modular inverse of 2).

**Reflection: a nested definition invites recursion, but a stack does the same work bottom-up, one character at a time, with no depth limit. Keep in each stack entry exactly what the closing bracket will need, and reduce modulo at every step.**
