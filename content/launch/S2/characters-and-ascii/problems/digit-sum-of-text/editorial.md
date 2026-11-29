## Problem

**A code is made of letters and digits. Print the sum of its digits and the number of its letters, using a function `digitSum` and a function `letterCount`.**

```text
Input      Output
KA05MX9    14 4
```

The digits are 0, 5 and 9, and 0 + 5 + 9 = 14. The letters are K, A, M and X, so there are 4.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the answers tell you which groups of characters you must check.

Let's break the statement into its **key parts**:

- We get **one word**: letters and digits mixed in any order.
- We print **two numbers**: first the digit sum, then the letter count.
- A digit adds **its value**, not its code. This is important: the character `7` is stored as 55, and we must add 7.
- **Both cases are letters.** `K` and `k` each add 1 to the count.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int digitSum(const string& s) {
    // add the value of every digit in s
}

int letterCount(const string& s) {
    // count the characters of s that are letters
}
```

We don't know the bodies yet. But we know both take the whole word and return one number.

### Questions about the code

- Can it be empty? **No**. It has at least 1 character.
- How long can it be? **Up to 10^5 characters.**
- Can it have spaces or punctuation? **No**. Only digits and letters.
- Can it have no digits at all? **Yes**. Then the sum is 0.
- How big can the sum get? **At most 9 · 10^5**, when every character is `9`. That fits in an `int`.

> **Note:** "How big can the answer get?" is a question to ask every time you add things up. Here `int` is enough, but if the code could be 10^9 characters long it would not be.

### Questions about the output

- One line, two numbers, one space between them.
- A digit `0` is still a digit, but it adds 0 to the sum.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
a1b2c3    ->  6 3
```

**Why this example?** It is the simplest case: small letters and small digits taking turns, and the answer is easy to check in your head.

```text
0000      ->  0 0
```

**Why this example?** The code has four digits, but the sum is 0, and there are no letters at all. Both answers are 0 for different reasons.

```text
KA05MX9   ->  14 4
```

**Why this example?** It has capital letters, a `0` that adds nothing, and digits spread through the word. We will use it for our hand run.

Some observations:

- Every character is **either a digit or a letter**. So one check is enough to sort it.
- The digits `'0'..'9'` have codes 48 to 57, **in order with no gaps**. So `c - '0'` is the digit's value.
- The two letter groups are 65 to 90 and 97 to 122.

### Brute force

The most direct idea: write the digits and the letters out, and look each character up.

```python
DIGITS = "0123456789"

def digit_sum(s):
    total = 0
    for c in s:
        if c in DIGITS:
            total += DIGITS.index(c)
    return total
```

The place of `7` in `"0123456789"` is 7, so `index` gives the value. This is correct. But every character can scan the list, and the letters need a 52-character list too. It works because the list is in order, and that is exactly the idea the codes give us for free.

### Optimal

Let's use the codes directly. A character `c` is a digit when `'0' <= c && c <= '9'`, and then its value is `c - '0'`. It is a letter when it is in `'a'..'z'` or in `'A'..'Z'`.

```python
def digit_sum(s):
    total = 0
    for c in s:
        if "0" <= c <= "9":
            total += ord(c) - ord("0")
    return total

def letter_count(s):
    count = 0
    for c in s:
        if "a" <= c <= "z" or "A" <= c <= "Z":
            count += 1
    return count
```

Let's run it by hand on `KA05MX9`, starting from index 0:

- `digit_sum`: `K`, `A` are skipped. `0`: 48 - 48 = 0, total 0. `5`: 53 - 48 = 5, total 5. `M`, `X` skipped. `9`: 57 - 48 = 9, total 14.
- `letter_count`: `K` 1, `A` 2, `M` 3, `X` 4. The digits are skipped.
- We print `14 4`.

> **Note:** The check comes first, the subtraction second. `'K' - '0'` is 27, and that would land in the sum if the check were wrong.

A wrong turn worth seeing: a common first try adds `c` itself, `total += c`. In C++ and Java that compiles, because a `char` is a number. But on `KA05MX9` it adds 48 + 53 + 57 = 158. **Lesson: a digit character is not its value. `c - '0'` turns `'7'` into 7.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the digit check written with `&&`? Yes. With `||` it is true for every character.
- Do we subtract `'0'` and not 48? Both work, but `'0'` says what we mean.
- Does `letterCount` check **both** groups? Yes.
- Do we start both answers at 0, so a code with no digits prints 0? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: every digit added to the sum, then every letter counted.

[[visual:digit-sum-dry-run]]

### What is the time complexity?

`digitSum` walks the word once and `letterCount` walks it once more. Each character needs a few comparisons, so the time complexity is `O(n)` for a code of `n` characters.

### What is the space complexity?

`O(1)` extra: two counters. The word itself is the input.

### Interesting observations

- `c - '0'` is the bridge from text to numbers. You will use it to read huge numbers that no `long` can hold.
- Two small functions are easier to test than one big loop: you can check the sum and the count separately.
- Since every character is a digit or a letter, `letterCount(s)` is also the length minus the number of digits. Counting it directly is clearer and still `O(n)`.

### Common mistakes

- Adding the code `c` instead of `c - '0'`.
- Counting every character as a letter, digits too.
- Writing `c >= '0' || c <= '9'`, which is always true.
- Checking only `'a'..'z'`, so capital letters are missed.

### Edge cases our tests check

A single `0`, a single letter, only zeros, only letters, every digit once, the ends of every group (`a`, `Z`, `0`, `9`), and codes of 100,000 characters, one of them all `9`s (sum 900,000).

### Interview follow-ups

- "Is this 10^5-digit number divisible by 3?" Add the digits with `c - '0'` and check the sum `% 3`.
- "Return the digits as a number instead." Build it with `value = value * 10 + (c - '0')`, and watch for overflow.

**Reflection links a new idea to an old one: `c - '0'` is the same "distance from the start of the group" as a letter's position, used for digits.**
