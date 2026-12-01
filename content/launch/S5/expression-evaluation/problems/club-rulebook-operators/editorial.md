## Problem

**Given a table of operator symbols, each with a level (1 to 9) and a direction (`L` or `R`), convert `t` infix lines with one-letter operands and brackets into postfix. Write it as a function `toPostfix(s, prec, right)`, without recursion.**

```text
Input          Output
3              abc@#
# 2 L          abc@@
@ 5 R          ab#cd@$
$ 2 L
3
a#b@c
a@b@c
(a#b)$c@d
```

`a#b@c` is `a#(b@c)`, so `@` comes out first: `abc@#`. `a@b@c` is `a@(b@c)` because level 5 groups right to left: `abc@@`. In `(a#b)$c@d` the bracket is done first, then `c@d` (level 5), then `$`: `ab#cd@$`.

## Understand The Problem

Let's not jump to code. This is the shunting-yard method from the lesson, but with a twist that tests whether you really understand it: the operators are not `+ - * / ^`. Their strengths and directions come from the input. If your code has `if (c == '*')` anywhere, it is already wrong. Everything must come from the table.

> **Note:** In an interview, a question like "now the operators are given in a table" checks whether your shunting-yard is driven by two properties, level and direction, or by memorised cases. Say early: "the algorithm only ever compares two levels and looks at one direction". That sentence is the whole solution.

Let's break the statement into its **key parts**:

- The **table** gives up to 18 symbols. For each: a **level** `1..9` (higher binds tighter) and a **direction** `L` or `R`.
- Operators of the same level always share a direction, so "equal level" never mixes directions.
- Each line is a valid **infix** expression: one-letter operands, symbols from the table, brackets.
- We print the **postfix** form: operands in the same order, each operator right after its two operands, no brackets.
- Lines can be long and **deeply nested**, so no recursion.

Before any logic, let's write the shape of the function we will fill in:

```cpp
string toPostfix(const string& s, const array<int, 128>& prec, const array<bool, 128>& right) {
    // out: the postfix built so far; ops: a stack of '(' and waiting operators
    // a letter goes straight to out
    // an operator first sends every waiting operator that must happen before it, then waits itself
    // at the end, send everything that still waits
}
```

We don't know every line yet. But we know there is no arithmetic at all: the answer is a rearrangement of the input characters, minus the brackets.

### Questions about the input

- How many symbols? **1 to 18**, chosen from `+-*/^%&|<>~?@#$=:;`.
- Can a level be unused, or used by several symbols? **Both.** Levels need not be consecutive.
- Can a line be a single letter? **Yes**, and its postfix is that letter.
- Are there unary operators? **No.** Every symbol is binary.
- How long are the lines? All together at most `2 · 10^5` characters, and one line can be nested about `5 · 10^4` brackets deep.

### Questions about the rules

- Does a bigger number mean "done earlier"? **Yes.** Level 9 binds tightest.
- What decides between two operators of the **same** level? Their shared direction: `L` means the left one first, `R` means the right one first.
- Do brackets beat levels? **Yes.** A bracket is always done as one operand.
- Is the output unique? **Yes.** The rules give each line exactly one tree, and a tree has exactly one postfix form.

### Questions about the table

- Is the table the same for all lines? **Yes**, one rulebook per test.
- Can a symbol of the table be missing from all lines? **Yes**, and that is fine.
- Are levels given in order? **No.** The table lines come in any order, so do not assume the first symbol is the weakest.

### Questions about the output

- Do brackets appear in the output? **Never.** Postfix does not need them.
- Do letters keep their order? **Yes.** Only operators move. A quick sanity check: remove the operators from your output and from the input (and the brackets from the input); you must get the same letters in the same order.
- How long is each output line? The number of letters plus the number of operators, so never longer than the input line.

> **Note:** "Same level, same direction" is a promise of the input, and the algorithm relies on it. If `#` were level 2 `L` and `$` level 2 `R`, the line `a#b$c` would have no clear meaning. Good problem statements rule such cases out, and good solutions do not invent rules for them.

### Reading a longer line by hand

Take the rulebook `+ 1 L`, `< 1 L`, `* 4 L`, `^ 7 R` and the line `a+b*c^d^e<f`. Group it the way a club member would, strongest level first:

```text
a+b*c^d^e<f
a+b*(c^(d^e))<f        level 7, right to left
a+(b*(c^(d^e)))<f      level 4
(a+(b*(c^(d^e))))<f    level 1, left to right: + before <
```

