## Problem

**For each postfix line (one-letter operands and `+ - * / ^`), print the same expression in prefix. Write it as a function `toPrefix(s)`.**

```text
Input     Output
3         -ab
ab-       +a*bc
abc*+     ^+abc
ab+c^
```

`ab-` is `a - b`, so prefix writes `-ab`. `abc*+` is `a + (b * c)`, so prefix writes `+` first, then `a`, then the prefix of `b * c`, which is `*bc`. `ab+c^` is `(a + b) ^ c`, so prefix writes `^`, then `+ab`, then `c`.

## Understand The Problem

Let's not jump to code. Conversions between notations look like string tricks, and string tricks invite shortcuts that are wrong. So first we understand what must stay the same.

> **Note:** In an interview, for any "convert from form A to form B" task, first ask what must be kept. Here the answer is: the exact tree of the expression. That rules out every shortcut that only moves characters around.

Let's break the statement into its **key parts**:

- Each line is one **valid postfix** expression. Lines are independent.
- Every operand is **one lowercase letter**. There are no numbers and no spaces.
- The five operators `+ - * / ^` are all **binary**: each has exactly two operands.
- In postfix the operator comes **after** its operands; in prefix it comes **before** them.
- Each operator keeps **its own** operands, **left before right**, in both forms.
- We must **not** simplify or reorder, even where maths would allow it.

Before any logic, let's write the shape of the function we will fill in:

```cpp
string toPrefix(const string& s) {
    // read s from left to right
    // keep the finished operands somewhere
    // return the one prefix string that is left
}
```

We don't know every line yet. But we know it takes one string and returns one string of the same length: the same letters and operators, in a new order.

### Questions about the input

- Can a line be a single letter? **Yes**, and then the answer is that letter.
- Can the same letter appear twice? **Yes**, `aa+` is fine, and its prefix is `+aa`.
- Is every line valid postfix? **Yes.** No operator is missing an operand, and nothing is left over.
- How long is a line? **At most 4999 characters**, and all lines together at most `2 · 10^5`.

### Questions about the operators

- Are all five operators binary? **Yes.** There is no unary minus here, so `-` always has two operands.
- Do precedence and associativity matter? **No**, and that is the beauty of postfix and prefix: the position of each operator already fixes the tree. Precedence only matters when you read or write **infix**.
- Should `ab+` become `+ab` or `+ba`? **`+ab`.** We keep the expression, not just its value.

### Questions about the output

- Does the output have the same length as the input? **Yes.** No brackets, no spaces, nothing removed.
- Do the letters keep their order? **Yes.** In postfix, infix and prefix the operands always appear in the same left-to-right order. Only the operators move.
- Is the answer unique? **Yes.** A postfix line describes exactly one tree, and a tree has exactly one prefix form.

> **Note:** "The letters keep their order" is a free sanity check. If your output, with the operators removed, does not spell the same letters as the input with the operators removed, your program is wrong. The tests are built so that a reversed or swapped answer always breaks this check.

### What is the tree?

Every expression is a tree. An operator is a node with two children, its left and right operands. A letter is a leaf. The three notations are three ways to walk the same tree:

- **postfix** is left subtree, right subtree, node;
- **prefix** is node, left subtree, right subtree;
- **infix** is left subtree, node, right subtree (and needs brackets).

Here is the tree of `ab+c^`:

```text
        ^
       / \
      +   c
     / \
    a   b
```

Postfix walks it as `a b + c ^`. Prefix walks it as `^ + a b c`. So our job is: rebuild the tree from postfix, and walk it the other way. We will see that a stack lets us do both in one pass, without ever drawing the tree.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
ab-        ->   a - b          ->   -ab
```

**Why this example?** One operator, and it is `-`, where order matters. The prefix must be `-ab`, not `-ba`. It is the smallest test of "left before right".

```text
abc*+      ->   a + (b * c)    ->   +a*bc
```

**Why this example?** The **right** operand of `+` is a whole expression, `b * c`. In postfix that operand sits between `a` and `+`; in prefix it moves to the end. A trick that only swaps neighbouring characters fails here.

```text
ab+c^      ->   (a + b) ^ c    ->   ^+abc
```

**Why this example?** Now the **left** operand is a whole expression. It also uses `^`, so a reader can see that prefix needs no brackets even for power.

We will use exactly these three lines as the first sample, and the dry run at the end follows them.

Some observations:

- In postfix, when we reach an operator, both its operands are already complete, just before it. That is what makes postfix easy to read with a stack.
- The right operand ends right before the operator. The left operand ends right before the right operand starts.
- In prefix, the operator must be written **before** both of those pieces. So we cannot write the output from left to right as we read; we must hold the pieces until their operator comes.

### Brute force

The most direct idea follows the tree. The **last** character of a postfix line is the root. If it is a letter, the line is just that letter. If it is an operator, the part right before it is its right operand, and the part before that is its left operand. So we can read the line **backwards** with recursion:

```python
def build(s, i):
    c = s[i]
    if c not in OPS:
        return c, i - 1
    right, j = build(s, i - 1)
    left, k = build(s, j)
    return c + left + right, k
