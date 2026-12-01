## Problem

**For each entry, print `YES` if it is a 32-bit signed integer written plainly (an optional sign, then digits, no leading zeros, zero only as `0`, value from `-2147483648` to `2147483647`), else `NO`.**

```
Input:
8
120045
-2147483648
2147483648
007
-0
+42
0
12a

Output:
YES
YES
NO
NO
NO
YES
YES
NO
```

`120045`, `-2147483648`, `+42` and `0` are plain and in range. `2147483648` is 1 more than the largest 32-bit value. `007` has leading zeros, `-0` is a zero with a sign, and `12a` has a letter.

## Understand The Problem

Let's not jump to code. This is a "validate the format" problem, and the rules are the whole problem. Let's list them and see why each one is there.

An entry is accepted when **all** of these hold:

1. **Shape:** an optional sign `+` or `-`, then **1 or more digits**, and nothing else. So `-` alone, `+-5`, `5-`, `12a` and `3.5` fail.
2. **No leading zeros:** the first digit can be `0` only when the whole entry is exactly `0`. So `007`, `00` and `0123` fail.
3. **Zero has no sign:** `-0` and `+0` fail. (Rule 2 already covers this if we say "exactly `0`", meaning no sign either.)
4. **Range:** the value is from `-2147483648` to `2147483647`, both included.

Why these rules? A plainly written number has **exactly 1 way** to be written. `7`, `+7` and `007` are the same number, and the office wants 1 spelling per code, with the `+` allowed as a harmless habit. `-0` and `+0` would be a second and third way to write 0, so they are out.

**The range is not symmetric.** A 32-bit signed integer goes from `-2^31 = -2147483648` up to `2^31 - 1 = 2147483647`. The negative side has 1 more value. So `-2147483648` is accepted, but `2147483648` is not. This one fact causes a classic bug, as we will see.

Let's test the rules on a table of entries:

| entry | verdict | reason |
|---|---|---|
| `42` | YES | plain, in range |
| `+42` | YES | a plus sign is allowed |
| `0` | YES | zero written plainly |
| `-0` | NO | zero with a sign |
| `007` | NO | leading zeros |
| `-2147483648` | YES | the smallest value |
| `2147483648` | NO | 1 above the largest value |
| `+-5` | NO | 2 signs |
| `12a` | NO | a letter |
| `99999999999999999999` | NO | 20 digits, far out of range |

The output is 1 line per entry, `YES` or `NO`.

The shape of the solution, before we know it:

```
for each entry: check the shape -> check the zeros -> check the length -> only then the value against the range -> YES or NO
```

> **Note:** Write the rules as a numbered list and a table of entries before coding. Each row of the table is a test. When a rule seems to repeat another one (like "no signed zero" and "no leading zero"), decide exactly how your code covers both.

### Questions about the input

- How many entries? **From 1 to 10^5.**
- How long is an entry? **From 1 to 30 characters.** That means up to 30 digits.
- Which characters? **Printable ASCII, codes 33 to 126, no spaces.** Letters, digits, signs and punctuation can all appear.
- Can an entry be bigger than a 64-bit integer? **Yes.** A 64-bit `long long` holds at most about `9.2 · 10^18`, which has 19 digits. A 30-digit entry does not fit anywhere. **So we cannot convert first and check later.**

### Questions about the output

- Exactly 1 line per entry? **Yes,** `YES` or `NO`, in capitals.
- Is there any entry with no answer? **No.** Every entry gets a verdict.

Short questions, but the third one decides everything: the value can be too big for any integer type, so the checks on the text must come before any conversion.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** the 8 entries `120045 -2147483648 2147483648 007 -0 +42 0 12a` → `YES YES NO NO NO YES YES NO`.

**Why this example?** It has 1 entry for almost every rule: a normal value, the smallest value, a value just past the top, leading zeros, a signed zero, a plus sign, plain zero, and a letter. If our checks are in the right order, each entry is decided by exactly 1 of them.

**Example 2:** `2147483647 +0 - -2147483649 00 18446744073709551621` → `YES NO NO NO NO NO`.

