## Problem

**Each line mixes words and whole numbers, separated by single spaces. A word is a number only if every character is a digit. For each line, print the sum of its numbers (64-bit). Write the function `lineTotal(line)`.**

```text
Input                                            Output
3                                                290
paid 250 for milk and 40 for room b12            69
bus 21 took 45 min and 3 stops on the 2nd day    0
no amount here
```

Line 1: `250 + 40 = 290`; `b12` is a room code, not a number. Line 2: `21 + 45 + 3 = 69`; `2nd` is not a number. Line 3 has no numbers, so `0`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. When words and numbers are mixed, the key question is "what exactly counts as a number?". Here the answer is strict: every character a digit.

Let's break the statement into its **key parts**:

- We read `t`, then **`t` whole lines**.
- Each line is **words separated by single spaces**.
- A word is a **number only if all its characters are digits**. `b12`, `2nd` and `x9y` are not numbers.
- We print **one sum per line**. No numbers means **`0`**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long lineTotal(const string& line) {
    // split the line into words
    // add the words that are all digits
}
```

We also want a small helper, `isNumber(w)`, that answers one yes/no question about one word.

### Questions about the input

- How are the words separated? **By single spaces.** No space at the start or the end.
- Can a line have no numbers? **Yes**. The sum is `0`.
- Can a number be `0`? **Yes**. It adds nothing, but it is a number.
- How big is one number? **Up to `10^12`.** That is already bigger than an `int`.
- How many words in a line? **Up to `10000`.** So the sum can reach `10^16`.

> **Note:** Two sizes matter here. One number needs 64 bits to read (`stoll`, `Long.parseLong`), and the sum needs 64 bits to hold (`long long`, `long`). Getting only one of them right is still wrong.

### Questions about the output

- One line per input line, in order.
- Only the sum, with no other text.

## Coming Up With The Solution

Let's look at a few examples first.

```text
room b12 has 4 beds   ->  4
```

**Why this example?** It has one real number and one word with digits inside. Only `4` counts.

```text
x9y 12b 9             ->  9
```

**Why this example?** Digits at the start, in the middle and at the end of words. Only the last word is all digits.

```text
fees 1000000000000 and 1000000000000 then 0 for x9y and 7  ->  2000000000007
```

**Why this example?** The biggest numbers, a `0`, and a sum far above `2147483647`. It checks both 64-bit sizes.

Some observations:

- We must look at **whole words**, not at single digits. So the first step is **splitting the line**.
- Deciding "is this word a number?" is a loop over its characters: **if any character is not a digit, the answer is no**.
- After that, the converter is safe: `stoll` only ever sees words made of digits.

### Brute force

Walk the line one character at a time. Collect characters into `word` until a space. At each space (and at the end of the line), check if `word` is all digits; if so, build its value with `value = value * 10 + digit` and add it.

This is correct, but we are rebuilding by hand what `stringstream`, `StringTokenizer` and `stoll` already do, and we must remember the last word, which has no space after it.

### Optimal

Split with the tools, test each word, and convert:

```python
def line_total(line):
    total = 0
    for w in line.split():
        if is_number(w):
            total += int(w)
    return total
```

In C++, `stringstream ss(line); while (ss >> w)` gives the words, and `stoll(w)` converts. In Java, a `StringTokenizer` gives the words, and `Long.parseLong(w)` converts.

Let's run it by hand on `paid 250 for milk and 40 for room b12`, starting from the first word:

- `paid`: has letters, skip. `total = 0`.
- `250`: all digits, add. `total = 250`.
- `for`, `milk`, `and`: skip.
- `40`: all digits, add. `total = 290`.
- `for`, `room`: skip.
- `b12`: `b` is not a digit, skip. `total = 290`.

The answer is `290`.

> **Note:** In C++ the input starts with `t` on its own line. After `cin >> t`, eat the rest of that line with one `getline` before reading the first real line, or the first line you get is empty.

A wrong turn worth seeing: a learner looks for digits instead of words. They scan the line and add every run of digits they find. On `room b12 has 4 beds` this adds `12 + 4 = 16`. **Lesson: first decide what the unit is (here a whole word), then test the unit. Looking at pieces of the unit gives answers to a different question.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `total` a `long long` / `long`? Yes.
- Do we convert with `stoll` / `Long.parseLong`, not the `int` versions? Yes.
- Does `isNumber` say no to `b12`, `12b` and `x9y`? Yes, each has a letter.
- Did C++ eat the end of the first line? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in deciding what counts as a number.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each number that is added and each line's sum.

[[visual:sum-numbers-dry-run]]

### What is the time complexity?

Each character of the input is looked at a few times (split, test, convert), so the time complexity is `O(total input length)`.

### What is the space complexity?

`O(length of one line)` for the line and its current word, plus the output.

### Interesting observations

- Test first, convert second. The converter never sees a word like `b12`, so it never throws an error.
- `isNumber` is a "check every element" loop: return false on the first bad character, return true only after all pass.
- The same split-and-test pattern works for many line problems: count the words that are numbers, find the biggest number, and so on.

### Common mistakes

- Adding digits found inside words like `b12`.
- Keeping the sum in an `int`.
- Converting with `Integer.parseInt` or `stoi`, which fail for `10^12`.
- In C++, forgetting to eat the end of the first line.

### Edge cases our tests check

Lines with no numbers, lines with only `0`, words with digits at the start, middle and end, numbers of `10^12`, lines of 10000 words, and sums far above 32 bits.

### Interview follow-ups

- "What if negative numbers like `-40` can appear?" Allow one `-` at the start of a number, followed by at least one digit.
- "Print the numbers too, joined by `+`." Collect them while adding, and join them with a separator at the end.

**Reflection links a new idea to an old one: `isNumber` is the same "every character passes" loop we wrote to check digit words in the characters chapter, now used to guard a converter.**
