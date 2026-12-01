## Problem

**For each line of prefix tokens (numbers and `+ - *`), print its value. Write it as a function `evaluatePrefix(tokens)`.**

```text
Input               Output
3                   5
- 9 4               20
* + 2 3 4           15
+ 7 * 2 - 10 6
```

`- 9 4` is `9 - 4 = 5`. `* + 2 3 4` is `(2 + 3) * 4 = 20`. `+ 7 * 2 - 10 6` is `7 + 2 * (10 - 6) = 15`.

## Understand The Problem

Let's not jump to code. Prefix looks strange the first time, because we are used to the operator sitting between its operands. So we first learn to read it by hand, and only then think about a program.

> **Note:** In an interview, when someone shows you a new notation, ask two questions first: "which operand is the left one?" and "how big can a value get?" In this problem both answers hide a trap.

Let's break the statement into its **key parts**:

- Each line is one **prefix** expression. Lines are independent.
- Tokens are separated by **single spaces**, so we can split the line on spaces.
- A token is a **number** (possibly many digits) or an **operator** `+`, `-` or `*`.
- Every operator has exactly **two** operands, written after it: first the **left**, then the **right**.
- The input is always a **valid** prefix expression. We do not need to report errors.
- Values can reach **`10^18`** in size, positive or negative.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long evaluatePrefix(const vector<string>& tokens) {
    // walk the tokens in some order
    // keep the values that are waiting for their operator
    // return the one value that is left
}
```

We don't know every line yet. But we know it takes a list of tokens and returns one 64-bit number.

### Questions about the input

- Can a line be just one number? **Yes**, then the answer is that number.
- Can a number be `0`? **Yes.**
- Can a number in the input be negative? **No.** Only results can be negative, through `-`.
- How many tokens are there in all? **At most 100000.**
- Are there brackets? **No.** Prefix never needs them.

### Questions about the operators

- Which operators? **Only `+`, `-` and `*`.** No division, so no rounding rules and no division by zero.
- Can `-` be a sign, as in `-5`? **No.** In this machine every `-` is an operator with two operands.
- Does `+ 2 3` equal `+ 3 2`? **Yes**, `+` and `*` do not care about order. `-` does: `- 2 3` is `-1` and `- 3 2` is `1`.
- Can a line start with a number and still have operators, like `5 + 1 2`? **No.** A valid prefix line with an operator always starts with an operator.

### Questions about the values

- How big can a value get? **Up to `10^18`** in absolute value. Three numbers of `10^6` multiplied give exactly `10^18`.
- Does it fit in `int`? **No.** `int` stops at `2147483647`, about `2 · 10^9`.
- Does it fit in a 64-bit integer? **Yes.** `long long` holds up to about `9.2 · 10^18`.

> **Note:** "The numbers in the input are at most `10^6`, so `int` is fine" is a trap. The input fits in `int`; a product of two of them does not. Always ask about the biggest value your code **computes**, not only the biggest value it **reads**.

### Reading prefix by hand

Before we write any code, let's learn to read a prefix line with a pencil. The trick is to find the operator whose two operands are already plain numbers, work it out, and write the result in its place. Repeat until one number is left.

```text
+ 7 * 2 - 10 6
+ 7 * 2 4          (- 10 6 became 4)
+ 7 8              (* 2 4 became 8)
15                 (+ 7 8 became 15)
```

An operator followed directly by two numbers can always be worked out. In every line, the **rightmost** operator is such an operator, because everything to its right is numbers. That small fact is the whole idea of the fast solution: if we always work from the right end, the operator we meet next is always ready.

There is one more way to see a prefix line: as a tree. Each operator is a node and its two operands are its children, left and right.

```text
        +
       / \
      7   *
         / \
        2   -
           / \
          10   6
```

Prefix is the order "node, then left subtree, then right subtree". Reading the tree that way gives `+ 7 * 2 - 10 6` again.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
- 9 4                    ->  9 - 4                  ->  5
```

**Why this example?** It is the smallest expression with an operator, and the operator is `-`, where the order matters. The first operand after `-` is `9`, the left one. So the answer is `5`, not `-5`.

```text
* + 2 3 4                ->  (2 + 3) * 4            ->  20
```

**Why this example?** The left operand of `*` is not a number but a whole expression, `+ 2 3`. It shows that "the first complete expression after the operator" can be long.

```text
+ 7 * 2 - 10 6           ->  7 + (2 * (10 - 6))     ->  15
```

**Why this example?** Here the **right** operand is long, and operators are nested three deep. It also has a two-digit number, `10`, so reading one character at a time would break it.

Some observations:

- An operator cannot be finished when we **read** it from the left: its operands come later.
- Read from the **right**, things look much better. The last tokens are always numbers. By the time we reach an operator, both its operands are already complete.
- Prefix read from the right behaves exactly like **postfix** read from the left, with one difference: which operand is on top.

### Brute force

The most direct idea follows the definition. Read from the left. To get the value of the expression that starts at position `i`:

- if `tokens[i]` is a number, that is the value, and the expression ends right after it;
- if it is an operator, get the value of the expression right after it (the left operand), then the value of the expression after that one (the right operand), and combine.

```python
def value(tokens, i):
    tok = tokens[i]
    if tok not in ("+", "-", "*"):
        return int(tok), i + 1
    a, j = value(tokens, i + 1)
    b, k = value(tokens, j)
    if tok == "+":
        return a + b, k
    if tok == "-":
        return a - b, k
    return a * b, k
```

It returns a pair: the value and the index where that expression ends. This is correct and it is linear: each token is visited once.

Let's draw the calls of the brute force on `* + 2 3 4`. Each line is one call; the indent shows who called whom.

```text
value(0)  token *  needs the left operand from index 1
  value(1)  token +  needs the left operand from index 2
    value(2)  token 2  returns (2, 3)
    value(3)  token 3  returns (3, 4)
  value(1)  returns (2 + 3, 4) = (5, 4)
  value(4)  token 4  returns (4, 5)
value(0)  returns (5 * 4, 5) = (20, 5)
```

The second number of each pair tells the caller where the next operand starts. The final pair says the value is `20` and the expression ends at index 5, the end of the line.

So why is it the "brute force"? Its depth. A line like `- - - - ... 1 1 1 1` with 50000 operators at the front makes the recursion 50000 calls deep. Python stops at 1000 calls by default. C++ with an 8 MB stack survives a few hundred thousand small frames, but Java on most judges does not. We want a method with no recursion at all.

A third idea some people try: turn the prefix line into normal infix with brackets, then feed it to an infix calculator. It works, but it is two programs where one is enough, and the infix calculator needs its own precedence rules and a second stack. Prefix was designed so that you never need any of that.

### Optimal

Read the tokens from **right to left** and keep a **stack** of values.

- A **number** is pushed on the stack.
- An **operator** pops two values, applies itself, and pushes the result.
- At the end exactly one value is left. That is the answer.

The key question: which popped value is the left operand? Think about `- 9 4`. From the right we push `4`, then `9`. Now `9` is on top. The operator `-` must compute `9 - 4`. So:

- the **first** pop is the **left** operand `a`;
- the **second** pop is the **right** operand `b`;
- push `a op b`.

This is the opposite of postfix. In postfix the first pop is the right operand, because the right operand was written (and pushed) last. In prefix read from the right, the left operand was written first, so it is pushed **last**, so it is on top.

```python
def evaluate_prefix(tokens):
    stack = []
    for i in range(len(tokens) - 1, -1, -1):
        tok = tokens[i]
        if tok in ("+", "-", "*"):
            a = stack.pop()
            b = stack.pop()
            if tok == "+":
                val = a + b
            elif tok == "-":
                val = a - b
            else:
                val = a * b
            stack.append(val)
        else:
            stack.append(int(tok))
    return stack[-1]
```

Let's run it by hand on `+ 7 * 2 - 10 6`. The tokens, from index 0, are `+ 7 * 2 - 10 6`. We walk from index 6 down to index 0. The stack is written bottom to top, so the top is the last number.

```text
index  token  action                     stack
6      6      push 6                     [6]
5      10     push 10                    [6, 10]
4      -      a = 10, b = 6, push 4      [4]
3      2      push 2                     [4, 2]
2      *      a = 2, b = 4, push 8       [8]
1      7      push 7                     [8, 7]
0      +      a = 7, b = 8, push 15      [15]
```

One value is left: `15`. It matches.

Look at the step at index 4. The top was `10` and below it `6`. The first pop gave `10`, the left operand, so the result is `10 - 6 = 4`. If we had used the postfix order, we would compute `6 - 10 = -4`, and the final answer would be `7 + 2 * (-4) = -1`.

> **Note:** Why is the stack correct? When we meet an operator while reading from the right, everything to its right has already been folded into complete values. The two expressions right after the operator are the two **topmost** complete values, and the one written first is the one pushed last. That is exactly what the stack gives us.

We can make this into a short proof. Claim: after we have read the tokens from the end down to index `i`, the stack holds the values of the complete expressions that make up `tokens[i..]`, in order, with the one starting at the smallest index on top. At the start (nothing read) the claim is true: the stack is empty. A number at index `i` is a complete expression by itself, and pushing it puts it on top, the smallest index, so the claim stays true. An operator at index `i` takes the two complete expressions that follow it; by the claim they are the top two values, the left one above the right one; replacing them with `a op b` gives one complete expression that starts at index `i`, on top. When we reach index 0, the whole line is one complete expression, so exactly one value is left, and it is the answer.

A wrong turn worth seeing: "postfix pops the right operand first, so let's do the same".

```python
b = stack.pop()
a = stack.pop()
stack.append(a - b)
```

On `- 9 4` it prints `-5`. On `+ 2 3` and `* 2 3` it gives the right answer, because `+` and `*` do not care about order. That is why this bug can pass a few tests and then fail. **Lesson: when you reuse a method from a similar problem, check which side each pop comes from; test it with `-`, never only with `+`.**