**Why this example?** It tests the edges from the other side: the largest value is accepted, the value just below the smallest is not. `-` alone has a sign and no digit. And the last entry has 20 digits: it is `2^64 + 5`. A program that builds the value in 64 bits without checking the length overflows on it and gets the value 5, a wrong YES.

**Example 3:** `0 -1 +2147483647` → `YES YES YES`.

**Why this example?** All 3 are accepted. It checks that we do not reject too much: a plain `0`, a small negative, and a `+` before the largest value.

Let's start from index 0 on Example 1 and check each entry by hand, in a fixed order: shape, zeros, length, value.

- `120045`: no sign; all digits; first digit `1`; 6 digits; `120045 ≤ 2147483647`. **YES.**
- `-2147483648`: sign `-`; all digits after it; first digit `2`; 10 digits; the value `2147483648` is compared with the **negative** limit `2147483648`: equal, so it is allowed. **YES.**
- `2147483648`: no sign; all digits; 10 digits; `2147483648 > 2147483647`. **NO.**
- `007`: all digits, but the first digit is `0` and there are more digits after it. **NO.**
- `-0`: 1 digit, `0`, but there is a sign. **NO.**
- `+42`: sign `+`; digits `42`; fine. **YES.**
- `0`: exactly `0`. **YES.**
- `12a`: `a` is not a digit. **NO.**

Observations:

- **Most rules are about characters only.** Shape and zeros can be checked without computing any value.
- **A number with no leading zero and 11 or more digits is at least `10^10`,** which is far above `2^31`. So "more than 10 digits" is always `NO`, and we never need to build a big value.
- **With at most 10 digits, the value is below `10^10`,** which fits easily in 64 bits. Then a plain comparison is safe.
- **The 2 sides have different limits:** `2147483648` for a minus sign, `2147483647` otherwise.
- **The order of the checks matters.** If we computed the value before checking the characters, `12a` would need a special case; if we computed it before checking the length, a 30-digit entry would overflow. Each check makes the next one safe.

### Brute force

The most direct idea uses tools that never overflow. Describe the shape with a regular expression and compare the value with Python's big integers:

```
for each entry e:
    shape_ok = e fully matches  0  or  [+-]?[1-9][0-9]*
    print YES if shape_ok and -2^31 <= int(e) <= 2^31 - 1, else NO
```

The pattern says: either exactly `0`, or an optional sign, a first digit from 1 to 9, and any digits after it. That rules out leading zeros and signed zeros in one go. Python's `int` can hold a 30-digit number exactly, so the range check is a plain comparison. This is our `brute.py`, and it is correct.

Is it slow? No: each entry costs about its own length, so the whole input is about `7 · 10^5` character steps. The trouble is not speed. It is that this solution **leans on 2 tools most languages do not give you**: a full-match regular expression and integers with no size limit. In C++ or Java, the natural "convert and compare" step overflows or throws on long entries. So let's write the check by hand, in an order that never needs a big number.

> **Note:** When an input can be bigger than every integer type, "convert, then check" is not an option. Check the text until you know the value is small, and only then convert.

### Optimal

Check in this order, and stop at the first rule that fails:

```
valid(e):
    sign = e[0] if e[0] is '+' or '-' else none
    d = the part of e after the sign
    if d is empty: NO
    if some character of d is not a digit: NO
    if d[0] == '0' and (length of d > 1 or there is a sign): NO
    if length of d > 10: NO
    value = number(d)                      // at most 10 digits: fits in 64 bits
    limit = 2147483648 if sign is '-' else 2147483647
    YES if value <= limit else NO
```

**Why is it correct?** The first 2 checks accept exactly "optional sign, then 1 or more digits". The third check accepts a leading `0` only when the digits are exactly `0` and there is no sign, which is the "no leading zeros, zero only as `0`" rule. After that, the digits have no leading zero, so a string of 11 or more digits is at least `10^10`, out of range: the fourth check is safe. Finally, with at most 10 digits, `value` is exact in 64 bits, and comparing it with the limit of its sign is exactly the range rule, `-2147483648 ≤ x ≤ 2147483647`.

Now the tempting wrong turns. Each one passes most entries and fails on 1 rule.

