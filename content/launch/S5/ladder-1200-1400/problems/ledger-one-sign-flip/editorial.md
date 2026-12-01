## Problem

**A line of numbers, `+`, `-` and brackets is given. Change at most one `+` into `-` or one `-` into `+`, and print the largest value the line can have.**

```text
Input            Output
1-(2-(3-4))      6
```

The line is worth `1 - (2 - (-1)) = -2`. Changing the last `-` gives `1 - (2 - 7) = 6`, and no other change is better.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a ladder problem with a hidden topic. Brackets and operators mean **expression evaluation**, which is a stack tool from S5. But this time evaluation is only a part of a bigger task: we must judge up to `100000` possible changes. The trick is to evaluate **once** and learn enough during that single pass to judge every change.

Let's break the statement into its **key parts**:

- The line uses only `+`, `-` and brackets. There is no `*`, so there is no precedence to worry about.
- A `-` in front of a bracket **subtracts the whole bracket**, so it flips the sign of everything inside.
- We may change **one** sign, or **none**.
- We want the **largest** value after the change.
- Up to `200000` characters, numbers up to `10^9`, brackets up to `100000` deep.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long bestAfterOneFlip(const string& s);  // largest value after changing at most one sign
```

### Questions about the input

- Can the line have no sign at all? **Yes**, like `7` or `((5))`. Then the answer is its value.
- Can a sign come first, as in `-5`? **No.** Every sign stands between two parts.
- Can numbers be 0? **Yes.** Changing the sign in front of a 0 changes nothing.
- How deep can brackets go? **Up to `100000`.** A recursive parser would make one call per bracket level, which is too deep for a safe stack. We walk the line with our own stack.

### Questions about the output

- Can the answer be negative? **Yes**, in principle. Print it as it is.
- Does it fit in 32 bits? **No.** `100000` numbers near `10^9` reach `10^14`.
- If no change helps, what then? We change nothing and print the original value.

### Questions about the speed

- How many changes can we try? One per sign, up to `100000`.
- How long does one evaluation take? One pass over `200000` characters.
- So "try each change and evaluate" is `2 · 10^10` steps: **too slow**. We need every change judged in O(1) after one pass.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1-(2-(3-4))   ->  6
```

**Why this example?** It is the first sample. The `4` sits under three minus signs: its own, and the ones in front of the two brackets around it. So in the whole line it counts as `-4`. Changing its own sign turns it into `+4`: a gain of 8. Any idea that looks only at the sign right in front of a number will get this wrong.

```text
10-(2-7)   ->  15
```

**Why this example?** It is the second sample. Both possible changes make the line smaller: `10+(2-7) = 5` and `10-(2+7) = 1`. So the answer is the line as it is, 15. A code that always changes something prints 5.

```text
5-(3-2)+4   ->  10
```

**Why this example?** The best change is the `-` in front of the **bracket**. The bracket is worth 1 and counts as `-1`; changing its sign makes it `+1`, a gain of 2. Changing a sign in front of a number cannot do better here. A code that only tries signs in front of numbers misses it and prints 8.

### Which tool, and why

The line is an expression with brackets, so the **stack** is the natural tool: the newest open bracket is the first to close. What makes this a ladder problem is that we use the stack not only to compute the value, but also to give every part of the line two facts: its value, and its sign in the whole line. With those two facts every possible change is one formula, `-2 · e · v`, and the "bigger task" becomes a single maximum over a list we fill during the same pass. This is the "count the contribution of each part" idea from S5, applied to an expression.

### Brute force

Try every change:

```text
best = value(s)
for each position k with a sign:
    flip the sign at k
    best = max(best, value(s))
    flip it back
print best
```

`value(s)` is the usual one-pass evaluation with a stack. This is correct, and it is our `brute.py`. But with `100000` signs and `200000` characters it does `2 · 10^10` character steps. Our C++ version of it ran for more than a minute on the anti test.

### Optimal