A second wrong turn: walking the line one **character** at a time. Then `10` becomes `1` and `0`, two numbers, and the whole stack shifts. Split on spaces and convert whole tokens.

The third trap is the type. Take `* 1000000 * 1000000 1000000`. With 64-bit values the answer is `1000000000000000000`. With 32-bit `int` values the inner product `1000000 * 1000000` is already `10^12`, far above `2147483647`. In Java it silently wraps around to `-727379968`, and the final answer is garbage. In C++ signed overflow is undefined behaviour, which is even worse: the program may print anything.

Let's also test the stack method on a line whose operators are all at the front: `- - - 10 1 2 3`. That is `((10 - 1) - 2) - 3 = 4`.

```text
index  token  action                     stack
6      3      push 3                     [3]
5      2      push 2                     [3, 2]
4      1      push 1                     [3, 2, 1]
3      10     push 10                    [3, 2, 1, 10]
2      -      a = 10, b = 1, push 9      [3, 2, 9]
1      -      a = 9, b = 2, push 7       [3, 7]
0      -      a = 7, b = 3, push 4       [4]
```

The stack grew to 4 values before the first operator came, and that is fine: no recursion, just a longer array. The mirror line `- 1 - 2 - 3 4` means `1 - (2 - (3 - 4)) = -2`; run it the same way and check that the stack never holds more than 2 values.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we walk from the **last** token to the first? Yes.
- Is the first pop the **left** operand? Yes: `a = pop()`, then `b = pop()`, then `a op b`.
- Is every value a **64-bit** number? Yes: `long long` in C++ and C, `long` in Java, `BigInt` in JavaScript. Python integers never overflow.
- Do we read whole tokens, not characters? Yes: we split each line on spaces.
- Is there any recursion? No. The depth of nesting does not matter.

[[code-tabs]]

In C the whole input is read at once and cut into lines and tokens, because a single line can be about 700 KB long. JavaScript numbers are exact only up to `2^53`, about `9 · 10^15`, which is less than `10^18`, so the JavaScript version uses `BigInt`.

Notice how short this part is. The real work was in choosing the direction and the pop order.

## Testing / Reflection

Let's watch the code on the first sample. For each operator we see the two values it takes from the top of the stack and the value it pushes back.

[[visual:prefix-score-dry-run]]

### How do we know the code is right before we submit?

Run three tiny lines by hand and compare: `- 9 4` must give `5`, `- 0 7` must give `-7` (a negative answer from non-negative input), and `* 1000000 1000000` must give `1000000000000`, with all its digits. If any of the three is off, the bug is the pop order, the reading of numbers, or the type, in that order.

### What is the time complexity?

Every token is pushed at most once and popped at most once. So one line with `n` tokens takes `O(n)`, and the time complexity of the whole input is `O(N)`, where `N ≤ 100000` is the total number of tokens.

### What is the space complexity?

The stack holds at most about `n / 2 + 1` values for a line of `n` tokens, so it is `O(n)`. For `* 1 * 2 * 3 ... ` style lines it stays tiny; for lines with all operators at the front it grows to half the line.

### Interesting observations

- Prefix from the right and postfix from the left are the same algorithm with the pop order swapped.
- The recursive brute force reads prefix from the left, the natural reading direction. The stack method reads it backwards and needs no recursion at all.
- If you reverse a prefix line and also swap the operands of every operator, you get a postfix line. That is why only the pop order changes.

### Common mistakes

- Taking the first pop as the right operand: `- 9 4` gives `-5`.
- Reading one character at a time: `10` turns into two numbers.
- `int` values: `* 1000000 1000000` overflows and wraps around.
- In JavaScript, plain numbers: values past `2^53` lose their last digits.
- Splitting with a pattern that keeps empty tokens, then pushing `0` for them.

### Edge cases our tests check

A line that is one number, `0` as an operand, results of exactly `10^18` and `-10^18`, long chains of `-` written both ways (`- - - 10 1 2 3` and `- 1 - 2 - 3 4`), lines whose operators are all at the front (deep nesting for a recursive solution), and 10000 lines at once.

### Interview follow-ups

- "Report a broken line instead of crashing." Check the stack size before each pop and at the end, as in the lesson's postfix checker.
- "Add division." Decide the rounding rule first (toward zero or floor), and check the divisor for zero before dividing.
- "Convert the prefix line to infix with brackets." Push strings instead of numbers: an operator pops `a` and `b` and pushes `(a op b)`.
- "Evaluate many lines that share parts." Store each sub-expression's value once you have it; that turns into the expression-tree and memo ideas of later chapters.
- "Read the line from the left without recursion." Keep a stack of operators that still wait for operands and a count of how many operands each has; when an operator gets its second operand, reduce it and pass the value up. It works, but the right-to-left stack is simpler.

**Reflection links a new idea to an old one: prefix is postfix seen in a mirror. The stack and the push-pop rule stay the same; only the reading direction and the order of the two pops flip.**
