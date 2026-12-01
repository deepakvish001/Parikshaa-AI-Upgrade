## Problem

**Run `m` lines of the form `name=expression` in order (numbers, names, `+ - *`, brackets), and print the value each name gets. Write it as a function `runLine(line, table)` that uses stacks, not recursion.**

```text
Input                    Output
3                        1000
rice=40*25               915
dal=rice-(3*25+10)       2830
rice=rice+dal*2
```

`rice` is `40*25 = 1000`. `dal` is `1000 - (75 + 10) = 915`. The last line uses the old `rice`: `1000 + 915*2 = 2830`, and only then `rice` becomes `2830`.

## Understand The Problem

Let's not jump to code. This is a calculator, the kind the lesson builds, with one new part: **names**. Names bring three new questions: how to read them, where to keep their values, and when a new value takes effect. Let's settle all of them before any code.

> **Note:** In an interview, a "calculator with variables" question is really two questions: the expression evaluator (which you may already know) and the symbol table (a hash map from name to value). Say this split out loud. It shows you will not mix the two, and it lets you test each part on its own.

Let's break the statement into its **key parts**:

- The lines are run **in order**. A line can use only names given a value **earlier**.
- Each line is **one assignment**: a name, `=`, and an infix expression.
- An expression has **numbers** (up to `10^9`), **names** (1 to 10 letters), `+ - *` and **brackets**.
- `*` comes **before** `+` and `-`; one level goes **left to right**.
- There is **no unary minus**, so every operator has two operands.
- A name can be **assigned again**; the right side uses the **old** value.
- Values stay within `±10^18`, which needs **64-bit** integers.
- Brackets can nest **tens of thousands** of levels deep, so **no recursion**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long runLine(const string& line, unordered_map<string, long long>& table) {
    // split the line at '=' into the name and the expression
    // evaluate the expression with two stacks, reading names from the table
    // store the value under the name, and return it
}
```

We don't know every line yet. But we know the function needs the table from outside, because the table lives across lines.

### Questions about the input

- How many lines? **Up to `2 · 10^4`**, and at most `2 · 10^5` characters in all.
- Can an expression be a single number or a single name? **Yes**: `x=5` and `y=x` are both fine.
- Can a name be used before it has a value? **No**, the input promises this.
- Can a name be long? **Up to 10 letters.** Names can share their first letters, like `tea`, `toast` and `tiffin`.
- Can a number have a leading zero? **No**, but `0` itself can appear.

### Questions about the values

- How big can a value get? **Up to `10^18`** in size. For example `toast=tea*tea` with `tea = 10^9` is exactly `10^18`.
- Does that fit in `int`? **No.** It fits in a 64-bit integer, which holds up to about `9.2 · 10^18`.
- Can a value be negative? **Yes**, through `-`, for example `x=3-10`.

### Questions about the operators

- Which operators? **Only `+`, `-` and `*`.** No division, so no rounding rules and no division by zero.
- Is `-` ever a sign? **No.** `x=-5` cannot appear; a negative value has to be made like `x=0-5`.
- Is `2(3)` allowed, meaning `2*3`? **No.** An operator always stands between two operands.
- Can brackets surround a single value, like `((7))`? **Yes**, and they change nothing.

### Questions about names

- When does a new value take effect? **After** the whole right side is computed. So `rice=rice+dal*2` reads the old `rice`.
- Are names case sensitive? There are only lowercase letters, so the question does not arise.
- Do we print the name? **No**, only the value.
- Can the same name appear several times on the right? **Yes**, like `x=x*x-x`. Every copy reads the same old value, because nothing is stored until the line is done.

> **Note:** "Assign after evaluating" is not a detail; it is the rule that makes `x=x+1` mean "add one to x". If your code wrote the name into the table before reading the right side, `x=x+1` would read a missing or half-made value. Evaluate first, store second.

### Reading tokens

Before we evaluate anything, the line must be cut into **tokens**: numbers, names, operators and brackets. Because there are no spaces, the kind of character tells us where a token ends:

- a run of digits is one number;
- a run of letters is one name;
- every other character (`+ - * ( )`) is a token by itself.

Here is `dal=rice-(3*25+10)` after the `=`:

```text
position  0123456789...
text      rice-(3*25+10)
tokens    [rice] [-] [(] [3] [*] [25] [+] [10] [)]
```

The number `25` is two characters but one token; so is `10`. A program that pushed `2` and `5` separately would have one value too many on the stack, and every later operator would take the wrong operands. The same holds for names: `rice` is one token, not four.

We do not need a separate tokenizing pass. The evaluator reads a whole token at the moment it meets its first character, and moves its index past it.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
rice=40*25               ->  1000
```

