## Problem

**For each line of switch logic (`T`, `F`, `! & ^ | >` and brackets), print `T` or `F`. `!` binds tightest, then `&`, `^`, `|`, and `>` is the weakest and groups right to left. Write it as a function `evaluate(s)` with stacks, not recursion.**

```text
Input        Output
3            T
T|T&F        T
F>F>F        F
!(T&F)^T
```

`T|T&F` is `T|(T&F) = T|F = T`, because `&` comes before `|`. `F>F>F` is `F>(F>F) = F>T = T`, because `>` groups from the right. `!(T&F)^T` is `!F^T = T^T = F`.

## Understand The Problem

Let's not jump to code. This is the lesson's calculator again, but every part of it is slightly different: the values are only true and false, there are five operators instead of four, the prefix operator is `!` instead of unary minus, and one operator groups from the right. Each difference is a place where a copied calculator breaks, so let's list them carefully.

> **Note:** In an interview, a boolean expression question usually hides one of two traps: precedence between "and" and "or", or an operator that is not associative, like implication. Ask about both before you start. "Is `a>b>c` read as `a>(b>c)`?" is a question that shows you know the difference matters.

Let's break the statement into its **key parts**:

- Each line is one expression over **`T` and `F`**. Lines are independent.
- `!` is a **prefix** operator with **one** operand. It can repeat: `!!!T`.
- `&`, `^`, `|`, `>` are **binary**, with this order from strong to weak: `&`, `^`, `|`, `>`.
- `!` is stronger than all of them: `!T&F` is `(!T)&F`.
- `&`, `^`, `|` group **left to right**; `>` groups **right to left**.
- Brackets can nest **tens of thousands** of levels, so **no recursion**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
char evaluate(const string& s) {
    // vals: a stack of 0/1 values; ops: a stack of '(' , '!' and binary operators
    // walk s once, left to right, reducing when the rules say an operator is complete
    // at the end, reduce everything; the one value left is the answer
}
```

We don't know every line yet. But we know it reads one string, keeps two stacks, and returns one character.

### Questions about the input

- Can a line be just `T` or `F`? **Yes.**
- Are there spaces or other letters? **No.** Only `T F ! & ^ | > ( )`.
- Is every line well formed? **Yes**: brackets match, and every operator has its operands.
- Can `!` stand before a bracket? **Yes**: `!(T&F)` is `T`.
- Can a line start with an operator other than `!`? **No.** A binary operator always has a value on its left.
- Can `!` follow a binary operator, as in `T&!F`? **Yes**, that is the usual place for it.
- How long can a line be? All lines together have at most `2 · 10^5` characters, and one line can use all of them.

### Questions about the operators

- Is `&` stronger than `|`? **Yes**, as in C and Java. So `T|T&F` is `T|(T&F)`.
- Where does `^` sit? **Between** `&` and `|`: `T^T&F` is `T^(T&F) = T`, and `T|T^T` is `T|(T^T) = T`.
- Does the grouping of `&`, `^`, `|` change the value? **No**: each of them is associative, `(a&b)&c` always equals `a&(b&c)`. We still group them left to right, but a mistake there would not show.
- Does the grouping of `>` change the value? **Yes.** `(F>F)>F` is `T>F = F`, but `F>(F>F)` is `F>T = T`. This is where associativity really matters.

### Questions about the output

- What do we print? **One letter per line**, `T` or `F`, nothing else.
- Can the answer depend on anything outside the line? **No.** Lines are independent; there is no memory between them.

### The strength ladder

It helps to draw the five operators as a ladder, strongest at the top:

```text
level 4   !      prefix, one operand
level 3   &      left to right
level 2   ^      left to right
level 1   |      left to right
level 0   >      right to left
```

Reading a line, a letter between two operators always goes with the one higher on the ladder. Between two equal operators, it goes with the left one for `& ^ |`, and with the right one for `>`. Brackets lift everything inside them above the ladder.

Let's group one longer line by hand with this ladder, `T|!F&F>T^F`:

```text
T|!F&F>T^F
T|(!F)&F>T^F          ! first
T|((!F)&F)>T^F        then &
T|((!F)&F)>(T^F)      then ^
(T|((!F)&F))>(T^F)    then |, and > last
```

The values: `!F = T`, `T&F = F`, `T|F = T`, `T^F = T`, and `T>T = T`.

> **Note:** The truth table of `>` is the one to remember: `T>F` is `F`, everything else is `T`. In maths it is "if `a` then `b`": it can only be broken when `a` happens and `b` does not. So `a>b` has the same value as `!a|b`, and the code can compute it as `(1 - a) | b`.

### The truth tables

```text
a  b   a&b  a^b  a|b  a>b
F  F   F    F    F    T
F  T   F    T    T    T
T  F   F    T    T    F
T  T   T    F    T    T
```

With `T = 1` and `F = 0`, `&`, `^` and `|` are exactly the bit operators of every language, and `!a` is `1 - a`. So the values on the stack are small integers, and every reduce is one machine instruction or two.

### Why does `!` bind tighter than everything?

Because it is written right next to one value and means "flip this value". `!T&F` reads as "not-T, and F", which is `(!T)&F = F&F = F`. If you want to flip the whole `T&F`, you write the bracket: `!(T&F) = T`. The same convention holds in C, Java, Python's `not` (with its own spelling) and in maths. A program that applied `!` to "everything to its right" would read `!T&F` as `!(T&F)` and answer `T`, which is wrong here.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
T|T&F      ->   T|(T&F) = T|F = T
```

