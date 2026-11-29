## Problem

**For each string of digits, print the sum of its digits, using a recursive function of the string and an index.**

```text
Input    Output
2        14
4073     9
09
```

`4 + 0 + 7 + 3 = 14` and `0 + 9 = 9`. The leading `0` of `09` is just a digit worth 0.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask how long the input can be before you pick a type. Here a code has up to 5000 digits, so it can never be read as a number. That one answer decides the whole approach.

Let's break the statement into its **key parts**:

- We get `t` **codes**, each a **string of digits**.
- For each, we print the **sum of the digits**.
- A code may **start with 0**, and it is **too long for any number type**. This is important.
- We must write `digitSum(s, i)` **recursively**, moving an **index**, not cutting substrings.

Before any logic, let's write the shape of the code:

```cpp
int digitSum(const string& s, int i) {
    // base case: i == s.size()  -> 0
    // otherwise: the digit at i, plus digitSum(s, i + 1)
}
```

The string goes in by reference, and the index `i` says where the part we still have to add begins.

### Questions about the string

- Can it be empty? **No**, at least 1 digit.
- Can it start with 0? **Yes.**
- Can it hold other characters? **No**, only `0` to `9`.
- How long? **Up to 5000.**

### Questions about the answer

- How big can the sum be? **At most 9 · 5000 = 45000**, so an `int` is enough.
- Is the answer ever 0? **Yes**, when every digit is 0.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
5      ->  5
```

**Why this example?** One character: one call adds 5, the next call is past the end and adds 0.

```text
4073   ->  14
```

**Why this example?** A few digits, one of them 0, easy to check by hand: `4 + 0 + 7 + 3 = 14`.

```text
000    ->  0
```

**Why this example?** Only zeros. The answer is 0, and code that adds character codes prints 144 here (`48 · 3`).

We will use `4073` for our hand run.

Some observations:

- The sum of `s[i..]` is the digit at `i` plus the sum of `s[i + 1..]`.
- A character is not its digit. `'7'` is stored as the code 55, and `'0'` as 48. The digit is `s[i] - '0'`.
- Each call moves the index one step right, so after `n` steps we reach the base case `i == n`.

### Brute force

The loop way: walk over the characters and add each digit.

```python
total = 0
for c in s:
    total += ord(c) - ord("0")
```

This is correct and simple. Another "brute" idea is to turn the whole code into a number first, but a 5000-digit number does not fit in `long long`, so that idea is dead before it starts.

### Optimal

The recursive version says the same thing one index at a time. Use the **leap of faith**: trust that `digit_sum(s, i + 1)` already returns the sum of everything after `i`.

```python
def digit_sum(s, i):
    if i == len(s):
        return 0
    digit = ord(s[i]) - ord("0")
    rest = digit_sum(s, i + 1)
    return digit + rest
```

The **base case** `i == len(s)` returns 0: nothing is left to add. The **recursive case** turns one character into its digit and adds the rest.

Let's run it by hand on `4073`, starting from index 0:

```text
digitSum(s, 0): '4' -> 4 + digitSum(s, 1)    returns 4 + 10 = 14
  digitSum(s, 1): '0' -> 0 + digitSum(s, 2)  returns 0 + 10 = 10
    digitSum(s, 2): '7' -> 7 + digitSum(s, 3)  returns 7 + 3 = 10
      digitSum(s, 3): '3' -> 3 + digitSum(s, 4)  returns 3 + 0 = 3
        digitSum(s, 4): i == 4, base case        returns 0
```

- On the way down, each call reads one character and waits.
- `digitSum(s, 4)` is past the end and returns 0.
- On the way back: 3, then 10, then 10, then 14. We print 14.

> **Note:** The string is passed by reference, so all five calls share one copy of `4073`. If each call cut `s.substr(1)`, a 5000-digit code would copy about 12.5 million characters in all.

A wrong turn worth seeing: start the recursion at index 1, as if the first character were number 1. The code runs without any error, but the first digit is never added: `4073` gives 10. **Lesson: strings and arrays start at index 0, so the first call is `digitSum(s, 0)`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the base case checked before reading `s[i]`? Yes.
- Is every character turned into its digit with `- '0'`? Yes.
- Does the first call start at index 0? Yes.
- Is the string passed by reference, with no substring? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in `- '0'` and the index.

## Testing / Reflection

Let's watch the code on the first sample: the calls for `4073` add 3, 7, 0 and 4 on the way back, then `09` gives 9.

[[visual:sum-of-digits-of-string-dry-run]]

### What is the time complexity?

One code of length `n` makes `n + 1` calls, each `O(1)`. Over all codes the time complexity is `O(total length)`, at most 500,000 calls.

### What is the space complexity?

The stack holds `n + 1` frames, so `O(n)`, and the string itself is stored once.

### Interesting observations

- The answer depends only on the characters, never on the value of the whole code. That is why the length can be 5000.
- `s[i] - '0'` works because the digits `0` to `9` have codes in a row, 48 to 57.
- The same recursion counts a character, checks for a letter, or adds anything per character. Only the line with `digit` changes.

### Common mistakes

- Adding `s[i]` instead of `s[i] - '0'`: every digit adds 48 too much.
- Starting at index 1: the first digit is lost.
- Cutting a substring in every call: correct, but about `n² / 2` copied characters.
- Reading the code as a number: it does not fit.

### Edge cases our tests check

A single digit, `0` alone, codes of only zeros, codes starting with zeros, only nines (the largest sum, 45000), and codes of length 5000 for the deepest recursion.

### Interview follow-ups

- "Is the code divisible by 3?" Yes exactly when the digit sum is divisible by 3: one more `%`.
- "Add the digits again and again until one digit is left." Call the same function on the answer, or use `1 + (sum - 1) % 9` for a non-zero sum.

**Reflection links a new idea to an old one: the character-to-digit trick from the strings chapter, and the index from this one, turn a number too big for any type into a short recursion.**