**Why this example?** It is the simplest line: two numbers, one operator, a new name. It checks that we read **whole numbers**, `40` and `25`, not single digits.

```text
dal=rice-(3*25+10)       ->  1000 - 85 = 915
```

**Why this example?** It reads a **name** from the table, it has a **bracket**, and inside the bracket `*` must be done before `+`. The bracket also makes the `-` wait: the right operand of `-` is the whole bracket.

```text
rice=rice+dal*2          ->  1000 + 1830 = 2830
```

**Why this example?** The name on the left also appears on the right. It checks that we use the **old** value and store the new one only at the end. It also checks precedence once more: `dal*2` first, then `+`.

The second sample adds the two traps that are easy to miss: names that share their first letter, and values near `10^18`.

```text
tea=1000000000           ->  1000000000
toast=tea*tea            ->  1000000000000000000
tiffin=toast-tea*(tea-1) ->  10^18 - 10^9 * (10^9 - 1) = 1000000000
tea=toast-tiffin         ->  999999999000000000
```

If `tea`, `toast` and `tiffin` were stored under their first letter `t`, they would overwrite each other. And `tea*tea` is far beyond `int`.

Some observations:

- The table and the evaluator are independent. The evaluator only needs a way to turn a name into a number.
- A name behaves exactly like a number once it has been read: it is one **operand**.
- Reading a token is the same loop for numbers and names: keep reading while the next character is of the same kind (a digit, or a letter).
- The expression rules are the lesson's calculator without unary minus and without `/`, `%` and `^`.

### Brute force

Two simple ideas come to mind, and both are worth knowing because they fail in instructive ways.

**Idea 1: recursive descent.** Write one function per level: `expr` reads terms joined by `+` and `-`; `term` reads factors joined by `*`; `factor` reads a number, a name, or `( expr )`.

```python
def factor():
    t = next_token()
    if t == "(":
        v = expr()
        skip(")")
        return v
    return int(t) if t[0].isdigit() else table[t]

def term():
    v = factor()
    while peek() == "*":
        skip("*")
        v = v * factor()
    return v

def expr():
    v = term()
    while peek() in "+-":
        op = take()
        w = term()
        v = v + w if op == "+" else v - w
    return v
```

Here is what the recursion looks like on `(3*25+10)` alone. Each bracket level adds three frames before any number is read:

```text
expr
  term
    factor        sees '(' and calls expr
      expr
        term
          factor  reads 3
          factor  reads 25      (after '*')
        term      returns 75
        term
          factor  reads 10
        term      returns 10
      expr        returns 85
    factor        skips ')', returns 85
  term            returns 85
expr              returns 85
```

Now put this inside `5 · 10^4` more brackets, and the stack holds `1.5 · 10^5` frames at the deepest point.

It is correct and very readable. The `while` loops make each level go left to right. But every bracket level costs three nested calls (`factor`, `expr`, `term`). With `5 · 10^4` levels that is about `1.5 · 10^5` frames. Python's default limit is 1000; C++ with an 8 MB stack is at the edge; Java on most judges overflows. So it fails on the deep tests, not with a wrong answer but with a crash.

**Idea 2: innermost bracket first.** Find the first `)`, walk back to its `(`, evaluate the flat part between them (no brackets inside, so two simple passes: first all `*`, then `+` and `-`), and write the value back in place of the bracket. Repeat until no bracket is left, then evaluate the flat rest.

```python
while ")" in toks:
    close = toks.index(")")
    open_ = close
    while toks[open_] != "(":
        open_ -= 1
    toks = toks[:open_] + [flat_value(toks[open_ + 1:close])] + toks[close + 1:]
```

This is correct too, and it has no recursion. Its problem is speed. Every round searches from the start of the line for the next `)` and then rebuilds the token list. One round is `O(n)` for a line of `n` tokens. A line with `P` bracket pairs needs `P` rounds, so the whole line costs `O(P · n)`. A line of `1.5 · 10^5` characters with `2 · 10^4` nested pairs is about `3 · 10^9` steps. That is far past the time limit.

Let's watch the rescans on a small deep line, `x=1-(2-(3-(4-5)))`:

```text
round  tokens                         first ')'  bracket evaluated
1      1 - ( 2 - ( 3 - ( 4 - 5 ) ) )  index 12   (4-5) = -1
2      1 - ( 2 - ( 3 - -1 ) )         index 9    (3 - -1) = 4
3      1 - ( 2 - 4 )                  index 6    (2-4) = -2
4      1 - -2                         none       flat: 3
```

