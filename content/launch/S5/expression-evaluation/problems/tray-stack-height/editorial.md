## Problem

**For each line of letters and `+ - * /`, read it as postfix. If it is valid, print the largest number of values on the stack at one moment; otherwise print `INVALID`. Write it as a function `slotsNeeded(s)`.**

```text
Input     Output
3         2
ab+c*     3
abc+*     INVALID
a+b
```

`ab+c*` holds at most 2 values: `a b`, then `(a+b) c`. `abc+*` holds 3 values, `a b c`, before the `+` comes. In `a+b` the `+` finds only one value, so the line is broken.

## Understand The Problem

Let's not jump to code. This problem looks like "evaluate postfix", but there are no numbers to compute at all. The question is about the **shape** of the stack, and about catching broken lines. Let's be precise about both before we think about code.

> **Note:** In an interview, when a problem says "valid", always ask for the exact rule. Here it has two parts: "no operator runs short" and "exactly one value at the end". Many solutions check only one of them.

Let's break the statement into its **key parts**:

- Each line is a **postfix program**. Lines are independent.
- A **letter** pushes one value. The letters themselves do not matter, only that they are values.
- An **operator** pops two values and pushes one. So the height goes down by exactly 1.
- **Valid** means: every operator finds **at least 2** values, and at the end **exactly 1** value is left.
- For a valid line, the answer is the **largest height** of the stack during the run.
- For a broken line, the answer is the word **`INVALID`**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int slotsNeeded(const string& s) {
    // walk s once, left to right
    // know how many values are on the stack
    // return the largest height, or -1 for a broken line
}
```

We don't know every line yet. But we know it reads one string and returns one number, with `-1` as the special "broken" value.

### Questions about the input

- Can a line be a single letter? **Yes.** It is valid, and it needs **1** slot.
- Can a line start with an operator? **Yes**, and then it is broken right away.
- Are there spaces or digits? **No.** Only `a` to `z` and `+ - * /`.
- How long is a line? **Up to `10^5` characters**, and all lines together up to `2 · 10^5`.

### Questions about the rules

- Do we stop at the first problem? We **can**: once an operator runs short, the line is broken whatever comes later.
- If the line is broken, do we print a height anyway? **No**, only `INVALID`.
- Is the height counted before or after an operator works? The largest height is what we want. An operator never raises it, so the peaks always happen right after a letter is pushed.

### Questions about the output

- Is `INVALID` written in capital letters? **Yes**, exactly like that, one word per broken line.
- Can the answer be bigger than the line length? **No.** The height grows by at most 1 per character, so it is at most the number of letters.
- Can the answer for a valid line be 0? **No.** A valid line has at least one letter, so the peak is at least 1.

> **Note:** Two broken lines can look fine to a quick check. `+ab` has 2 letters and 1 operator, the right counts for a valid line, but the `+` comes first and finds nothing. `ab` never runs short, but leaves 2 values. A correct solution must catch both.

### Drawing the height as a mountain

A good picture for this problem is a mountain path. Walk the line from left to right. A letter is one step **up**, an operator is one step **down**. Write the height after each step:

```text
line      a  b  c  +  d  *  -
height    1  2  3  2  3  2  1
```

Draw it and it looks like a little range of hills. The answer is the **highest peak**. The two rules of a valid line become rules about the path:

- the path may never go down from a height below 2 (an operator needs two values), so it never drops to 0 once it has started;
- the path must **end at height 1**.

For `a+b` the path goes up to 1 and then tries to go down from 1, which is not allowed. For `ab` the path ends at height 2, not 1. Thinking of the line as a path makes both rules easy to see, and it hints that we only need the **height**, never the values.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
ab+c*     heights after each character: 1 2 1 2 1    ->  2
```

**Why this example?** A valid line where values never pile up: each operator comes as soon as it has two values. The peak is 2.

```text
abc+*     heights after each character: 1 2 3 2 1    ->  3
```

**Why this example?** The same letters and operators as before, in a different order, need one slot more. It shows the answer depends on the **order**, not only on the counts.

```text
a+b       heights: 1, then + finds only 1 value          ->  INVALID
```

**Why this example?** It has the right counts (2 letters, 1 operator) but breaks the "at least 2" rule. A check that only compares counts would call it valid.

Some observations:

- The values are never needed. Every step changes the height by `+1` (letter) or `-1` (operator).
- So the stack can be replaced by **one counter**, `height`.
- The rule "at least 2 values" is "`height ≥ 2` just before each operator".
- The rule "exactly 1 at the end" is "`height == 1` after the last character".
- The answer is the largest value `height` takes.

### Brute force

