## Problem

**For each postfix line (one-letter operands and `+ - * / ^`), print the same expression in infix with the fewest brackets, so that the usual reading rules give back exactly the same expression. Write it as a function `fewestBrackets(s)`, without recursion.**

```text
Input     Output
3         (a+b)*c
ab+c*     a+(b-c)
abc-+     a-b-c
ab-c-
```

`ab+c*` multiplies `a+b` by `c`; without brackets `a+b*c` would multiply only `b`. `abc-+` adds `a` and `b-c`; without brackets `a+b-c` would be read as `(a+b)-c`. `ab-c-` is `(a-b)-c`, and that is exactly how `a-b-c` is read, so no brackets are needed.

## Understand The Problem

Let's not jump to code. Brackets are a topic where everybody "knows" the answer and most first attempts are wrong in one small case. So we will pin the rules down exactly before we write anything.

> **Note:** In an interview, the question "when does a bracket matter?" has a precise answer, and it is worth saying out loud: a bracket around a child is needed exactly when, without it, the reader would attach the child's operator to something else. That depends on precedence **and** on associativity, and on which side the child is.

Let's break the statement into its **key parts**:

- Each line is one **valid postfix** expression with one-letter operands. Lines are independent.
- Postfix already fixes the tree: every operator has exactly two operands, a **left** one and a **right** one.
- We print **infix**: left operand, operator, right operand, with brackets where needed.
- The reader uses **precedence**: `^` above `* /` above `+ -`.
- The reader uses **associativity**: `+ - * /` are left-associative, `^` is right-associative.
- We keep the **expression**, not just the value: `a+(b+c)` keeps its brackets.
- Lines can be long (up to `2 · 10^5` characters in all) and nested very deep, so **no recursion**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
string fewestBrackets(const string& s) {
    // 1) rebuild the tree from postfix, with a stack of node indexes
    // 2) for every operand, decide: does it need brackets around it?
    // 3) write the tree in infix order, without recursion
}
```

We don't know every line yet. But we know it reads one string and returns one string, and that the work splits into "build", "decide" and "write".

### Questions about the input

- Can a line be a single letter? **Yes**, and the answer is that letter.
- Is every line valid postfix? **Yes.**
- Are there numbers, spaces or unary operators? **No.** Only `a` to `z` and the five binary operators.
- How deep can the nesting be? As deep as the line: `abcd...----` with `10^5` operators is a chain `10^5` levels deep.

### Questions about the reading rules

- Do `*` and `/` have the same level? **Yes.** So `a/b*c` is `(a/b)*c`, read left to right, and `a/(b*c)` needs its brackets.
- Do `+` and `-` have the same level? **Yes.** `a-b+c` is `(a-b)+c`.
- Is `^` the only right-associative operator? **Yes.** `a^b^c` is `a^(b^c)`.
- Is there anything stronger than `^`? Only a letter, or a bracket, which counts as one operand.

### Questions about the output

- Is the answer unique? **Yes.** Each bracket pair is either needed or not, independently of the others, so "the fewest" is one exact string.
- Can there be brackets around the whole expression? **Never**: the root has no parent, so nothing can steal its operands.
- Can there be brackets around a single letter? **Never.** A letter cannot be split.
- How long is the output? At most `L + 2 · (number of operators)`, so at most about `2 · 10^5 + 2 · 10^5`, which is `4 · 10^5` characters.

> **Note:** The phrase "exactly the same expression" is the whole problem. `a+(b+c)` and `a+b+c` have the same value, but different trees: in the first the top `+` has right operand `b+c`, in the second its left operand is `a+b`. We must reproduce the tree, so brackets that algebra would drop must stay.

### How does a reader group an infix line?

Think of each operator as having a **pull**. A higher precedence means a stronger pull. In `a+b*c`, the letter `b` sits between `+` and `*`; `*` pulls harder, so `b` goes with `*`. In `a-b-c`, the letter `b` sits between two `-` of equal pull; for a left-associative operator the **left** one wins, so `b` goes with the first `-`. In `a^b^c`, `b` sits between two `^`; for a right-associative operator the **right** one wins, so `b` goes with the second `^`.

A bracket is a wall: nothing outside can pull anything inside. So our job is to put a wall around an operand exactly when the reader would otherwise pull part of it away.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
ab+c*      ->   (a+b)*c
```

**Why this example?** The left operand `a+b` is **weaker** than its parent `*`. Without the bracket, `*` would pull `b` away from `+`. It is the plain precedence case.

