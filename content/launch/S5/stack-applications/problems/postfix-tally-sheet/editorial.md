## Problem

**Each expression is written in postfix: the operator comes after its two operands. Work out its value with a stack.**

```text
Input          Output
2              20
5              -5
8 3 - 4 *
3
2 7 -
```

`8 3 -` is `8 - 3 = 5`, and `5 4 *` is 20. In `2 7 -` the value is `2 - 7 = -5`, not 5.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here two questions decide the code: "which number is the left operand of `-`?" and "how big can a value get?".

Let's break the statement into its **key parts**:

- In postfix, an operator works on the **two values just before it**. Those values can be plain numbers or results of earlier operators.
- There are **no brackets** and **no precedence** rules. The order of the tokens says everything.
- `-` is **not symmetric**: `a b -` means `a - b`.
- The expression is always **correct**, so we never meet an operator with fewer than two values.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long evaluatePostfix(const vector<string>& tokens) {
    // walk the tokens left to right with a stack of values
    // return the one value left at the end
}
```

### Questions about the input

- Can an expression be a single number? **Yes**, `k = 1`.
- Can numbers be 0? **Yes.** Can they be negative in the input? **No**, but results can be.
- How big can a value get? **Up to `10^18`**, so 64-bit integers.
- Are tokens separated by spaces? **Yes**, single spaces.

### Questions about the output

- One line per expression? **Yes.**
- Can the answer be negative? **Yes**, for example `0 10000 -` is `-10000`. Print the minus sign.
- Is the answer always a whole number? **Yes.** There is no division, so every value stays an integer.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
10 3 -   ->  7
```

**Why this example?** It fixes the order: the value that came **first** is the left operand. Any plan that gives -7 is wrong.

```text
9 5 - 2 -   ->  2        9 5 2 - -   ->  6
```

**Why this example?** The same numbers and the same operators give different answers. The first is `(9 - 5) - 2`, the second is `9 - (5 - 2)`. Postfix keeps the grouping without brackets.

```text
1 2 3 4 + + +   ->  10
```

**Why this example?** Four values wait before the first operator. The plan must be able to keep any number of waiting values, not just two.

Some observations:

- When an operator comes, it needs the **two most recent values that are still waiting**. The newest waiting value is the one we need first. That is LIFO, so a **stack** fits.
- After an operator works, its result is a new waiting value, just like a number.

### Brute force

Without a stack, we can repeat one small move: find the **first** operator in the list. The two tokens just before it must be numbers, so replace the three tokens by their value.

```text
8 3 - 4 *   ->   5 4 *   ->   20
```

It is correct, but every move scans the list and builds a new one. For `k` tokens that is `O(k^2)`. For one long expression of `2 · 10^5` tokens it is far too slow.

### Optimal

Walk the tokens once with a stack of values:

- a **number**: push it;
- an **operator**: pop `b`, then pop `a`, push `a op b`.

```python
def evaluate_postfix(tokens):
    st = []
    for tok in tokens:
        if tok in ("+", "-", "*"):
            b = st.pop()
            a = st.pop()
            st.append(a + b if tok == "+" else a - b if tok == "-" else a * b)
        else:
            st.append(int(tok))
    return st[-1]
```

Let's run `8 3 - 4 *` by hand. The stack is drawn bottom to top.

```text
8    push              [8]
3    push              [8, 3]
-    b = 3, a = 8      [5]
4    push              [5, 4]
*    b = 4, a = 5      [20]
end  answer 20
```

A wrong turn worth seeing: popping `a` first. It feels natural to name the first pop `a`. Then `10 3 -` computes `3 - 10 = -7`. `+` and `*` hide the bug, because their order does not matter. **Lesson: the top of the stack is the value that came last, so it is the right operand.**

The second trap is the type. All numbers are at most `10^4`, but `5000 4000 * 3000 *` is already `6 · 10^10`. With `int` the product wraps around past `2147483647`. Use `long long` in C++ and C, `long` in Java, and `BigInt` in JavaScript, whose plain numbers are exact only up to `2^53`.

> **Note:** In Java, tokens are `String` objects. `tok == "+"` compares objects, not text, and is false for a token read from the input. Always write `tok.equals("+")`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the **first** pop the **right** operand? Yes.
- Are the stack values **64-bit**? Yes.
- Is a one-token expression handled? Yes: one push, and the answer is that number.
- Do we compare tokens as **text**? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: numbers wait on the stack until an operator uses them.

[[visual:postfix-tally-dry-run]]

### What is the time complexity?

Every token is pushed at most once and popped at most once, so `O(k)` per expression. The time complexity is `O(K)` in all, where `K ≤ 2 · 10^5` is the total number of tokens.

### What is the space complexity?

The stack can hold every number when all numbers come first (`1 2 3 4 + + +`), so `O(k)`.

### Interesting observations

- A correct postfix expression has exactly one more number than operators, so exactly one value is left.
- The stack size at any moment is "numbers so far minus operators so far". Each number adds one waiting value, and each operator turns two waiting values into one.
- Compilers turn your infix code into something very close to postfix before they run it.

### Common mistakes

- Popping the left operand first.
- `int` values.
- `==` on Java strings.
- Splitting on characters instead of on spaces, which breaks a number like `4000` into four tokens.

### Edge cases our tests check

A single number, `0`, negative answers, both groupings of `-`, a value of exactly `10^18`, an expression of `199999` tokens where the stack grows to `10^5`, and many short expressions.

### Interview follow-ups

- "Add division." Ask how it rounds negative numbers; C++ and Java cut toward zero, Python's `//` rounds down.
- "Check if the expression is correct." Fail when an operator finds fewer than two values, or when the stack does not end with exactly one.

**Reflection: postfix needs no rules about precedence because the order of the tokens already is the order of the work. The stack only remembers which results are still waiting.**