**Wrong turn 1, Java: "if `Integer.parseInt` accepts it, it is valid".** `parseInt` rejects letters and overflow, so it looks perfect. **But this gives the wrong answer!** `Integer.parseInt("-0")` returns 0, `parseInt("+0")` returns 0, and `parseInt("007")` returns 7, with no error. Example 1 already catches it at `007` and `-0`. The lesson from the chapter: a converter answers "what number is this?", not "is this written plainly?".

**Wrong turn 2: the same limit for both signs.** Check the format well, then ask "is the size at most `2147483647`?". It is wrong for exactly 1 value: `-2147483648`, whose size is `2147483648`. Many people write `abs(value) <= INT_MAX` without thinking that the 2 sides differ. In C and C++, `abs(INT_MIN)` even overflows. Use 2 limits.

**Wrong turn 3: the pattern `[+-]?(0|[1-9][0-9]*)`.** It looks like the brute force pattern, but the optional sign stands in front of **both** choices, so `-0` and `+0` match. The sign must belong only to the non-zero choice: `0|[+-]?[1-9][0-9]*`.

**Wrong turn 4, C++: build the value first, check the length never.** `v = v * 10 + digit` over all digits, then compare. For 20 digits `long long` overflows, which is **undefined behaviour** in C++. In practice the value wraps around modulo `2^64`, and `18446744073709551621`, which is `2^64 + 5`, comes out as 5. The program prints YES for a 20-digit number. Example 2 catches it. In Java the same code is defined (it wraps) but just as wrong.

**Wrong turn 5, C++: `stoi` inside try/catch.** It throws `out_of_range` for big values, which is good, but like `stoll` it reads `12a` as 12 and accepts it, and it also accepts `-0`, `+0` and `007`. A converter is never a validator.

> **Note:** The 32-bit range is `-2^31` to `2^31 - 1`. The negative side is 1 longer. Every time you check a range with `abs`, ask: what happens to the smallest value?

**C++: check the text, then 10 digits at most in `long long`.**

```cpp
string whyNot(const string& tok) {
    bool hasSign = tok[0] == '+' || tok[0] == '-';
    string digits = tok.substr(hasSign ? 1 : 0);
    if (digits.empty()) return "no digit after the sign";
    for (char ch : digits)
        if (ch < '0' || ch > '9') return "a character that is not a digit";
    if (digits[0] == '0' && (digits.size() > 1 || hasSign)) return "a leading zero or a signed zero";
    if (digits.size() > 10) return "more than 10 digits";
    long long value = 0;
    for (char ch : digits) value = value * 10 + (ch - '0');
    long long limit = (tok[0] == '-') ? 2147483648LL : 2147483647LL;
    if (value > limit) return "outside the 32-bit range";
    return "";
}
```

The function returns the reason for a `NO`, or an empty string for a `YES`. That makes it easy to test: for each row of our table we can see which rule fired.

**Java: the same, and `Long.parseLong` is safe after the length check.**

```java
static String whyNot(String tok) {
    boolean hasSign = tok.charAt(0) == '+' || tok.charAt(0) == '-';
    String digits = tok.substring(hasSign ? 1 : 0);
    if (digits.isEmpty()) return "no digit after the sign";
    for (int i = 0; i < digits.length(); i++) {
        char ch = digits.charAt(i);
        if (ch < '0' || ch > '9') return "a character that is not a digit";
    }
    if (digits.charAt(0) == '0' && (digits.length() > 1 || hasSign)) return "a leading zero or a signed zero";
    if (digits.length() > 10) return "more than 10 digits";
    long value = Long.parseLong(digits);
    long limit = (tok.charAt(0) == '-') ? 2147483648L : 2147483647L;
    if (value > limit) return "outside the 32-bit range";
    return "";
}
```

Here `Long.parseLong` is used only on at most 10 digits that we have already checked, so it cannot throw and cannot overflow. Using a converter is fine **after** validation.

## Writing The Solution

If the order of checks is clear, this part is short. Sanity checks first:

- Is a sign accepted only at index 0, and at most 1 of them?
- Is an entry that is only a sign rejected?
- Is every character after the sign checked to be a digit?
- Is a leading `0` allowed only for the entry `0`, with no sign?
- Is the length checked before any value is built?
- Is the limit `2147483648` for a minus sign and `2147483647` otherwise?
- Is the output built once, since there can be 10^5 lines?