So the postfix is `abcde^^*+f<`. Notice that `+` and `<` are different symbols but the same level, so they behave like `+` and `-` in ordinary arithmetic: left to right.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first, with the table `# 2 L`, `@ 5 R`, `$ 2 L`.

```text
a#b@c      ->   a#(b@c)       ->   abc@#
```

**Why this example?** Two operators of **different** levels. The stronger `@` must take `b`, so it must reach the output before `#`, although it was written after it.

```text
a@b@c      ->   a@(b@c)       ->   abc@@
```

**Why this example?** Two operators of the **same** level with direction `R`. The right `@` goes first. With direction `L` the answer would be `ab@c@`.

```text
(a#b)$c@d  ->   (a#b)$(c@d)   ->   ab#cd@$
```

**Why this example?** It has a bracket and three operators. `#` and `$` share level 2, but the bracket keeps `#` inside; `@` is stronger than `$`, so `c@d` goes before `$`.

The second sample uses the table `~ 1 R`, `% 3 L`:

```text
a~b~c%d    ->   a~(b~(c%d))   ->   abcd%~~
a%b%c~d    ->   ((a%b)%c)~d   ->   ab%c%d~
```

Here the **weak** level is the right-to-left one. That is the opposite of the usual "only `^` is right-associative, and it is the strongest", so code that assumes the right-associative operator is always on top breaks. In ordinary arithmetic you never see a weak right-to-left operator, but in real languages you do: in C, Java and JavaScript the assignment `=` is one of the weakest operators and it groups right to left, so `x = y = 5` sets both. A rulebook just makes such cases common.

Some observations:

- Letters go to the output at once, in their order.
- An operator cannot go to the output when it is read: its right operand has not been read yet.
- An operator waiting on the stack is **complete** once something arrives that it would beat in a fight for the operand in between.
- So the whole question is: when a new operator `c` meets a waiting operator `o`, who gets the operand between them?

### Who gets the operand in between?

Look at `x o y c z`, with `o` waiting on the stack and `c` just read. The operand `y` belongs to one of them.

- If `o` has a **higher** level, `y` goes with `o`. So `o` is complete: send it to the output.
- If `o` has a **lower** level, `y` goes with `c`. So `o` keeps waiting; push `c` above it.
- If the levels are **equal** and the direction is `L`, `y` goes with the left one, `o`: send `o` out.
- If the levels are **equal** and the direction is `R`, `y` goes with the right one, `c`: `o` waits.

And a `(` on the stack is a wall: nothing inside a bracket can take an operand from outside it.

Here are the four cases side by side, for `x o y c z` with `o` waiting and `c` arriving:

```text
levels          direction   y goes with   what happens to o
o > c           any         o             moved to the output now
o < c           any         c             stays; c is pushed on top
o == c          L           o             moved to the output now
o == c          R           c             stays; c is pushed on top
```

Only two rows move anything, and they can be merged into one test: "`o` is stronger, or equal and the direction is `L`".

That is the whole algorithm. Note that it only compares two **levels** and reads one **direction**. The symbols themselves never matter.

Why is the postfix unique? Each operator's two operands are fixed by the rules: the four-case table above decides, for every pair of neighbouring operators, who gets the operand between them, and brackets decide the rest. So the line describes exactly one tree. A tree has exactly one postfix walk (left subtree, right subtree, node). Any correct program must therefore print the same string, which is why the checker can compare outputs exactly.

### Brute force

The most natural slow method is the one we use with a pencil: "find the operator that goes first, glue it to its two operands, repeat".

- Take the first innermost bracket (or the whole line if there is none).
- Inside it, scan all operators and find the one that must go first: the highest level; among equals, the leftmost if the direction is `L`, the rightmost if it is `R`.
- Replace that operator and its two operands with one piece: `left + right + operator`.
- Repeat until the bracket holds one piece; then remove the bracket and continue.

```python
while len(part) > 1:
    best = -1
    for j in range(1, len(part), 2):
        op = part[j]
        if best == -1 or prec[op] > prec[part[best]] or (prec[op] == prec[part[best]] and right[op]):
            best = j
    part[best - 1:best + 2] = [part[best - 1] + part[best + 1] + part[best]]
```

The tie rule is hidden in the comparison: for an `L` level the first one found stays the best (we only switch on a strictly higher level), and for an `R` level a later equal one replaces it, so the rightmost wins.

It is correct. Let's run it on `a~b~c%d` with `~ 1 R`, `% 3 L`:

```text
pieces                     strongest      glue
a ~ b ~ c % d              % (level 3)    c d %  ->  cd%
a ~ b ~ cd%                ~ ~ equal, R:  the right ~  ->  bcd%~
a ~ bcd%~                  ~              abcd%~~
```

The answer `abcd%~~` matches. But every round scans all remaining operators, and every glue copies strings. A line of `10^5` operators without brackets needs `10^5` rounds of up to `10^5` steps: about `5 · 10^9` in all. A deep line with brackets also rescans from the start for every `)`. Both are far too slow.

Another way to write the brute force is **precedence climbing**, a recursive method: `expr(min_level)` reads one operand, then keeps taking operators whose level is at least `min_level`; for each one it reads its right side with `expr(level + 1)` if the direction is `L`, or `expr(level)` if it is `R`.

```python
def expr(min_level):
    left = primary()
    while next_is_operator() and prec[peek()] >= min_level:
        op = take()
        rhs = expr(prec[op] if right[op] else prec[op] + 1)
        left = left + rhs + op
    return left
```

It is short, linear in time, and it shows the direction rule very clearly: for `R` the right side may contain the same level again, for `L` it may not. Its weakness is depth. A right chain like `a@b@c@...` makes one call per operator, and every bracket adds more, so a line with `5 · 10^4` levels overflows the stack. We use it only as a checker on small tests.

### How slow is "strongest first", really?

```text
line                                   rounds        steps per round   total
flat, 10^5 operators, no brackets      10^5          up to 10^5        about 5 * 10^9
deep, 5 * 10^4 nested brackets         5 * 10^4      up to 2 * 10^5    about 10^10
shunting-yard, any line                one pass      -                 about 2 * 10^5
```

The first two rows are our anti tests. Even in C++ they would take many seconds; in Python, far more. The third row is the method we build right next.

### Optimal

The shunting-yard method decides "who gets the operand in between" at the moment the second operator is read, so nothing is ever rescanned.

- `out`: the postfix being built.
- `ops`: a stack of `(` and operators that are waiting.

Read the line from left to right:

- **A letter:** append it to `out`.
- **`(`:** push it.
- **`)`:** move operators from `ops` to `out` until the top is `(`; then drop the `(`.
- **An operator `c` with level `p`:** while the top of `ops` is an operator (not `(`) and
  - its level is **higher** than `p`, or
  - its level **equals** `p` and `c`'s direction is `L`,

  move it to `out`. Then push `c`.
- **End of line:** move everything left on `ops` to `out`.

```python
def to_postfix(s, prec, right):
    out, ops = [], []
    for c in s:
        if "a" <= c <= "z":
            out.append(c)
        elif c == "(":
            ops.append(c)
        elif c == ")":
            while ops[-1] != "(":
                out.append(ops.pop())
            ops.pop()
        else:
            p = prec[c]
            while ops and ops[-1] != "(" and (prec[ops[-1]] > p or
                                              (prec[ops[-1]] == p and not right[c])):
                out.append(ops.pop())
            ops.append(c)
    while ops:
        out.append(ops.pop())
    return "".join(out)
```

Notice the condition uses `right[c]`, the direction of the **new** operator. Because equal levels share a direction, `right[c]` and `right[top]` are the same whenever the levels are equal, so either one works; reading `c`'s is the usual habit.

Let's run it by hand on `(a#b)$c@d` with `# 2 L`, `@ 5 R`, `$ 2 L`. The stack is written bottom to top.

```text
char  action                                           out        ops
(     push                                             -          [(]
a     to out                                           a          [(]
#     top is '(': push                                 a          [(, #]
b     to out                                           ab         [(, #]
)     move # to out, drop '('                          ab#        []
$     ops empty: push                                  ab#        [$]
c     to out                                           ab#c       [$]
@     top $ is level 2 < 5: push                       ab#c       [$, @]
d     to out                                           ab#cd      [$, @]
end   move @, then $                                   ab#cd@$    []
```

And on `a~b~c%d` with `~ 1 R`, `% 3 L`:

```text
char  action                                           out        ops
a     to out                                           a          []
~     push                                             a          [~]
b     to out                                           ab         [~]
~     top ~ equal level, direction R: do not pop; push ab         [~, ~]
c     to out                                           abc        [~, ~]
%     top ~ is weaker: push                            abc        [~, ~, %]
d     to out                                           abcd       [~, ~, %]
end   move %, ~, ~                                     abcd%~~    []
```

Both match.

And on the second line of the second sample, `a%b%c~d`, where the strong level is `L`:

```text
char  action                                           out        ops
a     to out                                           a          []
%     push                                             a          [%]
b     to out                                           ab         [%]
%     top % equal level, direction L: move it out      ab%        []
      push %                                           ab%        [%]
c     to out                                           ab%c       [%]
~     top % is stronger: move it out; push ~           ab%c%      [~]
d     to out                                           ab%c%d     [~]
end   move ~                                           ab%c%d~    []
```

The answer is `ab%c%d~`, which is `((a%b)%c)~d`.

Why is the method correct? Here is the invariant: at any moment, the operators on `ops` above the last `(` are in **strictly increasing** strength from bottom to top (counting an equal `R` operator above another as "stronger", since it will be done first). An operator is moved to the output exactly when the next operator to its right, at the same bracket depth, is not stronger than it in this sense, or when its bracket closes, or when the line ends. In each case, everything between it and the reader's position has already been completed and output, so its right operand is complete and its left operand was completed before it was pushed. That is exactly when postfix wants it: right after its two operands.

> **Note:** Every operator is pushed once and moved to the output once. Every letter is appended once. So the work is exactly proportional to the length of the line, no matter how the table looks or how deep the brackets go.

A wrong turn worth seeing: reading the direction from the table and then forgetting to use it.

```cpp
while (!ops.empty() && ops.back() != '(' && prec[ops.back()] >= prec[c]) { /* pop */ }
```

This is the lesson's rule for `+ - * /`, and it is right for every `L` level. For an `R` level it pops on equal, so `a@b@c` becomes `ab@c@`, which means `(a@b)@c`. **Lesson: "pop on equal" is a property of left-to-right operators, not of shunting-yard; when the direction comes from the input, the rule must too.**

A second wrong turn: forgetting the final loop that empties the stack. Then any operator still waiting at the end of the line is lost: `a#b@c` prints only `abc`. It is easy to miss on lines like `(a#b@c)`, where the closing bracket happens to empty the stack just before the end.

A third wrong turn is the strongest-first method itself: right answers, too slow on long flat lines and deep lines.

A fourth wrong turn, rarer but real: comparing the **symbols** instead of their levels, for example with `ops.back() >= c`. That compares character codes (`#` is 35, `@` is 64), which have nothing to do with the rulebook. It can even pass a test by luck, if the codes happen to be ordered like the levels. Always look up `prec[...]`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is every decision made from the **table**, with no symbol written in the code? Yes.
- Does an operator pop on a **higher** level always, and on an **equal** level only for direction `L`? Yes.
- Does every pop loop stop at `(`? Yes.
- Is the `(` dropped at `)`, and never written to the output? Yes.
- Is the stack emptied at the end of every line? Yes.
- Is there any recursion? No.
- Does a one-symbol rulebook work, in both directions? Yes: the same two tests cover it.
- Does a single-letter line print just that letter? Yes: it goes to `out`, and the stack stays empty.

[[code-tabs]]

The table is stored in two arrays indexed by the character code (size 128), so a lookup is one array access. In C and Java those arrays are global or passed in; in Python and JavaScript a dictionary or `Map` is just as simple. The output never contains brackets, so its length is at most the input length, and C can write it into a buffer of the same size.

In Java and C the table arrays are indexed by the character itself (`prec[c]`), which works because every symbol is a plain ASCII character below 128. In C++ the cast `(unsigned char)c` keeps the index non-negative even on systems where `char` is signed. JavaScript uses a `Map` from the one-character string to its level.

Reading the table is the only new input code. Each table line is three tokens: the symbol, the level and the direction letter. Read them as strings and take the first character of the symbol. Some symbols, like `<` and `>`, are special in shells and in some languages' string escapes, but in a plain token reader they are just characters. The expressions have no spaces, so each one is read as a single token.

Notice how short this part is. The real work was in the four-case answer to "who gets the operand in between". Once that table is clear in your head, the code is the lesson's converter with two lookups added, and it stays the same for every rulebook the club captain can invent.

## Testing / Reflection

Let's watch the code on the first sample. Each step shows an operator leaving the stack for the output; each line ends with its finished postfix.

[[visual:club-rulebook-dry-run]]

### How do we test it?

- With the standard table (`+ - 1 L`, `* / 2 L`, `^ 3 R`), your output must match the lesson's converter: `a+b*c` gives `abc*+`, `a^b^c` gives `abc^^`, `a-b-c` gives `ab-c-`.
- With a table where the **lowest** level is `R`, chains of that operator must come out with all the operators at the end: `a~b~c` gives `abc~~`.
- A table with a single symbol: `a=b=c` gives `ab=c=` for `L` and `abc==` for `R`.
- A line that ends with an operator still waiting: `a#b@c` must print all its operators.
- For random testing, compare with a recursive precedence-climbing brute force on short lines.