**Why this example?** It checks that `&` is stronger than `|`. If they had the same level and went left to right, we would get `(T|T)&F = F`.

```text
F>F>F      ->   F>(F>F) = F>T = T
```

**Why this example?** It checks that `>` groups from the right. Left to right would give `(F>F)>F = T>F = F`. It is the smallest line where the direction changes the answer.

```text
!(T&F)^T   ->   !F^T = T^T = F
```

**Why this example?** It has a `!` in front of a **bracket**. The `!` must wait until the whole bracket is done, and then it must be applied **before** the `^`.

Some observations:

- A value is just one bit, so the stacks are cheap.
- A `!` has nothing on its left that belongs to it. So when it arrives, it must **not** pop anything.
- A `!` is stronger than every binary operator, so as soon as a binary operator arrives after `!x`, the `!` is complete and must be reduced.
- For `>`, an equal operator on the stack must **wait**, because the right side of the old `>` is still growing.

### Brute force

Two simple ideas work but fail the limits.

**Recursive descent.** Write one function per level: `imp` reads `orx`, and if a `>` follows, calls `imp` again for the right side (that is how right-to-left grouping looks in recursion); `orx` reads `xor` terms joined by `|`; `xor` reads `and` terms joined by `^`; `and` reads unary terms joined by `&`; `un` reads `!un`, a letter, or `( imp )`.

```python
def imp():
    a = orx()
    if peek() == ">":
        skip(">")
        b = imp()
        return (1 - a) | b
    return a
```

It is correct and pleasant to read. But every bracket level costs five frames (`imp`, `orx`, `xor`, `and`, `un`, and then `imp` again inside the bracket), and every `!` one more. A line nested `4.7 · 10^4` deep needs about `2.4 · 10^5` frames. It crashes.

The recursive brute force is still worth reading, because its shape **is** the ladder. Each level of the ladder is one function, and each function calls the next stronger level for its operands. A left-to-right level is a `while` loop (`v = v op next()`); the right-to-left level `>` is a call to itself for the right side. The stack method encodes the same ladder in two numbers per operator: its level and its direction.

**Innermost bracket first.** Walk from the start to the first `)`, remembering the last `(` you passed. Between them there are no brackets, so evaluate that piece with a small flat evaluator, and write `T` or `F` back in place of the whole bracket. Walk from the start again, and again, until no bracket is left.

```python
while True:
    open_, close = -1, -1
    for i in range(len(s)):
        if s[i] == "(":
            open_ = i
        elif s[i] == ")":
            close = i
            break
    if close == -1:
        return flat(s)
    s = s[:open_] + flat(s[open_ + 1:close]) + s[close + 1:]
```