**Step 1: terms and their signs.** Look at the line as a tree of **terms**. A term is either a number or a whole bracket. Inside each bracket the terms are added or subtracted. Every term except the first one in its bracket has an **operator** in front of it.

Give each term a sign `e` in the **whole** line: multiply its own operator (`+1` or `-1`; the first term of a bracket has no operator and counts `+1`) by the signs of all the brackets around it. In `1-(2-(3-4))` there are two brackets: `A = (2-(3-4))` and, inside it, `B = (3-4)`.

```text
term   operator in front   brackets around   e in the whole line
1      none (first)        none              +1
A      -                   none              -1
2      none (first in A)   A (-1)            -1
B      -                   A (-1)            (-1) * (-1) = +1
3      none (first in B)   A, B              +1
4      -                   A, B              (+1) * (-1) = -1
```

So the whole line is `1 - 2 + 3 - 4 = -2`: every number counts once, with its sign `e`.

Be careful with the first term of a bracket. The `-` written just before `(2` is the operator of the bracket `A`, not of the number 2. The number 2 is the first term inside `A` and has no operator of its own. Mixing these two up is the most common mistake in this problem.

**Step 2: what one change does.** Suppose a term `T` has value `v` (for a bracket, the value of everything inside it) and sign `e` in the whole line, and it has an operator in front. Changing that operator flips the sign of the whole term, and nothing else changes. So its contribution goes from `e · v` to `-e · v`, and the total changes by exactly

```text
gain(T) = -e · v - e · v = -2 · e · v
```

In the sample there are three terms with an operator, so three possible changes:

```text
term   v    e    gain = -2 * e * v   check by hand
A      3    -1   6                   1+(2-(3-4)) = 4
B      -1   +1   2                   1-(2+(3-4)) = 0
4      4    -1   8                   1-(2-(3+4)) = 6
```

Each "check by hand" value is `-2` plus the gain, as the formula says. The best gain is 8, and the answer is `-2 + 8 = 6`.

**Step 3: get `v` and `e` in one pass.** Walk the line from left to right with a stack of open brackets. Each frame on the stack keeps:

- `value`: the sum of the terms inside this bracket so far;
- `eff`: the sign of this bracket in the whole line;
- `op`: the operator in front of this bracket;
- `had`: whether there was an operator in front of it at all.

The bottom frame is the whole line, with `eff = +1`. We also remember the operator just read (`op`) and whether one was read since the last term (`has_op`).

- **A number `v`**: its sign in the whole line is `eff of the top frame · op`. Add `op · v` to the top frame's value. If `has_op`, it is a candidate with gain `-2 · e · v`.
- **`+` or `-`**: set `op` and `has_op`.
- **`(`**: push a frame with `value = 0`, `eff = top.eff · op`, the current `op` and `has_op`. Reset `op = +1`, `has_op = false` for the first term inside.
- **`)`**: pop the frame. Its value `v` is now final. Add `frame.op · v` to the new top's value. If `frame.had`, it is a candidate with gain `-2 · frame.eff · v`.

At the end, the bottom frame's value is the total. The answer is `total + max(0, the best gain)`; the 0 is the choice to change nothing.

**Step 4: why a bracket's value is known in time.** The gain of a bracket needs its full value, and that value is only known when the bracket closes. That is exactly the moment we pop it, so we compute its gain then. A number's gain is known at once. So every candidate is judged during the same pass, and none needs a second look.

### Hand run of the first sample

`s = 1-(2-(3-4))`. Frames are written as `[value, eff, op, had]`.