Our tests come from a generator that first draws a random rulebook (between 1 and 12 symbols, levels from 1 to 9, a random direction per level), then builds random expression trees and writes each one in infix with only the brackets that the rulebook needs, sometimes with extra ones. Special tests use the standard table, a single symbol, right-to-left chains, flat lines of `10^5` operators, and lines nested `5 · 10^4` deep.

### What is the time complexity?

Each character is handled once, and each operator is pushed once and popped once. The time complexity is `O(n)` per line, `O(total length)` overall. The strongest-first method was `O(n^2)` on a flat line.

### What is the space complexity?

`O(n)` for the stack and the output. The table is `O(1)`: 128 entries.

### Interesting observations

- Shunting-yard never needs to know what an operator **does**, only how strongly it binds and which way it leans. That is why one implementation works for every rulebook.
- Because equal levels share a direction, the rule can read the direction of either operator; if a rulebook allowed mixed directions at one level, the meaning itself would be unclear.
- The postfix keeps the letters in order and moves only operators, exactly as in every conversion between notations.
- Levels need not be consecutive. Only the comparison `>`, `==`, `<` between two levels matters, so the levels `2, 5, 9` behave exactly like `1, 2, 3`.
- The same table could describe the usual operators of any programming language. Real parsers for languages with dozens of operator levels (C has about 15) are often shunting-yard or precedence climbing driven by exactly such a table.
- An `R` level at the **bottom** of the table makes the whole line lean right: `a~b~c~d` is `a~(b~(c~d))`, and every `~` waits on the stack until the end.
- For a single `L` symbol `#`, the postfix of `a#b#c#d` is `ab#c#d#`: each `#` comes out as soon as the next one arrives. For an `R` symbol it is `abcd###`: all wait until the end. These two shapes are the extremes of how long operators wait on the stack.

### Common mistakes

- Pop on equal for every level, ignoring `R`.
- Forgetting to empty the stack at the end of the line.
- Writing `(` or `)` to the output.
- Popping past a `(`.
- Assuming the right-to-left level is always the strongest.
- Hard-coding the usual `+ - * / ^` levels instead of reading the table.
- Rescanning for the strongest operator after every step.
- Reading the level as a character and comparing characters: `'9' > '10'` would break if levels ever had two digits. Convert to a number.

### Edge cases our tests check

Single letters, tables with one symbol, tables where several symbols share a level, right-to-left levels at the bottom, the middle and the top, long chains of one operator in both directions, the standard `+ - * / ^` table, flat lines of `10^5` operators without brackets, lines nested about `5 · 10^4` deep, and 10000 short lines at once. The rulebooks are random for most tests, so a solution that hard-codes any table, even the standard one, fails many of them. The flat lines and the deep lines are also the anti tests for the strongest-first method: correct on every small test, but far over the time limit on these.

### Interview follow-ups

- "Evaluate the lines too, with given functions for each symbol." Use the calculator variant: reduce instead of output.
- "Print with the fewest brackets instead." Build the tree with the same rules and wrap a child when its level is lower than the parent's, or equal on the side the direction does not favour.
- "Allow unary operators in the table." Add a third column (prefix or binary); a prefix operator is pushed without popping and takes one operand when reduced.
- "Two symbols with the same level but different directions are allowed; then the newer operator's direction wins." Read `right[c]` from the incoming operator, as our code already does, and say in the statement that this is the rule.
- "Count, for each line, the largest number of operators waiting on the stack at once." Track the stack size after each push; it shows how much memory a simple machine would need.
- "Output the expression tree's height for each line." Keep a stack of heights next to the postfix output: a letter pushes 0, an operator pops two and pushes the larger plus 1. The next problem in this chapter builds on exactly that idea.
- "Support operands with many letters, like `rice` or `dal`." Read a whole run of letters as one operand and write it to the output with a separator, such as a space, so that the postfix can still be read back.
- "Detect an invalid rulebook." Check that each level has one direction, and report the first symbol that breaks it.

**Reflection links a new idea to an old one: shunting-yard was never about `+` and `*`. It is a rule for one question, "who gets the operand between two operators?", answered by comparing two levels and, on a tie, reading one direction. Give it any rulebook, and it still runs in one pass.**