Here is the rescanning on a small deep line, `F|(T&(F>(T^F)))`:

```text
round  line                    first ')' at  bracket   value
1      F|(T&(F>(T^F)))         index 12      (T^F)     T
2      F|(T&(F>T))             index 9       (F>T)     T
3      F|(T&T)                 index 6       (T&T)     T
4      F|T                     none          flat      T
```

Every round walks from index 0 again, past the same `F|(T&(` prefix, only to find the next `)` right where the last one was. On a line with `4.7 · 10^4` nested pairs, the prefix that is walked again and again is about `1.5 · 10^5` characters long.

Each round walks up to the whole line and copies it, so with `P` bracket pairs the cost is about `P · n`. For a line of `2 · 10^5` characters with `4.7 · 10^4` nested pairs, that is around `10^10` steps.

> **Note:** Both slow ideas are correct. They fail only on our long and deep tests: one with a crash, one with a time limit. That is typical for expression problems, and it is why the stack method is worth learning even when recursion "feels" simpler.

### The slow ideas in numbers

For the deepest test line, about `2 · 10^5` characters with `4.7 · 10^4` nested pairs:

```text
method                      work                              result
recursive descent           about 2.4 * 10^5 frames deep      stack overflow
innermost bracket rescan    about 7 * 10^9 character steps    time limit
two stacks                  about 2 * 10^5 pushes and pops    a few ms
```

The first two numbers are why the statement says "use stacks". The third is why the stacks are enough.

### Optimal

Use two stacks and one pass, as in the lesson's calculator.

- `vals`: values, `1` for `T` and `0` for `F`.
- `ops`: `(`, `!` and binary operators that are still waiting.

Read the line from left to right:

- **`T` or `F`:** push `1` or `0` on `vals`.
- **`(`:** push it. It is a wall.
- **`!`:** push it. Pop nothing: it is a prefix operator.
- **`)`:** reduce until the top is `(`, then drop the `(`.
- **A binary operator `c`:** reduce while the top of `ops` is not `(` and
  - the top is **stronger** than `c`, or
  - the top is **equally strong** and `c` is **not** `>`.

  Then push `c`.
- **End:** reduce everything. The one value on `vals` is the answer.

"Reduce" pops one operator. For `!` it pops one value `a` and pushes `1 - a`. For a binary operator it pops `b` (the right operand), then `a`, and pushes `a & b`, `a ^ b`, `a | b`, or `(1 - a) | b` for `>`.

The levels: `!` is 4, `&` is 3, `^` is 2, `|` is 1, `>` is 0.

```python
def evaluate(s):
    vals, ops = [], []
    for c in s:
        if c == "T" or c == "F":
            vals.append(1 if c == "T" else 0)
        elif c == "(" or c == "!":
            ops.append(c)
        elif c == ")":
            while ops[-1] != "(":
                apply_top(vals, ops)
            ops.pop()
        else:
            while ops and ops[-1] != "(" and (PREC[ops[-1]] > PREC[c] or
                                              (PREC[ops[-1]] == PREC[c] and c != ">")):
                apply_top(vals, ops)
            ops.append(c)
    while ops:
        apply_top(vals, ops)
    return "T" if vals[-1] == 1 else "F"
```

Why is the rule "pop on equal, unless `c` is `>`" right? Think of the moment a binary operator `c` arrives and the top of `ops` is a binary operator `o` of the same level. The value on top of `vals` sits between them, and it belongs to exactly one of them. If the operators group left to right, it belongs to `o`, so `o` is complete now: pop it. If they group right to left (`>`), it belongs to `c`, so `o` must wait until `c` and everything to the right of `c` is done. Then, when a weaker operator, a `)` or the end of the line comes, the operators are reduced from the top down, so the rightmost `>` goes first. That is exactly `a>(b>(c>...))`.

For a stronger `o` on top, the value always belongs to `o`, whatever the direction, so we always pop. For a weaker `o`, the value belongs to `c`, so we never pop. The bracket wall stops all of this: an operator inside a bracket can never take a value from outside it.