[[code-tabs]]

All 5 programs follow the same order of checks. Python returns a reason string, like the C++ and Java versions, which the visual below shows. C uses `scanf("%63s")` with a buffer large enough for 30 characters and works on the raw characters. JavaScript uses a small regular expression only to check "all digits", then the same zero, length and limit checks; with at most 10 digits, a JavaScript number is exact.

## Testing / Reflection

Let's run the code on Example 1 and watch each entry get its verdict and its reason.

[[visual:ration-code-dry-run]]

4 entries pass all the checks. The other 4 each stop at 1 rule: the range for `2147483648`, the zeros for `007` and `-0`, and the digits for `12a`.

**Time complexity:** O(total length). Each entry is scanned a constant number of times, and building the value touches at most 10 digits. For `7 · 10^5` characters that is a few million steps at most.

**Space complexity:** O(1) extra per entry, plus the output.

Interesting observations:

- **Validate the text before you convert it.** The value can be too big for every type, and converters accept spellings the format forbids.
- **"More than 10 digits" is a free range check,** once leading zeros are ruled out.
- **The 32-bit range is asymmetric.** `-2147483648` is valid, `2147483648` is not.
- **Zero is special.** It is the only number whose first digit may be `0`, and the only one that may not have a sign.
- **Returning a reason instead of a boolean** makes the checker easy to test and to explain.

How we tested it:

- The brute force, a full-match pattern plus Python's big integers, checked every small test.
- `-0`, `+0`, `00`, `007` and `-0123` catch `Integer.parseInt` and the pattern with the sign in front of `0`.
- `-2147483648` catches a single limit for both signs.
- Values within 60 of all 4 edges, with and without a plus sign.
- Entries of 20 to 30 digits that equal `m · 2^64 + v` catch a value built without a length check (they wrap to `v`).
- Signs alone, 2 signs, letters, dots, commas, underscores and exponents.
- 10^5 valid entries of every length from 1 to 10 digits, and a test where every answer is `NO`.

Common mistakes:

- Letting `parseInt`, `stoi` or `atoi` decide.
- Using `abs(value) <= 2147483647`.
- Building the value before checking the length.
- Allowing a sign before `0`, or forgetting that `0` itself is valid.
- Accepting an entry that is only a sign.
- Printing `Yes` or `yes` instead of `YES`.

Related problems in this chapter: `ledger-line-number-sum` (a looser rule: leading zeros and `-0` count, and we add the values), `meter-reading-parser` (read a number from the front of a line and clamp it to the 32-bit range instead of rejecting it), and `app-version-compare` (numbers too long for any type, compared as strings after removing leading zeros).

Interview follow-ups:

- **What if the field were 64-bit?** The same order works with a 19-digit cutoff and the limits `9223372036854775808` and `9223372036854775807`. But the negative limit itself does not fit in a signed 64-bit variable, so building the value and comparing is no longer safe. Compare the digit string with the limit string instead: if the lengths differ, the shorter one is smaller; if they are equal, plain string comparison gives the same order as the numbers.
- **What if leading zeros were allowed?** Strip them first, keep at least 1 digit, then apply the length and range checks to what is left.
- **What if out-of-range values should be clamped instead of rejected?** That is the classic "string to integer" parser: `meter-reading-parser`.
- **How do you check the range without any 64-bit type?** Compare strings: a 10-digit string is in range when it is at most `"2147483647"` (or `"2147483648"` for a minus sign), using plain string comparison, since both have the same length.
- **What if the office also wants to reject duplicate codes?** Put each accepted value in a hash set and answer `NO` for a value already seen.

**Revision card:** shape (1 optional sign, at least 1 digit, only digits), zeros (first digit `0` only for the entry `0`), length (more than 10 digits = `NO`), then the value in 64 bits against `2147483648` for `-` or `2147483647` otherwise; O(length) per entry.

**When the input can be bigger than any type, let the text speak first: check the characters, the zeros and the length, and convert only what is already known to be small.**
