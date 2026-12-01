## Problem

**For each line of arithmetic with `+ - *`, brackets and unary minus, print its value modulo `10^9 + 7`. Write it as a function `evaluate(s)` that uses stacks, not recursion.**

```text
Input          Output
3              14
2+3*4          3
10-4-3         999999999
2*-(3+1)
```

`2+3*4` is `2 + 12 = 14`, because `*` comes first. `10-4-3` goes left to right: `6 - 3 = 3`. `2*-(3+1)` is `2 * (-4) = -8`, and `-8` modulo `10^9 + 7` is `999999999`.

## Understand The Problem

Let's not jump to code. Expression problems look easy, because we have all evaluated `2+3*4` since class 5. The bugs hide in the small rules, so we list them first.

> **Note:** In an interview, the first question for any expression problem is "which operators, which precedence, and is there a unary minus?" The answer changes the whole design, so ask it before you write a line.

Let's break the statement into its **key parts**:

- Each line is one **expression**. Lines are independent.
- There are three binary operators: `+`, `-`, `*`. **`*` binds tighter** than `+` and `-`.
- Operators of the same level are done **left to right**: `10-4-3` is `(10-4)-3`.
- A `-` can also be **unary**: it then belongs to the one number or bracket right after it.
- Brackets can be nested **very deep**, so recursion is not safe.
- The answer is printed **modulo `10^9 + 7`**, always as a number from `0` to `1000000006`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long evaluate(const string& s) {
    // nums: a stack of values; ops: a stack of '(' and operators
    // walk s once, left to right
    // at the end, finish every waiting operator; the one value left is the answer
}
```

We don't know every line yet. But we know it reads one string, keeps two stacks, and returns one number.

### Questions about the input

- Can a line be just one number? **Yes**, for example `0` or `7`.
- Can a number have a leading zero, like `007`? **No.**
- How long is a number? **At most 9 digits**, so it is below `10^9 + 7`.
- How long can all lines be together? **200000 characters.**
- Are there spaces? **No.**

### Questions about the operators

- Is there division? **No.** So modulo arithmetic is enough; we never need an inverse.
- Is there a unary `+`? **No.**
- Can unary minus repeat, like `--7`? **Yes**, and `--7` is `7`.
- Can unary minus come after `*`? **Yes**: `2*-3` is `-6`.
- How deep can brackets go? **Tens of thousands of levels.** A recursive parser would make one frame per level, and a C++ stack of 8 MB or a default Java stack can overflow.

> **Note:** The value of a long line is astronomically large, and it can also be negative. That is why the answer is asked modulo `10^9 + 7`. Keep every value on the stack in `0..10^9 + 6`, take `% MOD` after each step, and make sure the result of a subtraction is never left negative.

### What does "modulo" mean for a negative value?

The true value of `2*-(3+1)` is `-8`. We print the number `r` in `0..1000000006` with `r ≡ -8`, that is, `r = -8 + 1000000007 = 999999999`. In general, add `10^9 + 7` until the value is not negative, then it is the answer. A few small cases to keep in mind:

```text
true value        printed
0                 0
-1                1000000006
1000000007        0
-8                999999999
```

Because `+`, `-` and `*` all respect remainders, we may take `% MOD` after **every** step instead of only at the end. The final remainder is the same, and the numbers on the stack stay small. That is the only reason the problem is solvable at all: the true value of a 200000-character line can have tens of thousands of digits.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
2+3*4        ->  2 + (3 * 4)       ->  14
```

**Why this example?** It is the reason for precedence. If we just went left to right we would get `(2+3)*4 = 20`. So when we see `+`, we cannot finish it at once: we must wait to see whether a `*` comes next.

```text
10-4-3       ->  (10 - 4) - 3      ->  3
```

**Why this example?** It shows the direction for operators of the same level. Right to left would give `10-(4-3) = 9`. So when the second `-` arrives, the first `-` must be finished first.

