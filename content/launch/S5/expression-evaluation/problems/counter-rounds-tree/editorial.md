## Problem

**For each formula (one-letter operands, `+ - * / ^`, unary minus, brackets), print how many rounds parallel clerks need, where one round does every operation whose inputs are ready. Write it as a function `countRounds(s)` with stacks, not recursion.**

```text
Input           Output
3               2
a+b*c           2
-a^b            3
(a+b+c)^d^e
```

`a+b*c`: `b*c` in round 1, `+` in round 2. `-a^b` is `-(a^b)`: `^` in round 1, the minus in round 2. `(a+b+c)^d^e` is `(a+b+c)^(d^e)`: `a+b` and `d^e` in round 1, `+c` in round 2, the outer `^` in round 3.

## Understand The Problem

Let's not jump to code. The question sounds like scheduling, but it is really about the **shape** of the expression. Once we see the shape, the counting is short. The danger is in reading the shape correctly: precedence, a unary minus, and an operator that groups from the right.

> **Note:** In an interview, when a question says "all independent steps happen at the same time", translate it at once: the answer is the length of the longest chain of steps that must wait for each other. For an expression, that chain is the height of its tree.

Let's break the statement into its **key parts**:

- Each formula is one infix **expression**; formulas are independent.
- Every operation is **one job**, and a job can start only when all its inputs are known.
- All ready jobs run **together** in one round.
- A letter is known at round **0**.
- A `-` is **unary** where an operand should start; it is a job with **one** input.
- Levels from strong to weak: `^`, unary minus, `* /`, `+ -`. Only `^` groups **right to left**.
- Nesting can be **tens of thousands** deep: **no recursion**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int countRounds(const string& s) {
    // hts: for each finished operand, the round in which its value is ready
    // ops: '(' and operations that still wait
    // when an operation is done: its round = 1 + the latest round of its inputs
}
```

We don't know every line yet. But we know there are no values at all, only round numbers.

### Questions about the input

- Can a formula be a single letter? **Yes**, and the answer is `0`.
- Can a unary minus repeat? **Yes**: `--a` is two jobs, so 2 rounds.
- Can a unary minus follow a binary operator? **Yes**: `a*-b` is `a*(-b)`, 2 rounds.
- Are there numbers or spaces? **No.**
- How long? At most `2 · 10^5` characters in all, nested up to `5 · 10^4` deep.

### Questions about the rounds

- Do two independent jobs share a round? **Yes**, there are enough clerks for everything.
- Does the **value** matter, like division by zero? **No.** We never compute values.
- Does a bracket cost a round? **No.** Brackets only group; they are not jobs.

A reader tells the two kinds of minus apart with one flag, `expect`: true where an operand must start. Here is how it changes along `a*-(-b)^c`, one character at a time:

```text
char   expect before   meaning of the char
a      true            an operand starts: a letter
*      false           an operand just ended: binary *
-      true            an operand must start: unary minus
(      true            an operand must start: a bracket opens
-      true            still inside the start of an operand: unary minus
b      true            a letter; expect becomes false
)      false           the bracket closes; expect stays false
^      false           binary ^
c      true            a letter
```

So the line groups as `a*(-((-b)^c))`: the first unary minus applies to the whole operand `(-b)^c`, because `^` is stronger than it. The rounds: `-b` is 1, `^c` is 2, the outer minus 3, the `*` 4.

### Questions about the output

- What do we print? **One whole number per formula**, the number of rounds.
- Can it be 0? **Yes**, exactly when the formula is a single letter (possibly inside brackets, like `((a))`).
- How big can it be? At most the number of operations in the formula, which is under `2 · 10^5`.

> **Note:** "Rounds" is the **height** of the expression tree: a letter has height 0; an operation has height one more than its tallest input. The proof is one line: a job can run in round `h` exactly when all its inputs are ready by round `h - 1`, and the earliest such `h` is `1 + max(heights of inputs)`.

### The tree of an example

`(a+b+c)^d^e` groups as `(a+b+c)^(d^e)`. Its tree:

```text
            ^          round 3
          /   \
         +     ^       round 2 and round 1
        / \   / \
       +   c d   e     round 1
      / \
     a   b