The most direct idea runs the calculator for real. Keep a list of slots. A letter appends to the list; an operator checks there are at least two entries, pops two, and appends a joined entry. After each step, compare the length of the list with the best so far. At the end, check that exactly one entry is left.

```python
slots = []
best = 0
for c in s:
    if c in "+-*/":
        if len(slots) < 2:
            return -1
        b = slots.pop()
        a = slots.pop()
        slots.append("(" + a + c + b + ")")
    else:
        slots.append(c)
    best = max(best, len(slots))
if len(slots) != 1:
    return -1
return best
```

This is correct. It even builds the fully bracketed expression as a bonus. But the joined strings grow: on a line like `ab+c+d+e+...` the last entry has almost the whole line in it, and each join copies it again. For a line of `10^5` characters that is about `10^5 · 10^5 / 2` character copies, billions of them. We do not need the strings at all.

### Optimal

Replace the list by a counter. Only its length ever mattered.

- **Letter:** `height += 1`, then `best = max(best, height)`.
- **Operator:** if `height < 2`, the line is broken: return `-1`. Otherwise `height -= 1`.
- **End:** if `height != 1`, return `-1`. Otherwise return `best`.

```python
def slots_needed(s):
    height = 0
    best = 0
    for c in s:
        if c in "+-*/":
            if height < 2:
                return -1
            height -= 1
        else:
            height += 1
            best = max(best, height)
    if height != 1:
        return -1
    return best
```

Why `height -= 1` for an operator? It pops two values (`-2`) and pushes one result (`+1`). The net change is `-1`.

Why is `best` only updated after a letter? An operator can only lower the height. So the height is never higher right after an operator than it was right before it, and right before it, the last step was a letter or another operator. Follow that back and every peak ends on a letter.

Why is the counter as good as the real stack? Because the real stack's behaviour depends only on its length. A letter always pushes, whatever is on the stack. An operator succeeds if and only if the length is at least 2, whatever the values are, and it always leaves the length one smaller. So if two runs start with stacks of the same length and read the same characters, their lengths stay equal at every step. The real stack and the counter start equal (both 0), so they stay equal to the end. Every question we ask (is the length at least 2 here? is it 1 at the end? what is its largest value?) is a question about the length only.

Why does every valid line have exactly one more letter than operators? Each letter adds 1 to the height and each operator takes 1 away. A valid line starts at height 0 and ends at height 1, so `letters - operators = 1`. That is the **end** rule written as a count. It is a true fact, and it is a quick extra check, but on its own it is not enough, as the next wrong turn shows.

Let's run it by hand on `abc+*`, from index 0:

```text
index  char  action                 height  best
0      a     push                   1       1
1      b     push                   2       2
2      c     push                   3       3
3      +     2 values? yes, pop     2       3
4      *     2 values? yes, pop     1       3
end          height == 1? yes                return 3
```

And on `a+b`:

```text
index  char  action                 height  best
0      a     push                   1       1
1      +     2 values? no                   return -1
```

The line stops at index 1. We never look at `b`.

And on `ab`:

```text
index  char  action                 height  best
0      a     push                   1       1
1      b     push                   2       2
end          height == 1? no                 return -1
```

> **Note:** This counter is the same idea as checking brackets with a counter instead of a stack. When every stack entry is "the same kind of thing" and you never need to know **which** entry is on top, the stack shrinks to its height.

A wrong turn worth seeing: "a valid postfix line has exactly one more letter than operators, so just compare the counts".

```python
ops = sum(1 for c in s if c in "+-*/")
if len(s) - ops != ops + 1:
    return -1
```

It is true that every valid line has `letters = operators + 1`. But the reverse is false. `+ab`, `a+b` and `ab*+c` have the right counts and still run short in the middle. The counts check the **end**; they say nothing about the **middle**. **Lesson: a condition on the whole line is not the same as a condition at every step; check the height at every operator.**

Let's run the count-only check and the real rule side by side on `x*zv+`. It has 3 letters and 2 operators, so the counts say "valid".

```text
index  char  height before  rule check              count-only check
0      x     0              push, height 1          (no check)
1      *     1              1 < 2: broken, stop     keeps going: height 0
2      z     -                                      height 1
3      v     -                                      height 2
4      +     -                                      height 1, says 2 slots
```

The count-only version even lets the height drop to 0 and climb back, and then prints a peak of 2 for a program the calculator cannot run.

A second wrong turn is to forget the end check. The loop that tests `height < 2` before every operator catches `a+b`, but `ab` has no operator at all, so it passes the loop with height 2. Without the final `height != 1` test it would print `2`.