```

`build(s, i)` returns the prefix string of the expression that ends at index `i`, and the index just before that expression starts. Let's draw the calls on `abc*+` (indexes 0 to 4):

```text
build(4)  '+'  first needs its right operand, ending at 3
  build(3)  '*'  needs its right operand, ending at 2
    build(2)  'c'  returns ("c", 1)
    build(1)  'b'  returns ("b", 0)
  build(3)  returns ("*bc", 0)
  build(0)  'a'  returns ("a", -1)
build(4)  returns ("+a*bc", -1)
```

It is correct. Its problems are the depth and the copying. A line like `abcd...++++` with 2500 operators makes the recursion 2500 deep, which is past Python's default limit of 1000. And it builds a new string at every operator, which we will talk about below.

### Optimal

Read the line **from left to right** and keep a **stack of strings**. Each string on the stack is a finished operand, already written in prefix.

- A **letter** is pushed as a string of length 1.
- An **operator** `c` pops two strings: first `b` (the right operand, pushed last), then `a` (the left operand). It pushes `c + a + b`.
- At the end exactly one string is left. That is the answer.

```python
def to_prefix(s):
    stack = []
    for c in s:
        if c in OPS:
            b = stack.pop()
            a = stack.pop()
            stack.append(c + a + b)
        else:
            stack.append(c)
    return stack[-1]