Each round scans from the start again, even though the next bracket to close is right next to the last one. With `P` nested pairs, the scans add up to about `P · n / 2`. A stack avoids this: when a `)` arrives, the matching `(` and everything waiting inside it are already on top.

> **Note:** Idea 2 is the way most people evaluate by hand: "do the innermost bracket first". A computer can do better because it does not need to **find** the innermost bracket again after every step: a stack remembers exactly where the work is waiting.

### Optimal

Use the two-stack evaluator from the lesson, one pass over the line:

- `nums`: a stack of values.
- `ops`: a stack of `(` and operators that are waiting for their right operand.

Read the expression from left to right:

- **A digit or a letter:** read the whole token. A number is pushed as its value; a name is pushed as `table[name]`.
- **`(`:** push it on `ops`. It is a wall that nothing pops past.
- **`)`:** reduce until the top of `ops` is `(`, then drop the `(`.
- **An operator `c`:** first reduce while the top of `ops` is an operator of the **same or higher** level than `c` (stop at `(`); then push `c`.
- **The end:** reduce until `ops` is empty. The one value on `nums` is the answer.

"Reduce" means: pop the operator, pop `b` (the right operand, pushed last), pop `a`, push `a op b`.

```python
def apply_top(nums, ops):
    op = ops.pop()
    b = nums.pop()
    a = nums.pop()
    if op == "+":
        val = a + b
    elif op == "-":
        val = a - b
    else:
        val = a * b
    nums.append(val)
```

Why "same **or** higher"? Because `+ - *` are left-associative. In `10-4-3`, when the second `-` arrives, the first `-` already has both operands, `10` and `4`, and it must go first. Popping on "same" makes that happen. If we popped only on "higher", the first `-` would wait, the second would go first, and we would get `10-(4-3) = 9`.

Why does the two-stack method compute the right tree? Think about one operator `o` waiting on `ops`. It leaves the stack (is reduced) at the first moment one of these happens: a `)` closes the bracket it sits in, an operator of the same or lower level arrives at its bracket depth, or the line ends. In each case its right operand is complete: everything after `o` up to that moment was either a single operand or a group of stronger operators that have already been reduced. And it never leaves too early: an operator of a higher level, like `*` after `+`, just pushes on top, because its left operand (the last value) must first be multiplied. That is exactly the reading rule "`*` before `+`, the same level left to right, brackets first".

The bracket wall matters in this argument. When `+` arrives inside `(3*25+10)`, the `-` below the `(` is of the same level, but it must not be reduced: its right operand is the whole bracket, which is not complete yet. The loop condition "stop at `(`" is what protects it.

Could we first convert the line to postfix with shunting-yard, and then evaluate the postfix? Yes, and it is a fine design when the same expression is evaluated many times (for example with different values in the table). Here each line is evaluated once, so building the postfix list is extra work and extra memory for no gain. The calculator does the two jobs in one pass: where shunting-yard would **output** an operator, the calculator **reduces** it.

Then `runLine` is three steps:

```python
def run_line(line, table):
    eq = line.index("=")
    name = line[:eq]
    value = evaluate(line[eq + 1:], table)
    table[name] = value
    return value
```

The table is a hash map: Python `dict`, C++ `unordered_map<string, long long>`, Java `HashMap<String, Long>`, JavaScript `Map`. In C there is no built-in map, so the reference packs a name of at most 10 letters into one 64-bit number (base 27, each letter `1` to `26`) and keeps an open-addressing table of `2^16` slots, more than three times the number of different names that can appear.

Why `2^16` slots for at most `2 · 10^4` lines? Each line adds at most one new name, so there are at most `2 · 10^4` names. With `65536` slots the table is less than a third full, and open addressing (if a slot is taken by another name, try the next one) finds a free or matching slot in a couple of steps on average. The key packs the name into base 27 so that different names always give different keys: `27^10` is about `2 · 10^14`, far inside 64 bits.

Let's run the evaluator by hand on the right side of `dal=rice-(3*25+10)`, with `rice = 1000` in the table. Stacks are written bottom to top.

```text
token  action                                   nums            ops
rice   push table[rice]                         [1000]          []
-      ops empty: push                          [1000]          [-]
(      push                                     [1000]          [-, (]
3      push                                     [1000, 3]       [-, (]
*      top is '(': push                         [1000, 3]       [-, (, *]
25     push                                     [1000, 3, 25]   [-, (, *]
+      top * is higher: reduce 3*25 = 75        [1000, 75]      [-, (]
       top is '(': push +                       [1000, 75]      [-, (, +]
10     push                                     [1000, 75, 10]  [-, (, +]
)      reduce 75+10 = 85, drop '('              [1000, 85]      [-]
end    reduce 1000-85 = 915                     [915]           []
```