```text
read 1:   bottom [1, +1]            no op in front: not a candidate
read -:   op = -1, has_op
read (:   push [0, -1, -1, yes]      eff = +1 * -1
read 2:   e = -1 * +1 = -1, top value 2     first in bracket: not a candidate
read -:   op = -1, has_op
read (:   push [0, +1, -1, yes]      eff = -1 * -1
read 3:   e = +1, top value 3        first in bracket: not a candidate
read -:   op = -1, has_op
read 4:   e = +1 * -1 = -1, top value -1    candidate: gain -2 * -1 * 4 = 8
read ):   pop [-1, +1, -1, yes]      parent value 2 - (-1) = 3   gain -2 * +1 * -1 = 2
read ):   pop [3, -1, -1, yes]       bottom value 1 - 3 = -2     gain -2 * -1 * 3 = 6
total -2, best gain 8 -> answer 6
```

### The line as a tree

It helps to draw the first sample as a tree. Each bracket is a node whose children are its terms, and each edge carries the operator in front of the child:

```text
            line
          +/    \-
          1      A
               +/  \-
               2    B
                  +/  \-
                  3    4
```

The sign `e` of a term is the product of the operators on the path from the top down to it. The `4` has the path `-`, `-`, `-`: three minus signs, so `e = -1`. The `3` has `-`, `-`, `+`: `e = +1`. Changing one operator flips one edge, and that flips the sign of everything below that edge, which is exactly the subtree of one term. That is the picture behind `-2 · e · v`: the subtree's contribution `e · v` is replaced by `-e · v`.

The stack in our code is the path from the top of this tree to the current position. Pushing a frame walks down one edge, popping walks back up. That is why each frame can carry `eff`, the product of the operators on the path so far.

### Hand run of the second sample

`s = 10-(2-7)`. Frames are `[value, eff, op, had]`.

```text
read 10:  bottom [10, +1]           first term: not a candidate
read -:   op = -1, has_op
read (:   push [0, -1, -1, yes]
read 2:   e = -1, top value 2       first in bracket: not a candidate
read -:   op = -1, has_op
read 7:   e = -1 * -1 = +1, top value -5   candidate: gain -2 * +1 * 7 = -14
read ):   pop [-5, -1, -1, yes]     bottom value 10 - (-5) = 15   gain -2 * -1 * -5 = -10
total 15, best gain max(0, -14, -10) = 0 -> answer 15
```

Both real changes have a negative gain, so the 0 for "change nothing" wins.

### Wrong turns

**Wrong turn 1: the local sign.** "A `-` in front of `v` turns into `+`, so the line gains `2v`." That is only true at the top level. Inside `10-(2-7)`, changing the `-` in front of 7 makes the bracket bigger by 14, and the bracket is subtracted, so the line **loses** 14. The sign of a term in the whole line is the product of all the minus signs above it. The second sample breaks the local rule: it would gain 14 and print 29.

**Wrong turn 2: always change one sign.** The statement says "at most one". When every change hurts, the answer is the line as it is. Starting the best gain at 0 handles this; starting it at minus infinity does not. The second sample catches it, and so does a line with no sign at all.

**Wrong turn 3: only numbers.** The sign in front of a bracket is a sign too, and changing it flips the whole bracket. In `5-(3-2)+4` that is the only good change. A code that computes gains only when it reads a number prints 8 instead of 10.

**Wrong turn 4: recursion.** The natural parser is recursive: `parseExpr` calls `parseTerm`, which calls `parseExpr` for a bracket. With brackets `100000` deep, that is `100000` nested calls. In C++ that may just fit, in Java it needs a big stack, and in Python it crashes. Our own stack in a loop has no limit except memory.

**Wrong turn 5: `int`.** A line of `100000` numbers near `10^9` is worth up to `10^14`. Keep all values in 64 bits.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the first term of a bracket count as having no operator? Yes: `(` resets `has_op`.
- Is a bracket's sign `parent.eff · op` taken **when it opens**? Yes.
- Is a bracket's gain computed **when it closes**, with its final value? Yes.
- Does the best gain start at 0? Yes, for "change nothing".
- Are numbers read with all their digits? Yes, a loop over the digits.
- 64-bit values? Yes.

A few notes on the languages:

- **C++**: a `vector<Frame>` as the stack, `long long` values, and `-2LL * eff * v` so the product is 64-bit.
- **Java**: parallel arrays with a `top` index are faster than a stack of objects. Read the line with `BufferedReader`, not `Scanner`.
- **Python**: lists as frames; `s[i].isdigit()` to read numbers. No recursion, so no recursion limit to raise.
- **C**: parallel arrays, `scanf("%s")` into a large buffer.
- **JavaScript**: values stay within about `2 · 10^14`, far below `2^53`, so plain numbers are exact.

[[code-tabs]]

The code is the plain stack evaluator for `+`, `-` and brackets, with two extra fields per frame and one `max` at each number and each closing bracket.

## Testing / Reflection

Let's watch the code on the first sample: each number with its sign in the whole line, and each closing bracket with its value, sign and gain.

[[visual:ledger-flip-dry-run]]

### What is the time complexity?

Every character is read once. Each `(` pushes one frame and each `)` pops one. Every number and every bracket does O(1) extra work for its gain. The **time complexity** is O(L) for a line of length `L`: about `200000` steps, against `2 · 10^10` for the brute force.

### What is the space complexity?

O(L) in the worst case, for the stack when brackets nest very deeply.

### Checking the gain formula by brute force

The formula `-2 · e · v` is the heart of the solution, so test it alone. For a random small line, compute the gains from the formula for every sign, and compare each one with "change that sign and evaluate again". If any pair differs, either a sign `e` or a bracket value `v` is wrong. It quickly finds the "first term has no operator" mix-up from Step 1, because the formula then gives a gain for a change that does not exist.

### Reading the code once more

The order inside the number branch matters. The sign `e` is computed from the operator **before** the number's value is added, and `has_op` is cleared **after** the candidate is checked. If `has_op` were cleared first, no number would ever be a candidate.

The `(` branch stores the **current** `has_op` in the frame and then resets it. That stored flag is what the `)` branch reads to decide whether the bracket can be changed. A bracket that opens the line, like `(1+2)-...`, has no operator in front and is never a candidate, which is right.

### Why the slow idea is really slow

The anti line is `d+d-d+d-...` with `100000` signs and single digits. The brute force evaluates `100001` lines of `200000` characters each: `2 · 10^10` character steps, every one with a branch and often a multiplication. Our C++ brute force needed about 78 seconds on it. The one-pass method reads the same line once.

### A second way to get the signs

There is another way to see `e`, without frames. Walk the line and keep a stack of the signs of open brackets only; the current sign is the product of that stack times the operator just read. That is the same information, kept a little differently. Some people prefer to first compute, for every number, how many minus signs are "above" it, and take `e = (-1)^count`. Any of these is fine; what matters is that the sign comes from **all** the brackets around a term, not from its own operator alone.

For a bracket's gain you also need its value, and that is where a stack of partial sums is the simplest tool. A bracket's value is the sum of its terms with their **local** signs (inside the bracket), and it is final at its `)`. So the frame needs both: the local partial sum and the global sign.

### Interesting observations

- If the line has no brackets, the problem is easy: the best change is the `-` in front of the largest number (gain `2v`), or nothing if there is no `-`. Brackets make the signs interesting.
- A change can never gain more than `2 · |v|` for the term it touches, and the best gain is always at least 0 because changing nothing is allowed.
- The gains of different terms are independent, because a change flips exactly one term. That is why one pass and one maximum are enough. If two changes were allowed, they could interact (two signs inside the same bracket), and the problem would need more thought.
- Changing a sign in front of a 0, or in front of a bracket worth 0, has gain 0. Such changes are harmless but useless.
- The number of candidates equals the number of signs in the line: each sign is the operator of exactly one term, a number or a bracket. So the list of gains has one entry per sign, no more and no less.

### Deep brackets in each language

The deep anti line opens tens of thousands of brackets before it closes any. It is worth knowing what each language does with such a line, even with our loop.

