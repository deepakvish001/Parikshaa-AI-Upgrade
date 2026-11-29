## Problem

**For each number `n`, print its digits in reverse order as text, keeping every zero, using a recursive function `writeReversed(n)`.**

```text
Input    Output
2        0021
1200     7
7
```

1200 read from the right is 0, 0, 2, 1. The two zeros that were at the end are now at the front, and we keep them: `0021`, not `21`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Do I print a number or a string of digits?" is the key question here, because the two give different answers for 1200.

Let's break the statement into its **key parts**:

- We get `t` **numbers**, one per line.
- For each, we print its **digits in reverse order**.
- The output is **text**: zeros at the front are **kept**. This is important.
- We must use **recursion**, writing the last digit first and then handing the rest to a smaller call.

Before any logic, let's write the shape of the code:

```cpp
void writeReversed(long long n) {
    // base case: one digit left
    // recursive case: write the last digit, then the rest
}
```

The function does not return anything. It writes digits into a text buffer, and `main` prints the buffer.

### Questions about the input

- Can `n` be 0? **No**, `n ≥ 1`.
- Can `n` end with zeros? **Yes**, and those zeros must appear at the front of the output.
- How big can `n` be? **10^18**: 64-bit, and `BigInt` in JavaScript.
- How deep is the recursion? One call per digit, so **at most 19**.

### Questions about the output

- One line per number.
- A line can **start with 0**. It has exactly as many characters as `n` has digits.

> **Note:** "Print as text" is a hint about the data type of the answer. A number like `0021` does not exist; only the text `"0021"` does.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
7     ->  7
```

**Why this example?** It is a single digit, the base case. Its reverse is itself.

```text
2026  ->  6202
```

**Why this example?** It is a normal number with a 0 inside. It checks the order of the digits.

```text
1200  ->  0021
```

**Why this example?** It ends with zeros. It catches the mistake of building the answer as a number, which prints `21`.

We will use 1200 for our hand run.

Some observations:

- The first character we print is the **last** digit of `n`, which is `n % 10`.
- After it, we must print the reverse of the **rest**, which is `n / 10`.
- So the order is: write `n % 10`, **then** handle `n / 10`.

### Brute force

The quickest way is to reverse the text of the number:

```python
answer = str(n)[::-1]
```

This is correct, and it keeps the zeros, because it works on text. But it uses a string trick, not the digit idea. We want to practise peeling digits with `% 10` and `/ 10`, the same moves as in the digit-count problem.

### Optimal

Let's use the **leap of faith**. Suppose `writeReversed(n / 10)` already writes the reverse of the rest. Then `writeReversed(n)` writes the last digit, and lets the call do the rest:

```python
def write_reversed(n):
    if n < 10:
        digits.append(str(n))
        return
    digits.append(str(n % 10))
    write_reversed(n // 10)
```

The **base case** is `n < 10`: one digit is left, so we write it and stop. The **recursive case** writes `n % 10` **before** the call, so it appears first, and trusts the call on `n / 10`, which has one digit less.

Let's run it by hand on 1200, starting from the first call:

```text
writeReversed(1200): write 0, call writeReversed(120)   text: 0
  writeReversed(120): write 0, call writeReversed(12)   text: 00
    writeReversed(12): write 2, call writeReversed(1)   text: 002
      writeReversed(1): base case, write 1              text: 0021
```

- 1200: last digit 0. Text `0`. Call with 120.
- 120: last digit 0. Text `00`. Call with 12.
- 12: last digit 2. Text `002`. Call with 1.
- 1 is below 10: write 1. Text `0021`. Done.

> **Note:** Here all the writing happens on the way **down**. The frames do nothing on the way back up; they just return. Code before the call runs going down, and that is exactly the order we want.

A wrong turn worth seeing: building the reverse as a number, `rev = rev * 10 + n % 10`. For 1200 this gives `0`, `0`, `2`, `21`, and the zeros are lost, because `0 * 10 + 0` is still 0. **Lesson: when leading zeros matter, the answer is text, not a number.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the digit written **before** the call? Yes.
- Does the base case write its digit? Yes, otherwise the first digit of `n` is lost.
- Is the buffer cleared before each number? Yes, in `main`.
- Is `n` 64-bit? Yes, and `BigInt` in JavaScript.

[[code-tabs]]

Notice how short this part is. The real work was in choosing text over a number.

## Testing / Reflection

Let's watch the code on the first sample: 1200 writes 0, 0, 2 on the way down, the base case writes 1, then 7 is a base case at once.

[[visual:reverse-digits-dry-run]]

### What is the time complexity?

One call per digit, so `O(d)` for `d` digits, at most 19. For all numbers the time complexity is `O(t · d)`.

### What is the space complexity?

At most 19 frames on the stack and 19 characters in the buffer, so `O(d)`.

### Interesting observations

- Writing **before** the call gives the reverse order; writing **after** gives the original order. One line decides it, as in the count-up problem.
- The base case here does real work: it writes the first digit of `n`.
- Palindromes like 121 come out unchanged, which is a quick self-test.

### Common mistakes

- Building a number instead of text: 1200 prints 21.
- Writing after the call: the digits come out in the original order.
- A base case that returns without writing: the first digit of `n` goes missing.
- Forgetting to clear the buffer between numbers.

### Edge cases our tests check

Single digits, numbers ending with one or many zeros (10, 90, 900, 10^18), zeros in the middle, palindromes, and long numbers of every length up to 19 digits.

### Interview follow-ups

- "Return the reverse as a number, and say when it fails." It loses leading zeros, and for 19-digit inputs bigger than ours (like 1000000000000000039) the reverse overflows 64 bits.
- "Print the digits with a space between them, in reverse." Add the space before every digit except the first.

**Reflection links a new idea to an old one: the digit loop with `% 10` and `/ 10` meets recursion here, and the position of the write, before the call, gives the reverse order for free.**