The value is `915`, and only now `dal` is written into the table.

And on `rice=rice+dal*2`, with `rice = 1000` and `dal = 915`:

```text
token  action                                   nums              ops
rice   push 1000 (the old value)                [1000]            []
+      push                                     [1000]            [+]
dal    push 915                                 [1000, 915]       [+]
*      top + is lower: just push                [1000, 915]       [+, *]
2      push                                     [1000, 915, 2]    [+, *]
end    reduce 915*2 = 1830                      [1000, 1830]      [+]
       reduce 1000+1830 = 2830                  [2830]            []
```

Then `rice` becomes `2830`.

Let's also run the third line of the second sample, `tiffin=toast-tea*(tea-1)`, with `toast = 10^18` and `tea = 10^9`:

```text
token  action                                   nums                         ops
toast  push 10^18                               [10^18]                      []
-      push                                     [10^18]                      [-]
tea    push 10^9                                [10^18, 10^9]                [-]
*      top - is lower: push                     [10^18, 10^9]                [-, *]
(      push                                     [10^18, 10^9]                [-, *, (]
tea    push 10^9                                [10^18, 10^9, 10^9]          [-, *, (]
-      top is '(': push                         [10^18, 10^9, 10^9]          [-, *, (, -]
1      push                                     [10^18, 10^9, 10^9, 1]       [-, *, (, -]
)      reduce 10^9 - 1, drop '('                [10^18, 10^9, 10^9 - 1]      [-, *]
end    reduce 10^9 * (10^9 - 1)                 [10^18, 10^18 - 10^9]        [-]
       reduce 10^18 - (10^18 - 10^9)            [10^9]                       []
```

The middle value `10^18 - 10^9` is close to the limit, and the final answer is small again. Every step fits in 64 bits; several steps do not fit in 32.

A wrong turn worth seeing: "names are single letters, so an array of 26 values is enough".

```cpp
long long table[26];
...
nums.push_back(table[c - 'a']);   // only the first letter of the name
```

For sample 1 it even works, because `rice` and `dal` start with different letters. For `tea`, `toast` and `tiffin` it fails: all three share the cell for `t`. After `toast=tea*tea` that cell holds `toast`, so in `tiffin=toast-tea*(tea-1)` every `tea` is read as `10^18`. **Lesson: a symbol table is keyed by the whole name; read the whole token, and look up the whole token.**

A second wrong turn: `int` values. `toast=tea*tea` is `10^18`. In Java an `int` silently wraps around; in C++ signed overflow is undefined behaviour. Either way the answer is garbage, and later lines that use `toast` are garbage too. One overflow early in the notebook can poison every line after it.

To see how quickly `int` breaks, here are the first values of a small notebook that keeps squaring:

```text
line            true value               32-bit int value
a=50000         50000                    50000
b=a*a           2500000000               -1794967296
c=b-a           2499950000               -1795017296
```

Already the second line is wrong in `int`, and the third line inherits the mistake. With 64-bit values every line is exact up to `9.2 · 10^18`, and the input promises we never pass `10^18`.

A third wrong turn is the innermost-bracket idea from the brute force: it gives the right answers and fails only on time, on the deep tests. It is the most dangerous of the three, because every small test you try by hand passes. Only a line with tens of thousands of bracket pairs shows the problem, and in a contest you would see it only as a time-limit verdict. **Lesson: when an idea rescans the whole input after every small step, multiply the number of steps by the length of the input before you trust it.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we read the **whole** number and the **whole** name? Yes: one loop while the next character is a digit or a letter.
- Is a name looked up by the **whole** name? Yes.
- Does an operator reduce on **same or higher** level, and stop at `(`? Yes.
- Is the **right** operand popped first? Yes: `b = pop()`, then `a = pop()`.
- Is the value stored **after** the right side is done? Yes.
- Are all values 64-bit (`long long`, `long`, `BigInt`)? Yes.
- Is there any recursion? No.

[[code-tabs]]

The Java version keeps both stacks as plain arrays sized for the longest line, and resets their tops at the start of each line, so no objects are created per token. The C version reads numbers digit by digit with `x = x * 10 + (c - '0')`, which is safe because a number is at most `10^9`. JavaScript uses `BigInt` for every value, because `10^18` is far beyond `2^53`.

Each line has no spaces, so every language can read it as one token: Python splits the whole input on whitespace, C++ uses `cin >> line`, Java the `In` class, and C `scanf("%200004s", ...)` into a static buffer big enough for the longest possible line. The first token is `m`; then each line is read and handed to `runLine` with the same table.

