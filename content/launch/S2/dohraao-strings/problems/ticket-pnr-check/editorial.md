## Problem

**For each string, check three rules in a fixed order: length 10, all digits, and last digit = (sum of the first 9 digits) % 10. Print `VALID`, or the name of the first rule that fails.**

```text
Input          Output
5              VALID
1234567895     LENGTH
123456789      NOT_DIGITS
12345A7895     CHECKSUM
1234567890     VALID
4400000008
```

`123456789` has only 9 characters. `12345A7895` has a letter. `1234567890` has the right shape, but `45 % 10 = 5`, not `0`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a revision problem, so the statement does not name the tool. "Checked in this order" is the key phrase: the order of the checks is part of the answer, and it also keeps the code safe.

Let's break the statement into its **key parts**:

- We get `t` **strings**, one per line, with no spaces inside.
- There are **three rules**, and we must check them **in order**: `LENGTH`, then `NOT_DIGITS`, then `CHECKSUM`.
- We print **only the first rule that fails**, or `VALID`.
- The checksum uses the **first 9 digits** only. The 10th digit is what we compare with.

We write the whole program ourselves, so let's write its shape first:

```cpp
string checkPnr(const string& s) {
    // rule 1: is the length 10?
    // rule 2: is every character a digit?
    // rule 3: sum of the first 9 digits, % 10, equal to the last digit?
    return "VALID";
}
```

### Questions about the input

- Can a string be shorter than 10? **Yes**, even 1 character.
- Can it be longer? **Yes**, up to 20.
- Can it have letters or symbols? **Yes**, like `O` instead of `0` or a `-`.
- Can it have spaces inside? **No**. So `cin >> s` and `next()` read one PNR each.

### Questions about the output

- One word per string: `VALID`, `LENGTH`, `NOT_DIGITS` or `CHECKSUM`.
- When several rules fail, only the first one counts.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1234567895    ->  VALID
```

**Why this example?** It is the plain valid case. `1 + 2 + ... + 9 = 45`, `45 % 10 = 5`, and the last digit is `5`.

```text
PNR-12345678  ->  LENGTH
```

**Why this example?** It breaks two rules: it has 12 characters and it has letters. The order says `LENGTH` wins.

```text
123456789     ->  LENGTH
```

**Why this example?** Only 9 characters. If we look at index `9` before checking the length, we read past the end of the string.

Some observations:

- Each rule needs the one before it. The digit check needs 10 characters to look at. The checksum needs 10 digits to add.
- So the order is not only a rule of the statement. It is also what makes the code **safe**: once the length is 10, `s[9]` exists.
- A digit's value is `c − '0'`, the same trick as in the characters chapter.

### Brute force

The most direct idea: test every rule for every string, collect the names of the rules that fail, and print the first name in the list.

```python
failed = []
if len(s) != 10:
    failed.append("LENGTH")
if not all(c in "0123456789" for c in s):
    failed.append("NOT_DIGITS")
if len(s) == 10 and all(c in "0123456789" for c in s):
    if sum(int(c) for c in s[:9]) % 10 != int(s[9]):
        failed.append("CHECKSUM")
print(failed[0] if failed else "VALID")
```

This is correct, but look at the third rule: we had to repeat the first two checks inside it, just to make `s[9]` safe. That repetition is a sign that the rules want to be checked one after another, with an early `return`.

### Optimal

Check the rules in order and **return as soon as one fails**. Let's run it by hand on the first sample, starting from string 0:

- `1234567895`: length 10, all digits. `total = 1+2+3+4+5+6+7+8+9 = 45`. `45 % 10 = 5`, last digit `5`. `VALID`.
- `123456789`: length 9. `LENGTH`. We stop here and never touch index 9.
- `12345A7895`: length 10. Index 5 is `A`. `NOT_DIGITS`.
- `1234567890`: length 10, all digits. `total = 45`, `45 % 10 = 5`, last digit `0`. `CHECKSUM`.
- `4400000008`: `total = 4 + 4 = 8`, `8 % 10 = 8`, last digit `8`. `VALID`.

All five match the expected output.

> **Note:** In Java, `s.charAt(9)` on a 9-character string throws `StringIndexOutOfBoundsException` and the program stops. In C++, `s[9]` on a short string reads memory past the end: no error message, just a wrong or random answer. Check the length first, always.

A wrong turn worth seeing: "the checksum is about all the digits" sounds natural, so some people add all 10. For `1234567895` that gives `50`, `50 % 10 = 0`, not `5`, and a valid PNR is rejected. **Lesson: copy the exact range from the statement, here "the first 9", into the loop bound: `k < 9`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the length checked before any `s[i]`? Yes, it is the first line of the function.
- Is a digit tested with `'0' <= c <= '9'`, and its value taken as `c − '0'`? Yes.
- Does the sum loop stop at `k < 9`? Yes.
- Do we collect the answers in one string and print once? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: the checksum where it is reached, and each verdict.

[[visual:ticket-pnr-check-dry-run]]

### What is the time complexity?

Each string has at most 20 characters, and each rule looks at each character at most once, so one string is `O(L)` and the time complexity is `O(t · L)` overall, with `L ≤ 20`.

### What is the space complexity?

`O(L)` for one string, and `O(t)` for the output.

### Interesting observations

- An early `return` turns "check in this order" into code directly. Each `return` ends the checks.
- The order of the checks guards the indices. This is the "check the length before `s[0]`" habit from the strings basics chapter.
- The brute force had to repeat checks to stay safe; the ordered version did not.

### Common mistakes

- Checking digits before the length, which crashes in Java and gives random answers in C++.
- Adding all 10 digits for the checksum.
- Treating the letter `O` as the digit `0`.
- Printing every failed rule instead of only the first.

### Edge cases our tests check

Strings of length 1, 9, 11 and 20, long strings with a letter near the start, `O` in place of `0`, symbols like `-` and `/`, valid PNRs whose last digit is `0`, all-zero PNRs, and `2·10^4` strings in one test.

### Interview follow-ups

- "What if the PNR could have dashes, like `123-456-7895`?" Remove the dashes first, then run the same checks. Ask whether a dash in another place is allowed.
- "What if you had to print every rule that fails?" Then the checks after a failure must still be safe, so guard each one, like the brute force does.

**Reflection links a new idea to an old one: the order of the checks is the same "length first" habit that keeps `s[0]` safe, now with three rules instead of one.**