Why does `!` work without a special case in the binary loop? A `!` on the stack has level 4, higher than every binary operator. So whenever a binary operator arrives, any `!` on top is reduced first, which is exactly "apply the not to the value right after it". And `!` itself never pops, because it is handled in the `(` branch, not in the binary branch.

Why does `!!T` work? The first `!` is pushed, the second `!` is pushed on top of it, `T` is pushed. At the end, the top `!` is reduced first (inner not), then the lower one. That is `!(!T)`, right to left, as it should be for a prefix operator.

Could we first rewrite every `a>b` as `!a|b` and then use a calculator without `>`? Not as a text replacement: `a` and `b` are whole sub-expressions, and finding where they end is the same parsing problem we are trying to solve. Inside the evaluator, though, the idea is perfect: when `>` is reduced, we already have the values `a` and `b`, so `(1 - a) | b` is all we need.

How big do the stacks get? On `T&(T&(T&(...)))` the `ops` stack holds two entries per level (`&` and `(`), so about `10^5` entries for the deepest line. On `!!!!...T` it holds one `!` per character. Both are plain arrays, so this costs a few hundred kilobytes at most.

Let's run it by hand on `F>F>F`. Stacks are written bottom to top.

```text
char  action                                         vals      ops
F     push 0                                         [0]       []
>     ops empty: push                                [0]       [>]
F     push 0                                         [0, 0]    [>]
>     top is '>', equal, but c is '>': do not pop    [0, 0]    [>, >]
F     push 0                                         [0, 0, 0] [>, >]
end   reduce top '>': a=0, b=0, push (1-0)|0 = 1     [0, 1]    [>]
      reduce '>': a=0, b=1, push (1-0)|1 = 1         [1]       []
```

The answer is `T`. The second `>` was reduced **first**, which is what "right to left" means.

And on `!(T&F)^T`:

```text
char  action                                         vals      ops
!     push, pop nothing                              []        [!]
(     push                                           []        [!, (]
T     push 1                                         [1]       [!, (]
&     top is '(': push                               [1]       [!, (, &]
F     push 0                                         [1, 0]    [!, (, &]
)     reduce '&': 1&0 = 0; drop '('                  [0]       [!]
^     top '!' is stronger: reduce, push 1-0 = 1      [1]       []
      push '^'                                       [1]       [^]
T     push 1                                         [1, 1]    [^]
end   reduce '^': 1^1 = 0                            [0]       []
```

The answer is `F`.

One more run, on the longer line from the strength ladder, `T|!F&F>T^F`, to see every rule at work at once:

```text
char  action                                         vals        ops
T     push 1                                         [1]         []
|     push                                           [1]         [|]
!     push, pop nothing                              [1]         [|, !]
F     push 0                                         [1, 0]      [|, !]
&     top '!' is stronger: reduce, 1-0 = 1           [1, 1]      [|]
      top '|' is weaker: stop; push '&'              [1, 1]      [|, &]
F     push 0                                         [1, 1, 0]   [|, &]
>     reduce '&': 1&0 = 0                            [1, 0]      [|]
      reduce '|': 1|0 = 1                            [1]         []
      push '>'                                       [1]         [>]
T     push 1                                         [1, 1]      [>]
^     top '>' is weaker: push '^'                    [1, 1]      [>, ^]
F     push 0                                         [1, 1, 0]   [>, ^]
end   reduce '^': 1^0 = 1                            [1, 1]      [>]
      reduce '>': (1-1)|1 = 1                        [1]         []
```

The answer is `T`, the same as the ladder gave. Notice how the `>` cleared everything to its left when it arrived (it is the weakest), and then waited at the bottom while the `^` on its right was finished.

A wrong turn worth seeing: copying the calculator's rule "pop on equal level" for every operator.

```cpp
while (!ops.empty() && ops.back() != '(' && precOf(ops.back()) >= precOf(c)) applyTop(vals, ops);
```

It gives the right answer for every line without `>` chains, because `&`, `^` and `|` are associative. It fails on `F>F>F`, which becomes `(F>F)>F = F`. **Lesson: before you reuse "pop on equal", check whether the operator is left-associative; for a right-associative one, an equal operator on the stack must wait.**