```

The left side has height 2, the right side height 1, so the root is round 3. If `^` were grouped left to right, `((a+b+c)^d)^e`, the tree would be one level taller: 4 rounds. The direction of `^` changes the answer, which is why it matters here.

### A schedule by hand

Let's schedule a bigger bill, `a*b+c*d-e`, as the clerks would. It groups as `((a*b)+(c*d))-e`.

```text
round  jobs done together        values now known
0      -                         a, b, c, d, e
1      a*b, c*d                  a*b, c*d
2      (a*b)+(c*d)               the sum
3      sum - e                   the bill
```

Three rounds, although there are four operations: the two products share round 1. The `-e` must wait for the sum, even though `e` itself was ready at the start. A job waits for its **slowest** input; that is where the `max` in the rule comes from.

### Questions about the unary minus

- How do we know a `-` is unary? By what came **before** it. If the previous token was a letter or `)`, an operand has just ended, so the `-` is binary. Otherwise (start, `(`, any operator) an operand must start, so it is unary.
- Is `a--b` legal? **Yes**: `a - (-b)`, 2 rounds.
- Is `a-(-b)` the same as `a--b`? **Yes**, same tree, same rounds. Brackets that do not change the grouping change nothing.
- Where does the unary minus sit among the levels? Below `^`, above `* /`. So `-a^b` is `-(a^b)` and `-a*b` is `(-a)*b`, as in ordinary maths.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
a+b*c          ->  * then +                      ->  2
```

**Why this example?** Precedence decides the shape: `*` is under `+`. If we read left to right without precedence we would still get 2 here, but `a*b+c*d` shows the difference: the two `*` share round 1, the `+` is round 2.

```text
-a^b           ->  ^ then unary minus            ->  2
```

**Why this example?** The unary minus is weaker than `^`, so it waits for `a^b`. It also checks that a unary minus counts as a job.

```text
(a+b+c)^d^e    ->  3
```

**Why this example?** The left operand of the outer `^` is taller than the right one, and `^` groups from the right. Grouping it from the left gives 4. This is the trap for a copied "pop on equal" rule.

```text
a*-b           ->  unary minus, then *           ->  2
```

**Why this example?** A unary minus right after a binary operator. The `*` cannot finish until `-b` is ready, so the minus costs a round even though it sits in the middle of the line.

Some observations:

- We never need the expression itself, only a number per finished operand: the round when it is ready.
- Reducing an operation in the two-stack calculator means "its inputs are ready". So the calculator, with heights instead of values, computes the answer.
- The reduce rule: binary `h = max(a, b) + 1`; unary `h = a + 1`.

Let's also make sure the round count really is the height, with a small argument in both directions. **Not earlier:** every job on a path from a letter up to the root must wait for the job below it, so a path with `h` jobs needs at least `h` rounds. **Not later:** if every job runs as soon as its inputs are ready, a job of height `h` runs in round `h`, by induction from the letters up. So the answer is exactly the number of jobs on the longest path, the height.

A balanced example shows how much parallel work helps: `((a+b)*(c+d))-((e+f)*(g+h))` has 7 operations but needs only 3 rounds.

```text
round  jobs done together
1      a+b, c+d, e+f, g+h
2      (a+b)*(c+d), (e+f)*(g+h)
3      the final -
```

### Brute force

**Build the tree, then measure it.** A recursive-descent parser (one function per level: `add`, `mul`, `un`, `pw`, `atom`) can return the height of each part directly:

```python
def mul():
    h = un()
    while peek() in ("*", "/"):
        skip()
        h = max(h, un()) + 1
    return h
```

It is correct and clear, and the grammar shows the rules: `un` handles `-un` before `pw`, and `pw` reads `atom ('^' un)?`, which makes `-a^b = -(a^b)` and `a^-b = a^(-b)`, and makes `^` right-to-left through the call to `un`. But each bracket level costs about five frames, and a unary chain one frame per minus. At `5 · 10^4` levels it overflows.

Here is the recursion for `-(a*b)`, to see where the frames go:

```text
add
  mul
    un        sees '-': one more job, calls un
      un      sees '(': no minus, calls pw
        pw
          atom   sees '(' and calls add
            add
              mul      reads a, '*', b: height 1
            add        returns 1
          atom   skips ')', returns 1
        pw       no '^': returns 1
      un      returns 1
    un        returns 1 + 1 = 2
  mul         returns 2
add           returns 2
```

About a dozen frames for one bracket and one minus. Nest that `5 · 10^4` times and no default stack survives.

The recursive version feels natural because the grammar *is* the rule book: each level is one function, and a function calls the stronger level for its operands. That is a fine way to understand the rules and an excellent checker for small tests. It just cannot survive our deepest formulas, so the stacks take over the same rules.

**Innermost bracket first.** Walk to the first `)`, compute the rounds of that flat piece, replace the bracket by one ready operand with that many rounds, and walk from the start again. Correct and without recursion, but `O(P · n)` for `P` bracket pairs: on a line of `2 · 10^5` characters nested `4 · 10^4` deep, about `8 · 10^9` steps.

```text
round  pieces                       first ')'   bracket rounds
1      a - ( b + ( c - d ) )        index 9     (c-d) = 1
2      a - ( b + [1] )              index 6     (b+[1]) = 2
3      a - [2]                      none        flat: 3
```

### The slow ideas in numbers

```text
method                    deepest test line                         result
recursive descent         about 2.4 * 10^5 frames                   stack overflow
innermost bracket rescan  about 8 * 10^9 character steps            time limit
two stacks                about 2 * 10^5 pushes and pops            a few ms
```

### Optimal

Run the two-stack calculator, but push **heights** instead of values.

- `hts`: a stack of heights; `ops`: a stack of `(` and operations.
- `expect`: true where an operand must start (at the start, after `(`, after any operator).

Read the formula from left to right:

- **A letter:** push `0`; `expect = false`.
- **`(`:** push it.
- **`)`:** reduce until `(`, drop it; `expect = false`.
- **`-` while `expect` is true:** it is a unary minus. Push `u`, **pop nothing**.
- **Another operator `c`:** reduce while the top is not `(` and (the top is stronger, or equally strong and `c` is not `^`); push `c`; `expect = true`.
- **End:** reduce everything. The one height left is the answer.

Levels: `+ -` 1, `* /` 2, `u` 3, `^` 4. Reduce: `u` pops one height `a` and pushes `a + 1`; a binary operator pops `b`, then `a`, and pushes `max(a, b) + 1`.

```python
def count_rounds(s):
    hts, ops = [], []
    expect = True
    for c in s:
        if "a" <= c <= "z":
            hts.append(0)
            expect = False
        elif c == "(":
            ops.append(c)
        elif c == ")":
            while ops[-1] != "(":
                apply_top(hts, ops)
            ops.pop()
            expect = False
        elif c == "-" and expect:
            ops.append("u")
        else:
            p = PREC[c]
            while ops and ops[-1] != "(" and (PREC[ops[-1]] > p or (PREC[ops[-1]] == p and c != "^")):
                apply_top(hts, ops)
            ops.append(c)
            expect = True
    while ops:
        apply_top(hts, ops)
    return hts[-1]
```

Why does the calculator measure the tree? The calculator reduces an operation exactly when its operands are complete, and it reduces the operands before the operation that uses them. That is a bottom-up walk of the tree, the postorder. In a bottom-up walk, when we reach a node, the heights of its children are already on the stack, right where the values would be. So replacing "apply the operator to the values" by "take the larger height and add 1" computes the height of every node, and the last one left is the root's height. The same argument is why the calculator computes values: it is one walk, with different arithmetic.

And why is the tree the right one? Because the push and pop rules are exactly the reading rules: a stronger operator on top takes the operand first; an equal one takes it first only for left-to-right operators; `u` takes nothing on its left; brackets are walls. These are the same rules the lesson's calculator uses, with `^` as the only right-to-left operator.

Here is the push-and-pop rule for this problem as one table. The row is the operator waiting on top of `ops`, the column the operator that arrives; "pop" means the top is reduced first.

```text
top \ new     + -     * /     ^       unary -
+ -           pop     wait    wait    wait
* /           pop     pop     wait    wait
unary -       pop     pop     wait    wait
^             pop     pop     wait    wait
```

The unary minus column is all "wait" because a unary minus never pops when it is pushed. The `^` column is all "wait" because nothing is stronger than `^` and an equal `^` groups from the right. Everything else is "pop if the top is at least as strong".

How deep do the stacks get? On `a-(b-(c-(...)))` the `ops` stack holds a `-` and a `(` per level, so about `10^5` entries; on `----...-a` it holds one `u` per character. Plain arrays handle this easily, in every language.

Why does `u` fit into the same loop? When it is pushed, it pops nothing: nothing on its left belongs to it. When a binary operator arrives later, `u` (level 3) is stronger than `* / + -` and is reduced first, so `-a*b` is `(-a)*b`. Against `^` (level 4) it is weaker, so it waits, and `-a^b` is `-(a^b)`. Its level alone gives both rules.

Let's run it by hand on `(a+b+c)^d^e`. Stacks bottom to top.

```text
char  action                                   hts         ops
(     push                                     []          [(]
a     push 0                                   [0]         [(]
+     top '(': push                            [0]         [(, +]
b     push 0                                   [0, 0]      [(, +]
+     equal, left to right: reduce, max+1 = 1  [1]         [(]
      push +                                   [1]         [(, +]
c     push 0                                   [1, 0]      [(, +]
)     reduce +: max(1,0)+1 = 2; drop '('       [2]         []
^     push                                     [2]         [^]
d     push 0                                   [2, 0]      [^]
^     equal, but c is '^': do not pop; push    [2, 0]      [^, ^]
e     push 0                                   [2, 0, 0]   [^, ^]
end   reduce ^: max(0,0)+1 = 1                 [2, 1]      [^]
      reduce ^: max(2,1)+1 = 3                 [3]         []
```

The answer is 3. Notice the moment the second `^` arrives: the first `^` is not reduced, because its right operand, `d^e`, is still growing. Only at the end are the two `^` reduced, the right one first. Notice also that the closing bracket did all the work for `a+b+c` at once: by the time the `^` came, the whole bracket was a single height, 2.

And `-a^b`:

```text
char  action                                   hts      ops
-     expect is true: unary, push u            []       [u]
a     push 0                                   [0]      [u]
^     top u is weaker than ^: push             [0]      [u, ^]
b     push 0                                   [0, 0]   [u, ^]
end   reduce ^: 1; reduce u: 1+1 = 2           [2]      []
```

Could we build the tree first and measure it after, as in the fewest-brackets problem? Yes: push node indexes instead of heights, store each node's children, then compute heights in a second pass in postorder. It gives the same answer with more memory and more code. Since every node's height depends only on its children's heights, and the calculator meets the children before the parent, one pass with heights is enough. Keep the explicit tree for questions that need the whole shape, like "print each round's jobs".

Two more runs, for the unary cases. First `--x*y`:

```text
char  action                                   hts      ops
-     expect is true: unary, push u            []       [u]
-     expect still true: unary, push u         []       [u, u]
x     push 0                                   [0]      [u, u]
*     top u is stronger: reduce, 0+1 = 1       [1]      [u]
      top u is stronger: reduce, 1+1 = 2       [2]      []
      push *                                   [2]      [*]
y     push 0                                   [2, 0]   [*]
end   reduce *: max(2,0)+1 = 3                 [3]      []
```

Note that a unary minus does not set `expect` to false: after `-`, an operand still has to start, so the second `-` is unary too.

Then `a*-b`:

```text
char  action                                   hts      ops
a     push 0                                   [0]      []
*     push; expect = true                      [0]      [*]
-     expect is true: unary, push u            [0]      [*, u]
b     push 0                                   [0, 0]   [*, u]
end   reduce u: 1; reduce *: max(0,1)+1 = 2    [2]      []
```

A wrong turn worth seeing: reusing "pop on an equal level" for `^`. For values it would give the wrong number for `2^3^2`; for heights it gives the wrong height whenever the left operand of a `^` chain is taller than the rest, as in `(a+b+c)^d^e`, which becomes 4. **Lesson: associativity changes the tree, and anything computed from the tree, not only values.**

Here is how the wrong rule goes astray on `(a+b+c)^d^e`, from the moment the second `^` arrives:

```text
char  correct (do not pop equal ^)        wrong (pop equal ^)
^     hts [2, 0], ops [^, ^]              reduce first ^: max(2,0)+1 = 3; ops [^]
e     hts [2, 0, 0]                       hts [3, 0]
end   d^e = 1, then max(2,1)+1 = 3        max(3,0)+1 = 4
```

The wrong version builds `((a+b+c)^d)^e`, a different tree, one round taller.

A second wrong turn: "a unary minus is just a sign, no work". Then `-a^b` gives 1 and `--x*y` gives 1 instead of 3. The statement counts a unary minus as a job, and the reduce must add 1.

A third wrong turn: treating every `-` as binary. Then `-a` tries to pop two heights from a stack that holds one, and the program crashes. Even when it does not crash, it reads the wrong tree: in `a*-b`, a binary `-` right after `*` would mean the `*` has no right operand yet, and the stacks drift out of step for the rest of the line. The `expect` flag is the one bit of memory that tells the two kinds of minus apart, and it costs nothing.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `expect` true at the start, after `(` and after every operator, and false after a letter and after `)`? Yes.
- Does a unary `u` pop nothing when pushed, and one height when reduced? Yes.
- Is `^` the only operator that does **not** pop an equal one? Yes.
- Is the reduce `max(a, b) + 1` for binary and `a + 1` for unary? Yes.
- Does a single letter give 0? Yes: one height 0, no operations.
- Is there recursion? No.
- Does a unary minus keep `expect` true, so that `--a` reads both minus signs as unary? Yes.
- Is the answer the **last** height on the stack after the final reduces? Yes, exactly one height is left.

[[code-tabs]]

In C the unary reduce simply adds 1 to the top height in place. Heights are at most the number of operations, under `2 · 10^5`, so `int` is plenty.

Each formula has no spaces, so every language reads it as one token: Python splits the input on whitespace, C++ uses `cin >> s`, Java the `In` class, and C `scanf("%200004s", s)` into a static buffer. The answers are collected and printed at the end, one number per line.

In Java and C the two stacks are static arrays sized for the longest formula and reset for each line, so no memory is allocated per character. JavaScript uses arrays and a small object for the levels.

Notice how short this part is. The real work was seeing that rounds are the tree height and that the calculator already walks the tree.

## Testing / Reflection

Let's watch the code on the first sample. Each reduce shows the operation and the round it gets; each formula ends with one height left on the stack.

[[visual:counter-rounds-dry-run]]

### How do we test it?

- `a` gives 0; `a+b` gives 1; `a*b+c*d` gives 2.
- `-a*b` gives 2 and `-a^b` gives 2, but `-(a*b)` gives 2 and `(-a)^b` gives 2: check the trees, not only the numbers.
- `--x*y` gives 3; `a-(-b)` gives 2; `a*-b` gives 2.
- `(a+b+c)^d^e` gives 3; `((a+b+c)^d)^e` gives 4.
- A long left chain `a+b+c+...` with `n` letters gives `n - 1`; a balanced bracketed tree of 8 letters gives 3.
- `((a+b)*(c+d))-((e+f)*(g+h))` gives 3, although it has 7 operations.
- `a-(b-(c-d))` and `a-b-c-d` both give 3; `(a-b)-(c-d)` gives 2.

For random testing, compare with the recursive brute force on short formulas. It encodes the rules as a grammar, a completely different method, so agreement on thousands of random formulas is strong evidence.

Our tests come from a generator that builds random trees with known heights, puts unary minus nodes on top of some of them, and writes each tree in infix with only the brackets the rules need (sometimes with extra ones). Special tests use many `^` with tall left operands, long runs of unary minus, long chains of one level, formulas without brackets, and a right chain like `a-(b-(c-(...)))` nested tens of thousands of levels deep.

A last hand check that catches most bugs at once: `-(a+b)^c*d-e`. It groups as `((-((a+b)^c))*d)-e`: the bracket gives 1, `^c` gives 2, the unary minus 3, `*d` 4 and `-e` 5. If your code prints 5, the levels of `^`, unary minus, `*` and `-` are all in the right order; a mix-up between two neighbouring levels usually changes the number, so a wrong answer here points straight at the level table.

### What is the time complexity?

Each character causes one push, and each operation is reduced once. The time complexity is `O(n)` per formula and `O(total length)` overall.

### What is the space complexity?

`O(n)` for the two stacks.

### Interesting observations

- Rounds are the critical path of the computation. Compilers and spreadsheets use the same idea to decide what can run in parallel.
- Re-bracketing a long `+` chain into a balanced tree cuts the rounds from `n - 1` to about `log2 n`, without changing the value. Here we must not do that: the formula is given.
- The calculator works for any "value" that combines bottom-up: numbers, true/false, heights, strings.
- The answer for a formula of `n` letters is between about `log2 n` (a perfectly balanced tree) and `n - 1` plus the number of unary minus signs (a chain). The tests cover both ends.
- A bracket is never a job, but it can change the shape, and with it the rounds: `a-(b-(c-d))` and `a-b-c-d` both need 3 rounds, while `(a-b)-(c-d)` needs only 2.
- The rounds never depend on which letters are used, or on whether a letter repeats. `a*a` still needs one round: the clerk multiplies, and nobody reuses `a*a` from elsewhere.
- The heights pushed for letters are all 0, so the stack of heights starts flat; every reduce raises one entry. Watching that stack is a good way to debug: after a closing bracket, the entry on top must be the height of the whole bracket, never more than the number of operations inside it.
- A unary minus on top of a whole formula always adds exactly one round. Minus signs deep inside add a round only if they lie on the longest path.

### Common mistakes

- Popping an equal `^`.
- Not counting the unary minus.
- Treating every `-` as binary.
- Letting a unary minus pop when it is pushed.
- Giving the unary minus a level below `* /` or above `^`.
- Recursion or rescans on deep formulas.
- Setting `expect` to false after a unary minus, so `--a` reads the second `-` as binary and crashes.
- Counting brackets as jobs.
- Starting the heights of letters at 1 instead of 0, which adds one to every answer.
- Printing the height of the first formula's leftover stack entry instead of the last one when the stack is shared between lines; reset the stacks for every formula.

### Edge cases our tests check

Single letters, long runs of unary minus, unary minus after `^`, `*` and `(`, `^` chains with tall left operands, long left and right chains, formulas without brackets, many small bracket groups, a formula nested about `4 · 10^4` deep, and 10000 short formulas at once.

### Interview follow-ups

- "How many clerks are needed at most in one round?" Collect the heights of all operations and count how many share each height.
- "Print the operations of each round." Store each operation with its height, then group by height.
- "Each kind of job takes a different time: `+` one minute, `*` three, `^` ten." Replace `+ 1` by `+ cost(op)`; the answer is then the longest weighted path.
- "Only `k` clerks are available." Then it becomes a real scheduling problem; a good start is to always run the ready jobs with the tallest remaining chains first.
- "Report one longest chain of jobs." Store, next to each height, which child gave the maximum; follow those links down from the root.
- "The same sub-formula appears twice; it should be computed once." Then the tree becomes a graph with shared nodes (a DAG), and the rounds are the longest path in that graph.
- "Make the formula as fast as possible by re-bracketing `+` and `*` chains." Build each chain as a balanced tree; that is a classic parallel-sum idea.

Looking back over this chapter, the same two stacks have now evaluated numbers, checked switches, converted notations with any rulebook, and measured trees. What changed each time was only what we push and what a reduce does; the push and pop rules came from precedence and associativity alone.

**Reflection links a new idea to an old one: the two-stack calculator does not care what it combines. Feed it heights and the rule `max + 1`, and it measures the tree that precedence, associativity and unary minus build.**