```

This is the postfix evaluator from the lesson, with one change: the stack holds strings instead of numbers, and "apply the operator" means "write it in front of its two operands".

Let's run it by hand on `ab+c^`, from index 0. The stack is written bottom to top, so the top is the last entry.

```text
index  char  action                          stack
0      a     push "a"                        [a]
1      b     push "b"                        [a, b]
2      +     b = "b", a = "a", push "+ab"    [+ab]
3      c     push "c"                        [+ab, c]
4      ^     b = "c", a = "+ab", push "^+abc" [^+abc]
```

One string is left: `^+abc`. It matches.

And on `abc*+`:

```text
index  char  action                          stack
0      a     push "a"                        [a]
1      b     push "b"                        [a, b]
2      c     push "c"                        [a, b, c]
3      *     b = "c", a = "b", push "*bc"    [a, *bc]
4      +     b = "*bc", a = "a", push "+a*bc" [+a*bc]
```

One more small case is worth a look, because it can fool a tester: `aa-`. The correct answer is `-aa`, and the reversed answer is also `-aa`. When both operands are the same letter, a swap is invisible. So a test made only of repeated letters cannot catch the swap bug, and a test made only of `+` and `*` cannot catch it either if you only compare values. Our tests mix different letters with `-`, `/` and `^` so that every swap shows up in the output.

> **Note:** Why is the pop order "right first"? In postfix the right operand is written last, so it is pushed last, so it is on top. This is the same rule as evaluating postfix. The difference from the prefix scoring problem is only the direction: there we read prefix from the right and the top was the **left** operand; here we read postfix from the left and the top is the **right** operand.

Why does one left-to-right pass rebuild the tree correctly? Here is the claim we keep true: after reading `s[0..i]`, the stack holds the prefix forms of the complete expressions that make up `s[0..i]`, in order from left to right, the last one on top. At the start the stack is empty, and `s[0..-1]` is empty, so it holds. A letter is a complete expression on its own; pushing it adds it on the right, on top. An operator at index `i` belongs to the two complete expressions right before it; by the claim they are the top two entries, the right one on top; replacing them by `c + a + b` gives the prefix of one complete expression that ends at `i`. At the end the whole line is one complete expression, so one string is left, and it is the prefix of the whole line.

A wrong turn worth seeing: "prefix is just postfix written backwards".

```python
print(s[::-1])
```

For `ab+` it prints `+ba`, not `+ab`. Reversing the line does put each operator in front of its operands, but it also flips every left-right pair. For `+` and `*` the value is the same; the expression is not. And for `ab-` it prints `-ba`, which is `b - a`, a different value. **Lesson: two notations that are "mirror images" are mirrors of the tree walk, not of the string; check the order of the operands, not only the place of the operator.**

A second wrong turn: popping both operands and writing them in the order they came off the stack:

```python
first = stack.pop()
second = stack.pop()
stack.append(c + first + second)
```

The first pop is the **right** operand, so this writes right before left. It gives exactly the same wrong output as reversing the string, which is a nice way to see why the reverse trick fails.

A third wrong turn: "every operand is one letter, so just move each operator two places to the left". For `ab+` that gives `+ab`, correct. For `abc*+` it moves `*` before `b`, getting `a*bc+`, then moves `+` two places left, getting `a*+bc`. The operand of `+` on the right is `*bc`, three characters, not one. **Operands are whole expressions, not characters.**

### How much copying does the stack do?

Each join builds a new string of length `1 + |a| + |b|`. On a chain like `ab+c+d+e+...` the left operand grows by 2 every step, so the total copying is about `1 + 3 + 5 + ... ≈ L^2 / 4` characters for a line of length `L`. With `L ≤ 4999` that is about 6 million characters per line, and the total input is at most `2 · 10^5` characters, so in the worst case about `2.5 · 10^8` simple character copies. That is fast in every language, because copying a string is one machine-level block copy.

If the lines were much longer, say `10^6` characters, this would be too slow. Then we would build the tree instead (each operator remembers the index of its left and right operand) and write the prefix with one walk. The C version does exactly that, because C has no convenient stack of strings; it is a good preview of the next problems in this chapter.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we pop the **right** operand first? Yes: `b = pop()`, then `a = pop()`.
- Do we write **operator, left, right**? Yes: `c + a + b`.
- Is a single letter handled? Yes: it is pushed and it is the answer.
- Is the output the same length as the input? Yes, every character is used once.

[[code-tabs]]

In C++ the two popped strings are moved, not copied, and the joined string reserves its size first, so each join copies each character once. In C we build the tree in arrays: `lft[i]` and `rgt[i]` are the indexes of the operands of the operator at index `i`, and an explicit stack writes the node, then the left subtree, then the right subtree. To get "left before right" from a stack, the right child is pushed first.

Notice how short this part is. The real work was in seeing the stack of finished pieces.

## Testing / Reflection

Let's watch the code on the first sample. At each operator we see the two strings it takes from the stack and the string it pushes back.

[[visual:signal-cabin-dry-run]]

### How do we test it?

Three quick checks catch almost every bug:

- `ab-` must give `-ab`. A reversed or swapped answer gives `-ba`.
- Remove the operators from input and output: the letters must be the same, in the same order.
- Evaluate both forms with small numbers (say `a = 7`, `b = 2`, `c = 3`) using the postfix evaluator and the prefix evaluator. The values must match.

### What is the time complexity?

The stack of strings does one push or one join per character. Each join copies its two operands, so the time complexity is `O(L^2)` in the worst case for a line of length `L`, and `O(L)` for balanced trees. With the limits here (each line at most 4999 characters) that is fast. The tree walk in the C version is `O(L)` always.

### What is the space complexity?

`O(L)` for the tree version. The string stack holds at most `O(L)` characters at any moment too, because the strings on the stack are disjoint parts of the expression.

### Interesting observations

- The letters never move relative to each other. Converting between postfix, prefix and infix only moves operators (and, for infix, adds brackets).
- Postfix read from the left and prefix read from the right use the same stack, with opposite pop orders.
- Reversing a prefix line gives a postfix line of the **mirror** tree, where every left and right operand is swapped. That is why the reverse trick is wrong for `-`, `/` and `^`.

### Common mistakes

- Reversing the string.
- Writing the operands in pop order (right before left).
- Treating operands as single characters when moving operators.
- Recursing from the end of a long line and passing Python's default recursion limit.
- Reading lines with a line-based reader and keeping a stray carriage return at the end, which then gets pushed as an operand.
- Building the answer with repeated string insertions at the front, which copies the whole answer at every step.

### Edge cases our tests check

A single letter, lines that use one letter only (`aaa+-` style, where a swap can hide), long left chains `ab+c+d+...`, long right chains `abcd...+++`, lines that use only `-`, `/` and `^` (where any swap changes the meaning), and 10000 short lines at once.

### Interview follow-ups

- "Convert prefix to postfix." Read the prefix from the right; pop `a` (left, on top) and then `b`; push `a + b + c`.
- "Convert postfix to fully bracketed infix." Push `"(" + a + c + b + ")"` instead.
- "Print infix with as few brackets as possible." That needs precedence and associativity; it is one of the next problems.
- "Make it linear even for very long lines." Build the tree with indexes and walk it once, as the C version does.
- "Count how many operators have a left operand that is itself an operator." Keep, next to each string, the type of its root; the count is a by-product of the same stack.
- "Do it for multi-letter names separated by spaces." Split on spaces first; the stack does not care how long a token is.

**Reflection links a new idea to an old one: a stack of numbers evaluates an expression; the same stack of strings rewrites it. Postfix, prefix and infix are three walks of one tree, and a stack is how we rebuild the tree on the fly.**
