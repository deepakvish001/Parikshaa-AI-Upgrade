## Problem

**Each coach code is a class part (`S`, `B`, `A`, `H` or the two letters `GN`) followed by an optional number from 1 to 99. For each code, print the class name and the coach number, or 0 when there is no number.**

```text
Input          Output
6              SLEEPER 12
S12            AC3 3
B3             GENERAL 0
GN             AC2 1
A1             FIRST 2
H2             GENERAL 4
GN4
```

`S12` has a two-digit number. `GN` has no number at all, so its number is 0. `GN4` has a two-letter class part and then the digit 4.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a revision problem, so the statement does not name the tool. Picking the tool is part of the work. Here the clue is "a number written inside a string".

Let's break the statement into its **key parts**:

- Each code has **two parts**: the class part, then the digits.
- The class part is **one letter**, except `GN`, which is **two letters**.
- The number part can have **two digits**, **one digit** or **none**.
- We print the **name** of the class and the number as a normal integer, with **0** when there are no digits.

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read t
    // for each code:
    //     find where the class part ends: 2 for GN, 1 otherwise
    //     turn the class part into its name
    //     turn the digits after it into a number (0 if there are none)
    //     print "name number"
    return 0;
}
```

### Questions about the input

- Can a code have spaces inside? **No**. Each code is one word, so we can read it with `cin >> code` or `in.next()`.
- Which letters can start a code? **Only S, B, A, H and G**, and G always comes as `GN`.
- Can the number have a leading zero, like `S05`? **No**. It is 1 to 99 written normally.
- Can a code have no number? **Yes**. Then the number is 0.

### Questions about the output

- One line per code: the name, one space, the number.
- Is the number printed with leading zeros? **No**. `B3` prints `AC3 3`.

## Coming Up With The Solution

Let's look at a few examples first.

```text
B3    ->  AC3 3
```

**Why this example?** The plain case: one letter, one digit.

```text
S12   ->  SLEEPER 12
```

**Why this example?** Two digits. If we read only the character after the letter, we get 1 instead of 12.

```text
GN    ->  GENERAL 0
GN4   ->  GENERAL 4
```

**Why this example?** The two-letter class. If we treat G as the class and start the number at index 1, the "number" begins with the letter N. And `GN` alone has nothing after the class part at all.

Some observations:

- The only question about the class part is its **length**: 2 when the code starts with `G`, else 1. Call it `start`: the index where the digits begin.
- Everything from `start` to the end is digits. There may be none.
- A string of digits becomes a number with the old loop: `num = num * 10 + (c − '0')`. If the loop runs zero times, `num` stays 0. That is exactly the rule for a missing number.

### Brute force

There are only 5 classes and 100 possible numbers (none, or 1 to 99). So we could build every possible code and compare our code with each one:

```python
for part, name in names:
    for num in range(0, 100):
        if code == part + (str(num) if num > 0 else ""):
            out.append(name + " " + str(num))
```

This is correct, and it never has to think about where the number starts. But it does 500 string comparisons per code, and it only works because the list of codes is tiny.

### Optimal

Look at the code once, from the left:

1. `start = 2` if `code[0]` is `G`, else `start = 1`.
2. The class name comes from `code[0]` alone, because each first letter means one class.
3. `num = 0`, then for every character from `start` to the end: `num = num * 10 + (c − '0')`.

Let's run it by hand on the first sample, starting from code 0:

- `S12`: `start = 1`, the class is `SLEEPER`. Digits `1`, `2`: `num = 1`, then `num = 12`. Print `SLEEPER 12`.
- `B3`: `start = 1`, `AC3`, `num = 3`.
- `GN`: `start = 2`, `GENERAL`. The code has length 2, so the loop does not run and `num = 0`.
- `A1`: `AC2 1`. `H2`: `FIRST 2`.
- `GN4`: `start = 2`, `GENERAL`, one digit, `num = 4`.

> **Note:** In C++, `stoi("")` does not return 0. It throws an error and the program stops. If you use `stoi` or `Integer.parseInt`, check first that there is at least one digit. The digit loop needs no check.

A wrong turn worth seeing: a quick first try is `num = code[start] − '0'`, one character after the class. It passes `B3`, `A1` and `GN4`, so the first test may even look fine. Then `S12` prints `SLEEPER 1`, and `GN` reads past the end of the string. **Lesson: a number in a string can have any count of digits, including zero. Loop over all of them.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `start` 2 only for `GN`? Yes, only codes starting with `G`.
- Does the digit loop start at `start` and stop at the end of the code? Yes.
- Does a code with no digits give 0 without any special case? Yes, `num` starts at 0.
- Do we print with `'\n'` and one buffer, not `endl` per line? Yes, `t` can be 50,000.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each code, its class name and its number.

[[visual:train-coach-codes-dry-run]]

### What is the time complexity?

Each code has at most 4 characters, so it is `O(1)` per code and the time complexity is `O(t)` overall.

### What is the space complexity?

`O(1)` extra per code, plus the output text, which is `O(t)` characters.

### Interesting observations

- The whole problem is "where does the number start?". Once `start` is right, the rest is the digit loop from the characters chapter.
- Starting `num` at 0 handles the missing number for free.
- Only the first letter is needed to name the class, because no two classes start with the same letter.

### Common mistakes

- Reading only one digit.
- Treating `GN` as the class `G` and then the number `N4`.
- Calling `stoi` or `parseInt` on an empty string.
- Printing the digits as text with a leading zero or forgetting the 0 for no number.

### Edge cases our tests check

Codes with no number for every class, `GN` with one and two digits, two-digit numbers ending in 0 (`B10`, `GN90`), the largest number 99, a single code, and 50,000 codes.

### Interview follow-ups

- "What if a class could be any group of capital letters, like `SL` or `2A`?" Find the first digit with a loop, and look the letters up in a table of names.
- "What if the number could be up to `10^18`?" Use `long long` / `long` for `num`; the loop stays the same.

**Reflection links a new idea to an old one: a number hidden in a string is read with the same `num * 10 + digit` loop we used for the digits of a big number.**