A second wrong turn: giving `&`, `^` and `|` one shared level, "because they are all bit operators". Then `T|T&F` is read left to right as `(T|T)&F = F`. Precedence between them is part of the rules, just like `*` before `+`.

A third wrong turn: treating `!` like a binary operator. In `T&!F`, a binary `!` would take two values, `T` and `F`, and leave the `&` with nothing: the stack runs out and the program crashes.

```text
char  action (wrong: '!' handled like a binary operator)   vals     ops
T     push 1                                                [1]      []
&     push                                                  [1]      [&]
!     top '&' is weaker than '!': no pop, push '!'          [1]      [&, !]
F     push 0                                                [1, 0]   [&, !]
end   reduce '!' as binary: pops 0 and 1, pushes ...        []       [&]
      reduce '&': needs two values, finds none: crash
```

The `!` does not pop anything when it arrives (it is the strongest operator), but at reduce time it eats both values. The cure: a prefix operator takes **one** value when it is reduced, and pops **nothing** when it is pushed.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `!` pushed without popping? Yes: it shares the branch with `(`.
- Does a reduce of `!` pop **one** value? Yes.
- Is the right operand popped first for binary operators? Yes: `b`, then `a`.
- Is `>` computed as `(1 - a) | b`? Yes.
- Does a binary operator pop on equal only when it is not `>`? Yes.
- Does every loop stop at `(`? Yes.
- Is there recursion anywhere? No.

[[code-tabs]]

In C the `!` reduce simply flips the top value in place, `vals[vtop - 1] = 1 - vals[vtop - 1]`, because it takes one value and gives one back. Java keeps both stacks as static arrays reset per line. JavaScript looks up the levels in a small object.

Every line is read as one token without spaces: Python splits the whole input on whitespace, C++ uses `cin >> s`, Java uses the `In` class, and C uses `scanf("%200004s", s)` into a static buffer that fits the longest line. The answers are collected and printed at the end, one letter per line.

Notice how short this part is. The real work was in the two rules: `!` pops nothing, and `>` waits for an equal `>`. Everything else is the calculator you already know from the lesson, with bits in place of numbers. If you can write the calculator from memory, you can write this one in a few minutes, as long as you stop to ask about those two rules first.

## Testing / Reflection

Let's watch the code on the first sample. Each reduce shows the operator, its operands and its result; each line ends with the one value left on the stack.

[[visual:fest-switch-dry-run]]

### How do we test it?

Small lines that each check one rule:

- `T|T&F` gives `T` (`&` before `|`).
- `T^T&F` gives `T` (`&` before `^`); `F^T|T` gives `T` (`^` before `|`).
- `F>F>F` gives `T`; `(F>F)>F` gives `F` (direction of `>`).
- `!T&F` gives `F` and `!(T&F)` gives `T` (`!` binds tightly).
- `!!!F` gives `T` (repeated `!`).
- `T>F|T` gives `T`, because `|` is stronger than `>`: `T>(F|T)`.
- `F|T>F` gives `F`, because `F|T` is done first and `T>F` is `F`.
- `T&(F|T)^!T` gives `T`: the bracket is `T`, `T&T` is `T`, `!T` is `F`, and `T^F` is `T`.

For random testing, compare with the recursive-descent brute force on short lines: it encodes the rules in a completely different way, so the two agreeing is strong evidence. A truth-table check helps too: for a line with only `!`, one binary operator and two letters, all four combinations can be checked against the table above.

An exhaustive test is also easy here, because there are only 9 kinds of characters. Generate every well-formed line up to length 7 (a few thousand of them), run both the stack version and the brute force, and compare. Any mistake in precedence, in associativity or in the handling of `!` shows up on some line of length 5 or less.

Our hidden tests are built from random expression trees whose value is known, written with only the brackets the rules need, sometimes with extra brackets. Some tests use mostly `>` (to catch a left-to-right `>`), some mix `&`, `^` and `|` without brackets (to catch a shared level), some have long runs of `!`, and the anti tests are single lines nested tens of thousands of levels deep (for the slow ideas).