- **C++** and **C**: our frames live in a `vector` or in arrays on the heap, not on the call stack, so depth does not matter. A recursive parser with one frame per bracket would use the 8 MB call stack; at `100000` levels with a few local variables it is close to the edge, and on some judges it crashes.
- **Java**: our arrays are on the heap. A recursive parser would need a thread with a big stack, because the default Java stack holds only about `10^4` frames on many judges.
- **Python**: the default recursion limit is 1000. Raising it to `10^5` is not enough on its own; the interpreter itself can crash. The loop avoids the question.
- **JavaScript**: Node's default stack holds roughly `10^4` frames of a parser function. The loop again avoids it.

So the rule from the S5 lessons applies: when the depth can reach `10^5`, write the walk with your own stack. Here that costs nothing, because the evaluator is a stack walk anyway.

### Quick checks on any answer

- The answer is at least the value of the line (changing nothing).
- With no sign at all, the answer equals the value.
- For a line with only `+` signs and no brackets, the answer equals the value: every change loses.
- The answer minus the value must be even, because every gain is `2 · e · v`.

### How our anti tests are built

- **A flat line of `100000` signs** with single digits: the brute force evaluates `100000` lines of `200000` characters.
- **Only `+` signs, with brackets**: every change hurts, against "always change one".
- **Mostly `-` signs, nested**: signs of terms flip many times, against the local-sign rule.
- **Brackets nested very deeply**: against recursive parsers, and to check the stack handles depth.

### How to test your own code

The brute force here is easy and safe: flip each sign, evaluate, keep the maximum. Compare on thousands of random lines of length up to 40 with small numbers and lots of brackets. Then run the deep line and the flat line for speed and depth.

### Common mistakes

Most of these come from the signs, not from the stack.

- Using only the sign in front of a term, not its sign in the whole line.
- Forcing exactly one change.
- Never trying the sign in front of a bracket.
- Treating the first term inside a bracket as if the bracket's `-` were its own operator.
- A recursive parser on lines nested `100000` deep.
- `int` values.
- Trying each change and evaluating again: right, but too slow.

### Edge cases our tests check

A single number, one sign that helps, one sign that hurts, the biggest numbers, the line `0`, brackets with no sign, a best change in front of a bracket, zeros, a chain of minus brackets, signs between two brackets, a deeper chain with growing numbers, a minus inside a plus bracket, a sign inside the only bracket, brackets around single numbers, very deep nesting, and long flat lines.

### Where this shows up for real

Think of Lalaji's munim at the end of the season. The account does not match the cash box, and he suspects one wrong sign. Instead of rewriting the ledger `100000` times, he can mark next to every sign how much the total would move if that sign were wrong: `-2 · e · v`. Then he looks for the mark that equals the difference between the ledger and the cash. One pass, one list of marks, and the doubtful entry is found.

"Which single entry, if it were wrong, would change the total the most?" is a real question in accounting and in data cleaning: it points the auditor to the entry that matters most. The same "sign in the whole expression" idea is used by spreadsheet tools to explain how much each cell contributes to a final formula, and by compilers that simplify expressions with nested minus signs.

### Interview follow-ups

- "Print which sign to change, or `-1` for none." Store the position with each candidate gain.
- "Minimise the value instead." Take the smallest gain, and compare it with 0.
- "Allow `*` too." Now a change can affect a whole product, and the term structure has two levels. The idea of "value times sign in the whole line" still works for each product term, but the parse needs the two-stack precedence method from S5.
- "You may change up to `k` signs." Changes inside the same bracket interact, so a greedy pick of the `k` largest gains is wrong in general. A tree DP over the brackets solves it.
- "Many questions: what is the line worth if sign `j` is changed?" The gains already answer this: value + gain of that sign, in O(1) each after one pass.

**Reflection: when a task asks "what if one part changed?", first find what each part contributes to the whole. Here a stack pass gives every term its value and its sign in the whole line, and every possible change becomes one formula, `-2 · e · v`.**