```text
abc-+      ->   a+(b-c)
```

**Why this example?** The right operand `b-c` has the **same** level as its parent `+`. Without the bracket, `a+b-c` is read left to right as `(a+b)-c`. Equal level on the right side of a left-associative operator needs brackets. This is the case most people miss.

```text
ab-c-      ->   a-b-c
```

**Why this example?** The same level again, but now on the **left** side. Left to right reading groups `a-b` first anyway, so no bracket is needed. Together with the previous example it shows that the **side** matters.

And the second sample shows the right-associative operator:

```text
ab^c^      ->   (a^b)^c
abc^^      ->   a^b^c
```

For `^` everything flips: equal level on the **left** needs brackets, equal level on the **right** does not.

One more example mixes all three levels and both sides at once: `abc^*de-/` is `(a*(b^c))/(d-e)`.

```text
abc^*de-/   ->   a*b^c/(d-e)
```

The `^` inside `*` is stronger, so it stays bare: `a*b^c`. The `*` is the left child of `/` at the same level, which is the safe side for a left-associative operator, so it stays bare too. The `d-e` is weaker than `/`, so it gets brackets. Out of three possible bracket pairs, only one is needed.

Some observations:

- Whether a child needs brackets depends only on three things: the child's operator, the parent's operator, and the side (left or right).
- A letter never needs brackets. We can give letters the highest "level", say 4, so they are never weaker than anything.
- The decision does not depend on anything above the parent. If a child is safe next to its parent, nothing further up can reach it, because the parent itself is either a whole operand or wrapped.

That last point deserves a moment. Why can a grandparent never steal from a grandchild? Suppose the parent `P` is not bracketed in its own parent `G`. Then `P` was found "at least as strong as `G` on that side". A child `C` of `P` that is not bracketed is "at least as strong as `P` on its side". If `G` could pull part of `C`, it would have to pull harder than `P` does at that point, but `P` already wins against `G`. So the rule is local, and we can decide each child by looking only at its parent.

### The rule

Let `p` be the parent's level and `q` the child's level (letters have level 4).

- **Left child:** brackets if `q < p`, or if `q == p` and the parent is `^`.
- **Right child:** brackets if `q < p`, or if `q == p` and the parent is not `^`.

Everything else is printed bare. Let's check the rule on a mixed case, `ab+cd-*e/`, which is `((a+b)*(c-d))/e`:

```text
node   parent  side   child level  parent level  brackets?
a+b    *       left   1            2             yes (weaker)
c-d    *       right  1            2             yes (weaker)
(..)*(..) /    left   2            2             no  (equal, left side, / is left-assoc)
e      /       right  4            2             no  (a letter)
```

So the answer is `(a+b)*(c-d)/e`. The reader groups `(a+b)*(c-d)` first, because `*` and `/` go left to right, and then divides by `e`. That is the tree we started with.

Here is the whole rule as a table, for a parent of each level and a child of each level. "L" is the child on the left, "R" on the right; "( )" means brackets.

```text
parent      child + -     child * /     child ^       letter
+ -         L: no         L: no         L: no         no
            R: ( )        R: no         R: no         no
* /         L: ( )        L: no         L: no         no
            R: ( )        R: ( )        R: no         no
^           L: ( )        L: ( )        L: ( )        no
            R: ( )        R: ( )        R: no         no
```

Read the table along a row: a parent wraps every weaker child on both sides, never wraps a stronger child, and for an equal child it wraps the side that the reader would otherwise group the wrong way. The diagonal is the only place where the side matters, and the `^` row is the mirror of the others on the diagonal.

### Why is this the fewest, and why is it right?

Two things must be true: every bracket we write is needed, and every bracket we skip is safe.

**Every bracket we write is needed.** Take a child that the rule wraps, say a right child `C` of parent `P` with `C` weaker than `P`. Remove the bracket. Now the first operator inside `C` that is at the top of `C` (its root) sits right after the operand that precedes it, and `P` sits on the other side of that operand. The reader compares the two: `P` is stronger, so `P` takes that operand, and the tree changes. The equal-level cases are the same argument with associativity breaking the tie the wrong way.

**Every bracket we skip is safe.** Take a child that the rule leaves bare. Its root operator is stronger than the parent, or equal and on the side where the tie goes to the child. So at the border between the child and the parent, the child keeps its operand. And we showed above that nothing further up can do better than the parent. So the reader rebuilds the same tree.