### What is the time complexity?

Each character causes at most one push, and each pushed operator is reduced once. The time complexity is `O(n)` per line and `O(total length)` overall, at most `2 · 10^5` steps.

### What is the space complexity?

`O(n)`: the two stacks hold at most one entry per character.

### Interesting observations

- `&`, `^` and `|` are associative, so their grouping never changes the value; `>` is not, so its grouping does. That is why the tests for associativity all use `>`.
- `a>b` equals `!a|b`. So any line can be rewritten without `>`, but the brackets would have to be added carefully, because `>` is the weakest operator.
- The value stack holds bits. A whole line could even be evaluated with two arrays of bytes, which is why the C version is so short.
- The rule for `!` here is the same as the lesson's rule for unary minus: a prefix operator pops nothing when it arrives and is reduced as soon as something weaker comes.
- Every line has exactly one more letter than binary operators, whatever the `!` and the brackets; the `!` and the brackets never change the number of values, only which value is which.
- The answer is a single bit, but the work is still `O(n)`: one cannot know the value without reading every character, because the last letter can change it (think of `...>F`).
- The deep tests nest `&`, `^` or `|` on the right side (`T&(F&(T&(...)))`), because a right chain of `>` needs no brackets at all: `F>F>F>...` already groups from the right.
- The order in which operators are **reduced** is not the order in which they are **written**. In `T|T&F` the `&` is written second but reduced first. The stack is what makes this reordering cheap: it holds back the weaker operator until the stronger one is done.
- A line with only `!`, letters and one kind of binary operator never needs the precedence table at all; the tests that catch a wrong table always mix at least two binary operators.

### Common mistakes

- Popping on equal level for `>`.
- One shared level for `&`, `^` and `|`.
- Letting `!` pop when it is pushed.
- Popping two values for `!`.
- Computing `a>b` as `a|!b` or as `!a&b`; check the truth table: only `T>F` is `F`.
- Recursion on deep brackets; rescanning for the innermost bracket.
- Reading `T` and `F` as numbers with many digits, or skipping characters that are not digits: here every character is a token by itself.
- Printing `true`/`false` or `1`/`0` instead of `T`/`F`.

### Edge cases our tests check

Single letters, runs of many `!` in a row, `!` before brackets, long `>` chains in both directions, lines that mix `&`, `^` and `|` without brackets, lines with no brackets at all, lines with many small bracket groups, a line nested about `4.7 · 10^4` brackets deep, and 10000 short lines at once. On the small groups, every answer is also compared with the recursive brute force, which reads the rules in a different way.

### Interview follow-ups

- "Add variables `a` to `z` with given values." Push the value of the letter instead of `T` or `F`; nothing else changes.
- "Count the assignments of the variables that make the line true." With few variables, try all `2^k` assignments; with many, this is a famous hard problem.
- "Add `=` (equivalence)." It is `!(a^b)`, associative, and usually placed just above `>`.
- "Print the line in postfix." Use the same loop, but write a letter to the output instead of pushing it, and write an operator when it would be reduced. `!` comes out right after its operand.
- "Some switches are broken and can be either `T` or `F`." Keep, for each stack entry, the set of possible values (`{F}`, `{T}` or `{F, T}`) and combine the sets; the rules stay the same.
- "Evaluate the same line for many different switch settings." Convert it once to postfix (or to a tree) and evaluate that many times; each evaluation is a simple stack pass without any precedence decisions.
- "Return not only the value but also the first operator that decided it." For `&` that is the first `F` operand, for `|` the first `T`; carry a small record next to each value on the stack.
- "Allow spaces and the words `and`, `or`, `not`." Write a tokenizer that turns words into the same one-character operators; the evaluator stays as it is.
- "Short-circuit: do not evaluate the right side of `&` when the left is `F`." With a stack you still read every character, but you can skip work; with an expression tree you can skip whole subtrees.

**Reflection links a new idea to an old one: the boolean evaluator is the calculator with a new operator table. Precedence decides who goes first between different operators; associativity decides it between equal ones; and a prefix operator, whether `-` or `!`, pops nothing when it arrives.**