```text
2*-(3+1)     ->  2 * (-(3 + 1))    ->  -8  ->  999999999
```

**Why this example?** It has a unary minus right after `*`, in front of a bracket. The minus must apply to the whole bracket `(3+1)`, and then the `*` uses that negative value. It also shows the modulo of a negative answer.

We will use the first sample, all three lines, for the hand run: it has precedence, left-to-right order, a bracket and a unary minus.

Some observations:

- An operator cannot always be done when we read it. `+` in `2+3*4` must **wait** until we know what its right side is. Things that wait and are finished in reverse order are exactly what a stack holds.
- When an operator finally runs, it uses the **last values** we computed. Values also live on a stack.
- A bracket is a wall. Nothing inside it may touch an operator outside it until the `)` arrives.
- A `-` is unary or binary depending on **what came just before it**. One flag, "do we expect a number now?", tells them apart.

### Brute force

The most direct idea is to follow the grammar with recursion. An expression is terms joined by `+` and `-`. A term is factors joined by `*`. A factor is a number, a bracket, or `-` followed by a factor.

```python
def factor():
    if s[pos] == "-":
        skip it; return -factor()
    if s[pos] == "(":
        skip it; v = expr(); skip ")"; return v
    return read_number()
```

This is correct, and our brute solution is written this way. But every bracket level and every unary minus makes new frames: `factor` calls `expr`, which calls `term`, which calls `factor` again. A line like `-(1+(2*-(3-(4...))))` with 60000 levels needs about 180000 frames. That is far past a safe depth for C++ or Java, and Python stops at its recursion limit. So recursion is out.

A second idea that many people try: **find the innermost bracket, work it out, write the value back into the string, repeat**.

```python
while there is a ')':
    close = index of the first ')'
    open  = index of the last '(' before it
    value = flat_value(s[open+1 : close])     # no brackets inside
    s = s[:open] + str(value) + s[close+1:]   # rebuild the whole string
return flat_value(s)
```

It is correct too, and it needs no recursion. But each round scans the string to find the `)` and builds a new string. With `p` bracket pairs and a string of length `n`, that is `O(p · n)`. Our anti tests have about 40000 pairs in a string of 200000 characters, so this is about `8 · 10^9` character steps: far too slow.

Here is how the two slow ideas compare with the stack method on our biggest tests:

| method | extra cost | biggest test |
|---|---|---|
| recursive descent | one frame per level | crashes at 60000 levels |
| innermost bracket rewrite | `O(n)` per bracket pair | about `8 · 10^9` steps |
| two stacks | `O(1)` per character | about `4 · 10^5` steps |

The lesson from both: we want **one pass**, left to right, where each character is handled a constant number of times. The thing that "waits" must be kept somewhere cheap. That is a stack.

### Optimal

We keep **two stacks**:

- `nums`: values, each already reduced to `0..MOD-1`.
- `ops`: operators that are waiting for their right side, and `(` marks.

We also keep one flag, `expect_operand`. It is `true` at the start, after `(`, and after any operator. It is `false` right after a number or a `)`.

**Precedence table.** We give each operator a level:

| operator | level | meaning |
|---|---|---|
| `u` | 3 | unary minus |
| `*` | 2 | multiply |
| `+`, `-` | 1 | add, subtract |

**Reduce** means: pop one operator from `ops`. If it is `u`, pop one value `right` and push `-right mod MOD`. Otherwise pop `right`, then `left` (in that order!), and push `left op right mod MOD`.

Now walk the string once:

- **Digit:** read the whole number, push it on `nums`. Set `expect_operand = false`.
- **`(`:** push it on `ops`. (`expect_operand` stays `true`.)
- **`)`:** reduce until the top of `ops` is `(`. Pop the `(`. Set `expect_operand = false`, because a finished bracket is a value.
- **`-` while `expect_operand` is true:** it is a unary minus. Push `u` on `ops`. Pop nothing.
- **Any other operator `c`:** first reduce while the top of `ops` is an operator (not `(`) with level **greater than or equal to** the level of `c`. Then push `c`. Set `expect_operand = true`.
- **End of the string:** reduce until `ops` is empty. The one value on `nums` is the answer.