Since each pair is decided on its own, and each decision is forced, the answer is unique.

### Brute force

The most direct idea is the postfix-to-infix stack from the lesson, with a small change: keep, next to every string, the level of its top operator. When an operator comes:

- pop the right piece `(b_text, pb)` and the left piece `(a_text, pa)`;
- wrap `a_text` in brackets if the left rule says so, and `b_text` if the right rule says so;
- push `(a_text + c + b_text, p)`.

```python
stack = []
for c in s:
    if c in PREC:
        b_text, pb = stack.pop()
        a_text, pa = stack.pop()
        p = PREC[c]
        if pa < p or (pa == p and c == "^"):
            a_text = "(" + a_text + ")"
        if pb < p or (pb == p and c != "^"):
            b_text = "(" + b_text + ")"
        stack.append((a_text + c + b_text, p))
    else:
        stack.append((c, 4))
answer = stack[0][0]
```

This is correct, and it is short. Let's run it on `abc-+`:

```text
char  action                                   stack
a     push ("a", 4)                            [a]
b     push ("b", 4)                            [a, b]
c     push ("c", 4)                            [a, b, c]
-     left b (4 > 1), right c (4 > 1): "b-c"   [a, (b-c, 1)]
+     left a: bare; right b-c: 1 == 1, + is
      left-assoc: wrap -> "a+(b-c)"            [(a+(b-c), 1)]
```

The problem is the copying. Every join builds a brand new string that contains both operands. On a chain like `abcd...----` (all letters, then all operators), the right operand grows by about 4 characters every step: `c-d`, then `b-(c-d)`, then `a-(b-(c-d))`, and so on. With `10^5` operators the joins copy about `4 + 8 + 12 + ... ≈ 2 · 10^10` characters. That is far too slow, in any language. A left chain `ab-c-d-...` has the same problem on the left side.

> **Note:** The string-stack idea is quadratic only because strings are copied. The decisions themselves (bracket or not) cost `O(1)` each. So the fix is not a cleverer rule; it is a different way to produce the text.

### Optimal

Split the work into two passes.

**Pass 1: build the tree and decide the brackets.** Use the same postfix stack, but push **indexes**, not strings. The node of a character is its index in `s`. When the operator at index `i` comes:

- `b = pop()` is the index of its right operand, `a = pop()` the index of its left operand;
- store `left[i] = a`, `right[i] = b`;
- decide `wrap[a]` with the left rule and `wrap[b]` with the right rule, using `s[a]`, `s[b]` and `s[i]`;
- push `i`.

Each operator does `O(1)` work. After the pass, the stack holds one index: the root.

**Pass 2: write the tree in infix order.** In-order means: left subtree, then the operator, then the right subtree, with `(` and `)` around a node whose `wrap` is set. The tree can be `10^5` levels deep, so we use an explicit stack of small tasks instead of recursion:

- a node index `x ≥ 0` means "visit node `x`";
- `-1` means "write `)`";
- `-2 - k` means "write the operator `s[k]`".

Visiting a node `x`:

- if `wrap[x]`, write `(` now and push `-1`, so `)` is written after the whole subtree;
- if `x` is a letter, write it;
- otherwise push `right[x]`, then `-2 - x`, then `left[x]`. A stack gives back the last thing pushed first, so the left subtree comes out first, then the operator, then the right subtree.

```python
out = []
todo = [root]
while todo:
    x = todo.pop()
    if x == -1:
        out.append(")")
    elif x < -1:
        out.append(s[-2 - x])
    else:
        if wrap[x]:
            out.append("(")
            todo.append(-1)
        if left[x] == -1:
            out.append(s[x])
        else:
            todo.append(right[x])
            todo.append(-2 - x)
            todo.append(left[x])
answer = "".join(out)
```

Each output character is appended once, and each node is visited once. Joining the list at the end is one linear copy.

Let's run both passes by hand on `abc-+` (indexes 0 to 4).

Pass 1:

```text
i  char  action                                         stack
0  a     push 0                                         [0]
1  b     push 1                                         [0, 1]
2  c     push 2                                         [0, 1, 2]
3  -     right=2, left=1; wrap[1]=no, wrap[2]=no        [0, 3]
4  +     right=3, left=0; wrap[0]=no, wrap[3]=YES       [4]
```

