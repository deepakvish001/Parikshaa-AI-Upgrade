## Problem

**A roll number has exactly 7 characters: 2 digits, 2 capital letters, then 3 digits, like `23CS045`. For each typed string, print `VALID` or `INVALID`. Write the function `isValidRoll(s)`.**

```text
Input          Output
3              VALID
23CS045        INVALID
23cs045        INVALID
2
```

`23CS045` follows every rule. `23cs045` has small letters in the branch. `2` is far too short.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For a "rules on a string" problem, list every rule and ask which input can break each one. Each answer becomes a test.

Let's break the statement into its **key parts**:

- We get `t` **typed strings**. They are **not** promised to look like roll numbers.
- **Rule 1: length is exactly 7.**
- **Rule 2:** indexes `0` and `1` are **digits**.
- **Rule 3:** indexes `2` and `3` are **capital letters**, `A` to `Z` only.
- **Rule 4:** indexes `4`, `5` and `6` are **digits**.
- One broken rule is enough for `INVALID`.

Before any logic, let's write the shape of the code we will fill in:

```cpp
bool isDigitChar(char c);
bool isUpperChar(char c);

bool isValidRoll(const string& s) {
    // check the length first, then each of the 7 places
}
```

We don't know the body yet. But we know what goes in (one string), what comes out (true or false), and that two tiny helpers will keep each rule short.

### Questions about the strings

- Can a string be shorter than 7? **Yes**, even 1 character.
- Can it be longer than 7? **Yes**, up to 20 characters.
- Which characters can appear? **Any printable character** with code 33 to 126: digits, letters, symbols like `@` and `[`.
- Are small letters allowed in the branch? **No.**

> **Note:** "Can it be shorter?" is the question that saves us here. A string of length 1 has no index 1, 2, ... 6, so reading them would be a bug.

### Questions about the output

- One line per string: `VALID` or `INVALID`, in capitals.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
23CS045   ->  VALID
```

**Why this example?** A correct roll number. Every rule passes, so the code must reach the very end.

```text
23cs045   ->  INVALID
```

**Why this example?** The right length, and it only breaks Rule 3 with small letters. Code that accepts any letter fails here.

```text
2         ->  INVALID
```

**Why this example?** It starts like a real roll number but is 1 character long. Code that reads `s[1]` before checking the length breaks here.

Let's check `23cs045` by hand, starting from index 0:

- length is 7, so Rule 1 passes and indexes 0 to 6 exist;
- index 0: `2`, a digit, fine;
- index 1: `3`, a digit, fine;
- index 2: `c`, code 99. A capital must be between 65 and 90. **Broken.** We stop: `INVALID`.

Some observations:

- The **length check must come first**. It is the only rule that makes the other reads safe.
- After that, every place has a fixed **kind**: digit or capital.
- We can stop at the **first** broken rule.

### Brute force

One neat idea: turn the string into its "shape", `D` for a digit, `U` for a capital, `x` for anything else, and compare with `DDUUDDD`.

```python
shape = ""
for c in s:
    if "0" <= c <= "9":
        shape += "D"
    elif "A" <= c <= "Z":
        shape += "U"
    else:
        shape += "x"
valid = shape == "DDUUDDD"
```

This is correct, and it even handles the length for free, because a shape of the wrong length can never equal `DDUUDDD`. But it builds a new string and looks at all 20 characters even when the length alone already says `INVALID`.

### Optimal

Check the length, then walk the 7 places and stop early:

```python
def is_valid_roll(s):
    if len(s) != 7:
        return False
    for i in range(7):
        c = s[i]
        if i == 2 or i == 3:
            ok = is_upper(c)
        else:
            ok = is_digit(c)
        if not ok:
            return False
    return True
```

A wrong turn worth seeing: a common first try puts all rules in one long condition, characters first and length last: `d(s[0]) && d(s[1]) && ... && s.length() == 7`. On `2`, the first check passes, and the next read is `s.charAt(1)`, past the end. Java stops with `StringIndexOutOfBoundsException`. C++ reads past the end without any error, which is worse, because the result is junk. If the length check is left out completely, a string like `23CS0451` is even called `VALID`. **Lesson: the check that makes the other reads safe goes first.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `len(s) != 7` checked before any `s[i]`? Yes.
- Do indexes 2 and 3 use the capital check, and the other five the digit check? Yes.
- Is the capital check `'A'` to `'Z'` only, not "any letter"? Yes.
- In C++, do we compare `(int)s.size()` with 7? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the length check, the first broken place, and the answer.

[[visual:valid-roll-dry-run]]

### What is the time complexity?

At most 1 length check and 7 character checks per string, so `O(1)` per string and the time complexity is `O(t)` overall, besides reading the input.

### What is the space complexity?

`O(1)` extra.

### Interesting observations

- Writing `isDigitChar` and `isUpperChar` as helpers makes each rule one short line, and you can test them alone.
- Python's `isalpha()` and `isdigit()` accept more than you may want: `isalpha()` is true for small letters too. A plain range check says exactly what the rule says.
- Order matters in `&&` and `||`: they stop early, so a safe check placed first protects every check after it.

### Common mistakes

- Reading characters before checking the length.
- Never checking the length, so longer strings pass.
- Accepting small letters in the branch.
- Mixing up the places: letters at indexes 2 and 3, not 3 and 4.

### Edge cases our tests check

Short strings that start like a roll number (`2`, `23`, `23C`, `23CS04`), strings of 8 and 20 characters, one or both branch letters small, the letter `O` and `I` where digits belong, the symbols `@`, `[` and `:` next to the digit and capital ranges, and 7 letters or 7 digits.

### Interview follow-ups

- "Branches are only CS, ME, EE and CE." Check the substring at index 2 of length 2 against these four.
- "Also print which rule failed." Return a small number for each rule instead of true or false.

**Reflection links a new idea to an old one: a string check is a loop with an early exit, and the order of the checks is part of the logic, exactly like the bounds check before an array read.**