The flag is easiest to see as a table of what each character does in each state:

| character | when `expect_operand` is true | when it is false |
|---|---|---|
| digit | push the number, flag becomes false | cannot happen in a valid line |
| `(` | push `(`, flag stays true | cannot happen |
| `-` | unary: push `u`, flag stays true | binary: reduce, push `-`, flag becomes true |
| `+`, `*` | cannot happen | reduce, push, flag becomes true |
| `)` | cannot happen | reduce to `(`, pop it, flag stays false |

The "cannot happen" cells are exactly the syntax errors. Our validator rejects them, so the evaluator never meets them. In an interview, it is worth saying so out loud: "the input is guaranteed valid, so I do not check these cells, but here is where I would".

Why does unary minus pop nothing when it is pushed? Because it is a **prefix** operator: its operand has not even been read yet. Everything before it is still waiting for a right side that has not started. Later, when a binary operator or a `)` or the end comes, `u` has the top level 3, so it is the first to be reduced. That makes `-2+3` work: at the `+`, the `u` on top is reduced to give `-2`, and only then the `+` is pushed.

Why do we take `% MOD` even when a number is read? Here a number has at most 9 digits, so it is already below `10^9 + 7` and the `% MOD` changes nothing. It is there so that the code stays right if someone later allows longer numbers; it costs nothing.

Why "greater than or equal" and not "greater than"? "Greater" makes `*` happen before `+`. "Equal" makes `10-4-3` go left to right: when the second `-` arrives, the first `-` (same level) is reduced first, giving `6`.

Why must `)` stop at `(`? Because everything above the `(` belongs to the bracket. The operators below it are still waiting for the bracket to finish, and the whole bracket becomes **their** right side.

**Why the order of the checks in the loop matters.** The test for unary minus, "`-` while `expect_operand` is true", must come **before** the general operator branch. If the general branch ran first, a unary `-` would start reducing the operators below it, which is wrong: in `2*-3`, it would reduce the `*` with only one value on `nums`, and the program would crash on an empty stack. In the same way, the digit branch reads the whole number in an inner loop and then skips the usual `i += 1`, so that a number like `25` is pushed once as 25, not as 2 and 5. Small things like this are where expression code breaks, so read your loop once just for them.

Here is the core in Python:

```python
def reduce_top(nums, ops):
    op = ops.pop()
    right = nums.pop()
    if op == "u":
        val = (-right) % MOD
    else:
        left = nums.pop()
        if op == "+":
            val = (left + right) % MOD
        elif op == "-":
            val = (left - right) % MOD
        else:
            val = left * right % MOD
    nums.append(val)
```

Let's run it by hand on the first sample. The stacks are drawn bottom to top, left to right.

Line 1, `2+3*4`:

```text
read 2      nums [2]            ops []
read +      nothing to reduce   ops [+]
read 3      nums [2, 3]         ops [+]
read *      top + has level 1 < 2: no reduce, push *      ops [+, *]
read 4      nums [2, 3, 4]      ops [+, *]
end         reduce *: 3 * 4 = 12      nums [2, 12]   ops [+]
            reduce +: 2 + 12 = 14     nums [14]      ops []
answer 14
```

Line 2, `10-4-3`:

```text
read 10     nums [10]           ops []
read -      expect_operand is false, so binary; push -      ops [-]
read 4      nums [10, 4]        ops [-]
read -      top - has level 1 >= 1: reduce 10 - 4 = 6   nums [6]   then push -   ops [-]
read 3      nums [6, 3]         ops [-]
end         reduce -: 6 - 3 = 3       nums [3]       ops []
answer 3
```

Line 3, `2*-(3+1)`:

```text
read 2      nums [2]            ops []
read *      push *              ops [*]               expect_operand = true
read -      expect_operand is true: unary, push u      ops [*, u]
read (      push (              ops [*, u, (]
read 3      nums [2, 3]
read +      top is '(': stop, push +                   ops [*, u, (, +]
read 1      nums [2, 3, 1]
read )      reduce +: 3 + 1 = 4   nums [2, 4]   pop (   ops [*, u]
end         reduce u: -4 -> 1000000003                 nums [2, 1000000003]
            reduce *: 2 * 1000000003 mod MOD = 999999999   nums [999999999]
answer 999999999
```

Seven reduces and three answers, the same as the expected output.

Let's also run the first line of the second sample, `-(5-8)*-2+100`, because it has two unary minus signs in different places:

```text
read -      expect_operand is true: unary, push u      ops [u]
read (      push (                                     ops [u, (]
read 5      nums [5]
read -      expect_operand is false: binary; top is '(': push -    ops [u, (, -]
read 8      nums [5, 8]
read )      reduce -: 5 - 8 = -3 -> 1000000004   nums [1000000004]   pop (   ops [u]
read *      top u has level 3 >= 2: reduce u: -1000000004 -> 3    nums [3]   push *   ops [*]
read -      expect_operand is true: unary, push u      ops [*, u]
read 2      nums [3, 2]
read +      reduce u: 2 -> 1000000005     nums [3, 1000000005]
            reduce *: 3 * 1000000005 mod MOD = 1000000001    nums [1000000001]
            push +                                     ops [+]
read 100    nums [1000000001, 100]
end         reduce +: 1000000001 + 100 mod MOD = 94   nums [94]
answer 94
```

Read it as plain numbers: `-(5-8) = 3`, then `3 * -2 = -6`, then `-6 + 100 = 94`. Look at the moment `*` arrives: the first `u` is still on top, so it is reduced **before** `*` is pushed. That is the rule "unary is the tightest" doing its job. Also look at the `+`: it pushes out both the second `u` and the `*`, because both have a higher level, and only then waits for `100`.

> **Note:** The order of the two pops matters. The first pop is the **right** operand, the second is the **left**. For `10-4` the stack is `[10, 4]`, so `right = 4`, `left = 10`, and `left - right = 6`. Swap them and every subtraction changes sign.

**Does the unary level matter against `*`?** Mathematically, `-2*3` could be read as `(-2)*3` or `-(2*3)`. Both are `-6`, and this stays true modulo `10^9 + 7`, because `(-a) * b ≡ -(a * b)`. So level 3 for `u` is not about `*`. It is about `+` and `-`: `-2+3` must be `(-2)+3 = 1`, not `-(2+3) = -5`. Any level above 1 would work; 3 keeps the picture simple ("unary is the tightest").

**Why is it correct?** Think of the `ops` stack between two `(` marks. Every time we push a binary operator, we have just removed all operators of the same or higher level above it. So between two `(` marks, the binary levels strictly increase from bottom to top (with `u` entries on top of them, waiting for their operand). An operator stays on the stack exactly as long as its right side might still grow: a `+` waits while `*`s keep extending its right term, a `*` waits only until the next operator of level 2 or less arrives. When a reduce happens, its two values are exactly its finished left and right sides. This is the same order a careful person uses on paper.

**Why is it `O(n)`?** Each character is read once. Each operator is pushed once and reduced once. Each number is pushed once and popped at most once. So the total work is proportional to the length of the line, even with 60000 nested brackets: the stacks just get tall, and they live on the heap, not on the call stack.

#### A wrong turn: "turn unary minus into `0-`"

A popular shortcut is to rewrite each unary `-` as `0-` and then use a normal evaluator with only binary operators. It looks fine for `-5` (`0-5`) and for `-2+3` (`0-2+3 = 1`). Now try `2*-3`:

```text
2*-3   ->   2*0-3   ->   (2*0) - 3   ->   -3      (correct: -6)
5--3   ->   5-0-3   ->   (5-0) - 3   ->   2       (correct: 8)
```

