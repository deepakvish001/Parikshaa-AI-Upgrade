## Problem

**How do you sort the fields of a long tape into seven kinds and add up the numbers, without being fooled by the character tests?**

```text
Input                      Output
560001;-40;NDLS;Mail;S7;   EMPTY 1
                           PIN 1
                           NUMBER 1
                           STATION 1
                           WORD 1
                           CODE 1
                           JUNK 0
                           SUM -40
```

The first tape ends in `;`, so it has an empty last field. `560001` is a PIN and is not added, `-40` is a number, `NDLS` a station, `Mail` a word and `S7` a code.

## Understand The Problem

- The order of the rules decides: a PIN also looks like a number.
- A `;` at either end makes an empty field.

> **Note:** `int` is more generous than the rule, because it accepts `+8` and `1_000`.

## Coming Up With The Solution

### Example 1: a mixed tape

Take `-7;R2;TO;_`. The field `-7` is not all digits, but after its one `-` it is, so it is a NUMBER and adds -7. `R2` passes `isupper`, but it is not all letters, so it is a CODE. `TO` is two capital letters, a STATION. `_` fails every test and is JUNK.

**Why this example?** two fields look like something they are not.

### Brute force

Walk the tape one character at a time and keep what the current field contains, then judge it at each `;`. It is linear and correct, but much longer than using the methods that Python already has.

### Optimal

`split(";")` cuts the whole tape once, in time proportional to its length, and keeps the empty fields. For each field test emptiness first, then the PIN, then a number, where one leading `-` is skipped with the slice `f[1:]`. A station needs `isalpha` and `isupper` together. After that `isalpha` gives words and `isalnum` gives codes.

## Writing The Solution

Read the input, call `read_tape`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: taking the first field off with `partition` and keeping the rest in a variable. Each step copies the rest, so a tape of many short fields takes quadratic time.

**Split once, test in order, and know what each `is...` method ignores.**