At `i = 4`, the right child is node 3, the `-`, level 1, equal to `+`, on the right of a left-associative operator: wrap it.

Pass 2 (the `todo` stack is written bottom to top):

```text
pop   meaning              write   todo after
4     visit +              -       [3, -6, 0]
0     visit a              a       [3, -6]
-6    operator s[4]        +       [3]
3     visit -, wrapped     (       [-1, 2, -5, 1]
1     visit b              b       [-1, 2, -5]
-5    operator s[3]        -       [-1, 2]
2     visit c              c       [-1]
-1    close                )       []
```

Written: `a+(b-c)`. It matches.

Let's also run pass 1 on the second sample's lines, where `^` flips the rule.

```text
line    i  char  left  right  child levels  wrap left  wrap right
ab^c^   2  ^     a     b      4, 4          no         no
        4  ^     a^b   c      3, 4          YES        no
abc^^   3  ^     b     c      4, 4          no         no
        4  ^     a     b^c    4, 3          no         no
```

In `ab^c^` the outer `^` has an equal-level child on the **left**: for a right-associative operator that needs brackets, so the answer is `(a^b)^c`. In `abc^^` the equal-level child is on the **right**, which is where the reader puts it anyway, so the answer is `a^b^c`.

A wrong turn worth seeing: "a child needs brackets only if it is weaker than its parent".

```python
wrap[a] = PREC.get(s[a], 4) < PREC[c]
wrap[b] = PREC.get(s[b], 4) < PREC[c]
```

It gets `ab+c*` right. But for `abc-+` it prints `a+b-c`, which the reader takes as `(a+b)-c`, a different tree. **Lesson: precedence alone does not decide brackets; when the levels are equal, the side and the associativity decide.**

A second wrong turn: forgetting that `^` is right-associative and using the left-associative rule for every operator. Then `abc^^`, which is `a^(b^c)`, gets brackets it does not need, `a^(b^c)`, and `ab^c^`, which is `(a^b)^c`, loses the brackets it does need and prints `a^b^c`, which the reader takes as `a^(b^c)`. **Lesson: every rule about "equal level" has a mirror image for right-associative operators.**

A third wrong turn is the string stack itself. It is correct, so it passes small tests, and then it runs out of time on a long chain. That is the "slow but right" idea the anti tests are made for.

### How slow is the string stack, really?

On a right chain of `10^5` minus signs, the string stack does `10^5` joins, and the `k`-th join copies about `4k` characters. The total is about `2 · 10^10` character copies. Even at a few billion copies per second in C++, that is several seconds; in Python it is much worse, because every join also allocates a new object. Our tests include such chains, and the string stack runs past the time limit on them while the two-pass method finishes in a blink.

Could we keep strings but avoid copying? Some languages have "ropes" (strings made of shared pieces), and in Python one could collect the pieces in lists and join only once at the end. But a list of pieces that is extended at every join has the same copying problem unless the pieces are linked, not copied. Once you link pieces, you have built the tree again. So the tree is not just one possible solution; it is what "joining without copying" turns into.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the **first** pop the right operand? Yes, as in every postfix stack.
- Do letters have level 4, so they are never wrapped? Yes.
- Left rule: `q < p` or (`q == p` and parent is `^`)? Yes.
- Right rule: `q < p` or (`q == p` and parent is not `^`)? Yes.
- Is the root never wrapped? Yes: nobody sets `wrap` for it, and it starts as `False`.
- Is the walk free of recursion? Yes: an explicit `todo` stack.
- In the walk, is the right child pushed **before** the operator and the left child? Yes, so the left child comes out first.
- Does a single letter work? Yes: the root is a leaf, so the walk writes it and stops.

[[code-tabs]]

In C++ the output string reserves `3n` characters, enough for every letter, operator and bracket. In Java the `todo` stack is a plain `int` array of size `3n + 3`: each visit pushes at most 4 entries and pops 1, and there are at most `n` visits with pushes. In C the arrays are static, because a 200000-element array of `int` on the 8 MB stack is fine but several of them plus the output buffer are safer outside it. JavaScript uses typed arrays for the tree and joins an array of characters at the end.

Notice how short each pass is. The real work was in the rule and in seeing that copying, not deciding, was the slow part. Once those two ideas were clear, the code almost wrote itself.

## Testing / Reflection

Let's watch the code on the first sample. At each operator, pass 1 decides whether its left and right operands need brackets; at the end of each line, the walk writes the answer.