A third wrong turn is to update `best` in the wrong branch, after an operator has worked. At that moment the stack has just shrunk, so the peak is missed: `ab+` would give 1 instead of 2.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the operator check `height < 2` done **before** `height -= 1`? Yes.
- Is `best` updated **after a letter**? Yes, right after `height += 1`.
- Is the end check `height != 1` there? Yes.
- Does a single letter give 1? Yes: height 1, best 1, end check passes.
- Do we print `INVALID` for `-1`? Yes, `main` turns `-1` into the word.

[[code-tabs]]

All five versions are the same eight lines. The only differences are in reading the input: Java uses the `In` class, C reads each line with `scanf("%200004s", ...)` into a static buffer, and JavaScript splits the whole input into lines.

The function returns an `int`, and `-1` is safe as the "broken" signal because a real answer is always at least 1. The height never passes `10^5`, so a 32-bit integer is plenty; there is no overflow trap in this problem, unlike in the evaluation problems around it.

Notice how short this part is. The real work was in seeing that the stack is just a number.

## Testing / Reflection

Let's watch the code on the first sample. Each letter raises the height; for each line we see where the peak is, and the broken line stops at its first bad operator.

[[visual:tray-stack-dry-run]]

### How do we test it?

A few hand checks cover every branch:

- `a` gives `1`: the smallest valid line.
- `ab` gives `INVALID`: the end check.
- `+ab` gives `INVALID`: the operator check, with balanced counts.
- `abcd---` gives `4`: all letters first, the tallest stack for its length.
- `ab-c-d-` gives `2`: operators as early as possible, the shortest stack.

### What do broken lines look like on the mountain?

Draw `a+b`, `ab` and `x*zv+` as paths. `a+b` tries to step down from height 1, so the path would touch 0 while the program is still running: the calculator has nothing to give the `+`. `ab` climbs to 2 and stops there: the path ends too high. `x*zv+` tries to step down from 1 at once. So "broken" always means one of two pictures: the path tries to step down from 1 or 0, or it ends at a height other than 1. If you remember the two pictures, you will never forget one of the two checks.

### What is the time complexity?

One look at each character and constant work for it. The time complexity is `O(L)` per line and `O(total length)` for the whole input, at most `2 · 10^5` steps.

### What is the space complexity?

`O(1)` besides the input: two integers. The brute force needed `O(L)` for its list, and much more for its strings.

### Interesting observations

- For a valid line with `k` letters, the answer is between 2 and `k` (or exactly 1 when `k = 1`). The smallest comes from putting each operator as early as possible; the largest from putting all letters first.
- The same counter tells you how many **registers** a simple machine needs to evaluate the expression in this order. Compilers care about that number.
- Any valid line can be split into "letters and operators" so that the height never drops below 1 after the first letter and ends at 1. This is the postfix cousin of a balanced bracket sequence.
- The letters could be replaced by any values, even numbers with many digits, and nothing would change: the shape of the stack depends only on which characters are operators and which are not.

### Common mistakes

- Checking only the counts of letters and operators.
- Forgetting the final `height == 1` check.
- Updating the peak after an operator instead of after a letter.
- Printing a height for a broken line.
- Building the real stack of strings, which is far too slow on long lines.
- Reading each line with a line reader and forgetting a stray carriage return at the end, which is neither a letter nor an operator.
- Returning 0 for a broken line and then printing 0 instead of `INVALID`.

### Edge cases our tests check

A single letter, lines of length 1 to 4 that are mostly broken (`+`, `-a`, `ab`, `a+`), lines with balanced counts but an operator moved to the front, lines with one operator missing, a line of `5 · 10^4` letters followed by all its operators (the tallest possible stack), long valid lines with random shapes, and 10000 lines at once.

### Interview follow-ups

- "Report the index of the first problem." Return the index of the operator that ran short, or the length of the line if values were left over.
- "Reorder the operations to need fewer slots." For a tree, evaluating the deeper subtree first is a classic idea (it gives the fewest registers); try it on `abc+*` and see that `bc+a*` needs only 2.
- "Allow unary minus written as `~`." Then `~` needs at least 1 value and does not change the height.
- "For `k` letters, what are the smallest and largest possible answers?" Largest: `k`, with all letters first. Smallest: 2 for `k ≥ 2`, with each operator right after the second value it needs (`ab+c+d+...`). Every number in between is possible too.
- "Allow a three-operand operator `?` (if-then-else)." It needs at least 3 values and lowers the height by 2.

**Reflection links a new idea to an old one: a stack whose contents we never look at is just a counter, exactly like checking brackets with a number. Validity is a rule at every step and a rule at the end, and we need both.**