The inserted `0-` has the low level of a binary minus, so the `*` grabs the `0` instead of `-3`. **Lesson: a unary minus is a different operator with its own, high level. Give it its own symbol (`u`) on the stack.**

#### A wrong turn: "pop only strictly higher levels"

With `>` instead of `>=`, the second `-` in `10-4-3` does not reduce the first one. Both wait, and at the end they are reduced from the top: first `4-3 = 1`, then `10-1 = 9`. **Lesson: same level means left to right, so the older operator must be finished when an equal one arrives.**

#### A wrong turn: negative remainders

In Python, `(3 - 5) % MOD` is `1000000005`. In C++, Java, C and JavaScript it is `-2`, because `%` keeps the sign of the left side. A negative value on the stack then spreads through later steps, and the printed answer can be negative. The fix is `((left - right) % MOD + MOD) % MOD`, and for unary minus `(MOD - right) % MOD`.

#### A wrong turn: `int` products

Two values below `10^9 + 7` multiply to almost `10^18`. That does not fit in a 32-bit `int`. Use `long long` in C++ and C and `long` in Java. In JavaScript, a `Number` is exact only up to `2^53 ≈ 9 · 10^15`, so the reference multiplies with `BigInt`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the unary test "`-` while `expect_operand` is true"? Yes. And `expect_operand` becomes `false` after a number **and after `)`**.
- Does a unary `u` pop nothing when pushed? Yes, it is a prefix operator.
- Is the reduce loop condition "top is not `(` and level of top `>=` level of the new operator"? Yes.
- Is `right` popped before `left`? Yes.
- Is every value kept in `0..MOD-1`, with no negative remainder left? Yes.
- Is there no recursion anywhere? Yes: two stacks and one loop. The Java and C versions even use plain arrays as stacks, with a `top` index, as in the lesson.

[[code-tabs]]

Notice how short this part is. The real work was in thinking: the precedence table, the flag, and the `>=`.

## Testing / Reflection

Let's watch the code on the first sample. Each frame is one reduce, or the end of one line, so you can see the operators leave the `ops` stack in the right order.

[[visual:munim-ledger-dry-run]]

### What is the time complexity?

Each character is read once, each operator is pushed and popped once, and each value is pushed and popped at most once. So the time complexity is `O(n)` for a line of length `n`, and `O(N)` for all lines together, with `N ≤ 200000`.

### What is the space complexity?

The two stacks hold at most one entry per character, so `O(n)` extra memory. For a deep line like `-(1+(2*-(3...)))`, `ops` grows to tens of thousands of entries, which is fine on the heap.

### Interesting observations

- The flag `expect_operand` is a tiny **state machine**: two states, "a number must come" and "an operator or `)` must come". The validator of this problem uses the same two states to check the input.
- Unary minus and `*` commute modulo a prime: `(-a)*b ≡ -(a*b)`. So only its level against `+` and `-` matters.
- The innermost-bracket method and the two-stack method do the same reductions in the same order. The stack just remembers where everything is, so nothing is scanned twice.
- This is the shunting-yard idea: operators wait on a stack until something of lower or equal level pushes them out.

### Common mistakes

- Treating every `-` as binary: `2*-3` crashes or pops from an empty stack.
- Rewriting unary `-` as `0-`: wrong after `*` and after another `-`.
- `>` instead of `>=`: `10-4-3` becomes `9`.
- Popping `left` before `right`: every subtraction flips sign.
- Forgetting `expect_operand = false` after `)`: in `(1)-2`, the `-` is then taken as unary.
- Leaving a negative remainder in C++, Java, C or JavaScript.
- Using `int` for the product of two values.
- A recursive parser on 60000 nested brackets: stack overflow.

### Edge cases our tests check

Single numbers (`0`, `7`, `999999999`), answers `0` and `1000000006`, `10-4-3` style chains, unary minus at the start, after `(`, after `*`, after `-` and in chains like `--7`, 9-digit products, brackets nested 60000 deep, 40000 bracket pairs side by side (these two make the innermost-bracket method too slow), and 10000 short lines at once.