[[visual:fewest-brackets-dry-run]]

### How do we test it?

A neat self-check: take your output, read it back with a shunting-yard converter (from the lesson), and turn it into postfix. You must get the input line back, character for character. If you get the same **value** but a different line, a bracket is missing. And to check "fewest", try removing each bracket pair from your answer one at a time; every removal must change the postfix you get back.

Small cases to run by hand:

- `abc++` must give `a+(b+c)`, not `a+b+c`.
- `ab*c/` must give `a*b/c`; `abc/*` must give `a*(b/c)`.
- `ab^c^` must give `(a^b)^c`; `abc^^` must give `a^b^c`.
- `ab-c^` must give `(a-b)^c`; `abc^-` must give `a-b^c`.
- A single letter must give itself.

For random testing, write the brute force (the string stack) and compare it with the fast version on thousands of small random lines. Small lines are enough: the rule is local, so any bug in it shows up already on lines of 3 to 9 characters. Then run the fast version alone on the long chains to check the time.

### What is the time complexity?

Pass 1 does `O(1)` work per character. Pass 2 visits each node once and writes each output character once. The time complexity is `O(L)` per line, `O(total length)` for the input. The string stack was `O(L^2)` on chains.

### What is the space complexity?

`O(L)`: the arrays `left`, `right`, `wrap`, the postfix stack (at most `L` entries), the `todo` stack (at most about `L` entries on a chain) and the output.

### Interesting observations

- The bracket decision is **local**: it looks at one parent and one child. That is why a single pass over the postfix line can make all the decisions.
- On a right chain of `-`, every operator except the top one is wrapped, and the output is `a-(b-(c-(...)))`. On a left chain of `-` there are no brackets at all. The same operators, the same letters, and the bracket count goes from 0 to almost `L / 2`.
- The rule never needs to know the letters. Swapping all letters for `x` gives the same brackets.
- If all five operators were associative in the algebra sense, a "value-preserving" version could drop more brackets; but `-`, `/` and `^` are not, and the problem asks for the tree, so we never do.
- The two passes are a pattern you will meet again: first build a structure with a stack (here the tree), then walk it with another stack. Splitting "understand" from "print" is what made each part linear.
- The number of brackets in the answer is a nice measure of how "unnatural" an expression is for infix. Postfix and prefix never need any, which is one reason old calculators and stack machines used them.

### Common mistakes

- Wrapping only weaker children: `a+(b-c)` becomes `a+b-c`.
- Treating `^` like the other operators: `(a^b)^c` loses its brackets.
- Wrapping the root, or wrapping letters.
- Popping the operands in the wrong order, which mirrors the whole expression.
- Building strings at every operator: correct but quadratic on chains.
- A recursive in-order walk: it overflows the stack on a `10^5`-deep chain.
- Pushing the operator and the children in the wrong order on the `todo` stack, which writes the right subtree first.
- Forgetting to push the closing `)` before the children, so it comes out right after the `(`.

### Edge cases our tests check

A single letter; `abc++`-style lines where algebra would drop a bracket; every pair of levels on both sides; pure `^` lines mixed with `-` and `*`; left chains and right chains of `2 · 10^5` characters (deep trees, and the anti tests for the string stack); lines that use only one level; and 10000 short lines at once. The longest outputs come from the right chains of `-`, close to `4 · 10^5` characters, still well under the output limit.

### Interview follow-ups

- "Add unary minus." It is a prefix operator with its own level (below `^`, above `* /` as in the lesson). Its only operand is on its right, and that operand needs brackets when it is weaker than the unary minus, as in `-(a+b)`.
- "Print with the most readable brackets." That is a style question, not a rule: say what you would add (for example around every `^` inside `*`) and keep the tree.
- "Go the other way: infix to postfix." That is the shunting-yard method; this problem is its inverse, and the same precedence and associativity table drives both.
- "The operator table is given in the input." Replace the fixed levels and the `c == "^"` test by a lookup in the table: level and associativity per symbol. The two passes do not change at all.
- "Print the answer for many lines that share sub-expressions." Store each node's text once and refer to it, which is the idea behind expression DAGs in compilers.
- "Count the brackets only." Count the `wrap` flags; no output needed.

**Reflection links a new idea to an old one: the postfix stack builds the tree, exactly as when we evaluated postfix; the only new idea is a local rule that compares a child with its parent, and the lesson that the slow part of a string problem is usually the copying, not the thinking.**
