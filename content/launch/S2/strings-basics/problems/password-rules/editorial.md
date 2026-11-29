## Problem

**For each password, print `STRONG` if it keeps all five rules (length at least 8, a capital, a small letter, a digit, one of `!@#$%^&*`). Otherwise print the first rule it breaks. Write the function `checkPassword(p)`.**

```text
Input           Output
4               STRONG
Chai@2026       SHORT
abc1A!          NO_UPPER
password        NO_SPECIAL
PASS1234word
```

`Chai@2026` has everything. `abc1A!` is only 6 characters long. `password` breaks three rules, but only the first one, `NO_UPPER`, is printed. `PASS1234word` has no special symbol.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. When there are several rules, ask two things: what exactly counts for each rule, and what to report when more than one rule fails.

Let's break the statement into its **key parts**:

- We get `t` **passwords**, one per line, with no spaces inside.
- There are **five rules**, in a **fixed order**: length, capital, small, digit, special.
- If all hold, the answer is `STRONG`. If not, the answer is the **first** rule that fails. Only one word per password.
- **Special** means exactly the 8 symbols `!@#$%^&*`. The symbols `-`, `_` and `.` can appear, but they do **not** count.
- "At least 8" means `8` is enough.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string checkPassword(const string& p) {
    // learn what kinds of characters p has,
    // then check the rules in order and return the first that fails
}
```

We don't know the body yet. But we know what goes in (one password), what comes out (one of six words), and that the order of the rules matters.

### Questions about the passwords

- Can a password be empty? **No**. It has at least 1 character.
- How long can it be? **Up to 30 characters.**
- Which characters can appear? **Letters, digits, `!@#$%^&*` and `-_.`.** No spaces.
- Can one character count for two rules? **No.** Each character is a capital, a small letter, a digit, a special symbol, or none of these.

> **Note:** The question "what exactly counts as special?" is the one people skip. If you treat every non-letter, non-digit as special, `Raju_123.go` looks strong, and it is not.

### Questions about the output

- One word per line, in capitals with the underscore: `NO_UPPER`, not `No upper`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
Chai@2026   ->  STRONG
```

**Why this example?** The happy path: every rule holds. It tells us what a full check looks like.

```text
password    ->  NO_UPPER
```

**Why this example?** It breaks **three** rules: no capital, no digit, no special. The answer must be the first of them. This is the case that decides the design.

```text
My#Pass1    ->  STRONG
```

**Why this example?** Its length is exactly 8. It tests the boundary of the length rule: `8` passes.

We will hand run `password`, because it breaks several rules at once.

Some observations:

- The length is known at once: `n = p.size()`.
- The other four rules each ask "is there **at least one** character of this kind?". One pass over the password can answer all four.
- Once we know the four answers, the rules are simple checks in a fixed order.

### Brute force

The direct idea: check each rule on its own, one pass per rule, and stop at the first rule that fails.

```python
def check_password(p):
    if len(p) < 8:
        return "SHORT"
    if not any("A" <= c <= "Z" for c in p):
        return "NO_UPPER"
    if not any("a" <= c <= "z" for c in p):
        return "NO_LOWER"
    if not any("0" <= c <= "9" for c in p):
        return "NO_DIGIT"
    if not any(c in "!@#$%^&*" for c in p):
        return "NO_SPECIAL"
    return "STRONG"
```

This is correct, and the early `return` gives the first failing rule for free. It just walks the same password up to four times.

### Optimal

Let's walk the password **once** and remember four true/false facts, called **flags**: `hasUpper`, `hasLower`, `hasDigit`, `hasSpecial`. All start as false. Each character sets the one flag it belongs to.

```python
def check_password(p):
    n = len(p)
    has_upper = has_lower = has_digit = has_special = False
    for ch in p:
        if "A" <= ch <= "Z":
            has_upper = True
        elif "a" <= ch <= "z":
            has_lower = True
        elif "0" <= ch <= "9":
            has_digit = True
        elif is_special(ch):
            has_special = True
    if n < 8:
        return "SHORT"
    if not has_upper:
        return "NO_UPPER"
    if not has_lower:
        return "NO_LOWER"
    if not has_digit:
        return "NO_DIGIT"
    if not has_special:
        return "NO_SPECIAL"
    return "STRONG"
```

`is_special` loops over the 8 symbols of `"!@#$%^&*"` and says true if one of them equals `ch`.

Let's run it by hand on `password`, from index 0:

- `p`, `a`, `s`, `s`, `w`, `o`, `r`, `d`: every one is a small letter, so only `has_lower` becomes true.
- After the loop: `n = 8`, `has_upper = False`, `has_lower = True`, `has_digit = False`, `has_special = False`.
- `n < 8`? `8 < 8` is false, so not `SHORT`.
- `not has_upper`? True. Return `NO_UPPER`. The checks for digit and special never run.

> **Note:** `return` inside a function stops it at once. That is why a chain of `if ... return` gives the **first** failing rule with no extra work.

A wrong turn worth seeing: "check every rule, and set `answer` each time one fails". On `password` the answer becomes `NO_UPPER`, then `NO_DIGIT`, then `NO_SPECIAL`, and the last one stays. **Lesson: when the first match matters, stop at it. Do not let later checks overwrite it.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the length rule `n < 8` for `SHORT`, so that `8` passes?
- Do the four flags start as false, and does each character set at most one?
- Does `isSpecial` compare with exactly the 8 symbols, and not with `-`, `_` or `.`?
- Are the rules checked in the order of the statement?

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the flags after the pass, and the word each password gets.

[[visual:password-dry-run]]

### What is the time complexity?

One pass over the password, with `O(1)` work for each character (`isSpecial` looks at 8 symbols at most), so one password costs `O(n)`. The time complexity over all passwords is `O(total length)`.

### What is the space complexity?

`O(1)` extra: four flags and the length.

### Interesting observations

- "Is there at least one?" is a flag that starts false and turns true. It never turns back.
- Collecting facts first and deciding later keeps the rule order in one clear place.
- The order of the `if` checks **is** the specification. Swapping two lines changes the answer.

### Common mistakes

- Writing `n > 8` or `n <= 8` for the length rule, so a password of exactly 8 is called `SHORT`.
- Reporting the last failing rule instead of the first.
- Treating `-`, `_` and `.` as special symbols.
- Printing `No_Upper` or other spellings: the judge compares exactly.

### Edge cases our tests check

Lengths 1, 7, 8 and 30, passwords of only one kind of character, passwords made only of `-`, `_` and `.`, all 8 special symbols, passwords that break every rule, and 10,000 passwords in one test.

### Interview follow-ups

- "Report all the rules that fail, not just the first." Keep the flags; print every rule whose check fails, in order.
- "Add a rule: no character three times in a row." Compare `p[i]` with `p[i − 1]` and `p[i − 2]` while you walk.

**Reflection links a new idea to an old one: a flag is a counter that only cares whether the count is zero, so this is the "count how many of a kind" idea from arrays, made smaller.**