Notice how short this part is. The real work was in separating the table from the evaluator, and in the "same or higher" rule.

## Testing / Reflection

Let's watch the code on the first sample. Each reduce shows the operator and the value it pushes; each line ends by storing its value under its name.

[[visual:mess-bill-dry-run]]

### How do we test it?

Run these by hand before submitting:

- `x=10-4-3` must give `3` (left to right on the same level).
- `x=2+3*4` must give `14`, and `x=(2+3)*4` must give `20`.
- `a=5`, then `a=a*a`, then `a=a-a*2`: `5`, `25`, `-25` (old values on the right side).
- `tea=7`, `toast=8`, `tiffin=tea+toast`: `7`, `8`, `15` (names sharing a first letter).
- `x=((((((9))))))` must give `9` (brackets around a single value).
- `y=x*(x-(x-(x-1)))` with `x = 9` must give `9 * (9 - (9 - 8)) = 72` (nested brackets with the same name).

For random testing, compare with the recursive-descent brute force on small lines; it is a completely different method, so agreement means a lot. Then run only the fast version on the deep lines.

Our test generator builds each line from a random expression tree whose every value is known, writes it with only the brackets it needs (plus, in some tests, extra pairs like `((x))`), and checks that every value on the way stays within `10^18`. Lines that reuse a name on both sides, and names chosen to share their first letter, are mixed in on purpose.

### What is the time complexity?

Every token is pushed once and popped once, on one of the two stacks. A table lookup or store is `O(1)` on average for a hash map (for a name of at most 10 letters). So one line of length `n` takes `O(n)`, and the time complexity of the whole notebook is `O(total length)`, at most `2 · 10^5` steps. The innermost-bracket method was `O(P · n)` per line.

### What is the space complexity?

`O(n)` for the two stacks of the longest line, plus `O(number of names)` for the table.

### Interesting observations

- The evaluator never knows that a value came from a name. That is why adding variables to a calculator is easy: the tokenizer and the table change, and the stacks do not.
- Reassignment is safe only because we store at the end. Many real languages have the same rule for `x = x + 1`.
- A notebook is a tiny program. The table is its memory, each line is one statement, and the output is a trace of the memory after each step.
- The deep tests are deep in brackets, not long in operators: a line like `5-(6-(7-(8-...)))` has one bracket pair per number.
- If the notebook had `10^6` lines that each used every earlier name, a hash map would still be the right tool: each lookup is `O(1)` on average, independent of how many names exist.
- The order of lines is the only "control flow" here. Add an `if` or a loop and the notebook becomes a real programming language; the expression part would not change at all.

### Common mistakes

- Keying the table by the first letter, or by a single character.
- Storing the name before evaluating the right side.
- `int` values: `10^9 * 10^9` overflows.
- Reducing only on "higher": `10-4-3` becomes `9`.
- Forgetting the bracket wall: popping `(` as if it were an operator.
- Recursion: correct, but it crashes on `5 · 10^4` nested brackets.
- Finding the innermost bracket again after every step: correct, but `O(P · n)`.
- Treating a digit inside a name as part of the name: names here have only letters, so a digit always starts a new token. (In real languages `x2` is one name; then the rule is "a letter starts a name, and letters or digits continue it".)

### Edge cases our tests check

A line that is just a number, a name copied to another name, lines that reassign a name from itself, names that all start with the same letter, values that reach `10^18` exactly, negative results, a line with about `2 · 10^4` nested brackets, lines with thousands of small bracket groups, lines with no brackets at all, and `2 · 10^4` short lines at once.

### Interview follow-ups

- "Report a name used before it has a value." Check the table before reading it and return an error with the name.
- "Add division." Decide the rounding (toward zero or floor) and check for zero before dividing.
- "Add unary minus." Use the lesson's `expectOperand` flag and a separate operator `u` that pops nothing when pushed.
- "Allow `x+=5`." Read the operator before `=`, evaluate the right side, then apply `x = x op value`.
- "Print the table at the end, sorted by name." Collect the keys, sort them, and print `name value` pairs; this is the "memory dump" of the tiny program.
- "Undo the last `k` lines." Keep a stack of (name, old value) pairs, one per line, and pop it `k` times; this is the undo stack from the earlier stack chapter.
- "Many queries ask for a name's value at line `k`." Keep, for each name, the list of (line, value) pairs and binary-search it.

**Reflection links a new idea to an old one: a calculator with variables is the same two-stack evaluator, plus a hash map that turns names into numbers. Keep the two parts separate, evaluate before you store, and let a stack, not a repeated search, remember where the unfinished work is waiting.**