### A deep line, seen from the stacks

Take the shape of our deepest test, `-(1+(2*-(3-(4))))`, and watch only the `ops` stack while reading:

```text
after -(        [u, (]
after 1+(       [u, (, +, (]
after 2*-(      [u, (, +, (, *, u, (]
after 3-(       [u, (, +, (, *, u, (, -, (]
after 4)        [u, (, +, (, *, u, (, -]        -> the bracket (4) is just the value 4
after )         [u, (, +, (, *, u]             -> reduce -: 3 - 4, then pop (
...
```

Each new level adds two or three entries, and nothing is reduced until the first `)` arrives. With 60000 levels the stack holds about 150000 entries at its peak. That is a few megabytes of heap memory, nothing to worry about. A recursive parser would need the same number of **call frames**, and each call frame is much bigger than one stack entry and sits in the small call stack. This is the "recursion → explicit stack" idea from the lesson: the waiting work is the same, only the place where we keep it changes.

### From the evaluator to postfix

If, instead of computing, we **print** each operator at the moment it is reduced, and print each number as soon as it is read, we get the postfix form of the line. For `2+3*4` the prints are `2 3 4 * +`, for `10-4-3` they are `10 4 - 3 -`. So the two-stack evaluator is really two steps glued together: "infix to postfix" (the `ops` stack) and "evaluate postfix" (the `nums` stack), which is the first evaluator of the lesson. Seeing this makes the order of pops less magic: a postfix evaluator pops the right operand first for the same reason.

### How the tests were built

Every test line is made by a small program that walks the same two states as `expect_operand`: when a number must come, it writes a number, a `(` or a unary `-`; when an operator must come, it writes `+`, `-`, `*` or a `)`. Different modes make long flat chains (to catch the `>` mistake), many unary signs after `*` and after `-` (to catch the `0-` rewrite), 9-digit numbers with many `*` (to catch `int` products and negative remainders), one bracket chain 60000 levels deep, and 40000 small bracket pairs side by side. The last two are where the innermost-bracket rewrite runs out of time, while the two-stack method stays at a few hundred thousand steps.

### Check yourself

Before you look at the code tabs again, work these out with the two stacks. Write the stacks after every character.

```text
7-2*3-1        ->  0
-(-(4))        ->  4
3*(2-5)*-1     ->  9
```

In the first, the `*` waits on top of the first `-`, and the second `-` pushes out both. In the second, two `u` entries wait under two `(`, and each `)` hands its value down. In the third, the `-1` at the end becomes `1000000006` on the stack, and the final product is `-9 · -1 = 9`.

### Interview follow-ups

- "Add division." Integer division needs care with negative values and a rule for rounding; modulo arithmetic would need a modular inverse. Ask which one they want.
- "Add `^` (power), which goes right to left." Give it level 4 and pop only **strictly** higher levels when pushing `^`: `2^3^2 = 2^9`.
- "Convert to postfix instead of evaluating." Do the same walk, but when you would reduce, print the operator instead. The numbers are printed as they are read.
- "Allow spaces between tokens." Skip a space before the `if` chain; nothing else changes, because the flag tracks tokens, not characters.
- "Many lines share the same variables, like `x*3-y`." Keep a map from name to value; a name is read like a number and pushed on `nums`.
- "Evaluate it without two stacks." You can keep a single stack of signed terms for `+ - *` only: push `+v` or `-v`, and for `*` multiply the top. Brackets then need a stack of such stacks, so the two-stack form is simpler to get right.
- "Report the first syntax error." Use the `expect_operand` state: a character that does not fit the state is the error.

**Reflection links a new idea to an old one: the bracket-matching stack from the lesson and the operator stack here are the same tool. A `(` waits for its `)`, and an operator waits for its right side; both are finished in reverse order, so both live on a stack.**
