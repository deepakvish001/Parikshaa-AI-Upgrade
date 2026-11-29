## Problem

**Pooja helps her father at Lakshmi Kirana Store. Every shelf gets a small price tag in the shop's style: the item name, a colon, then `Rs.`, the price and `/-` at the end. Given an item name and its price, print the tag.**

```text
Input:  Sugar 45
Output: Sugar: Rs. 45/-
```

The word and the number come from the input. Every other character is fixed text.

## Understand The Problem

In this problem the trap is small marks: a colon, a dot and a slash. Each one is a character, and the judge checks every character.

> **Note:** Count the fixed characters before you code. Between the item and the price there are exactly 6 characters: a colon, a space, `R`, `s`, a dot and a space. After the price there are exactly 2: `/` and `-`.

**Input.** One line: the item name, one space, then the price. The starter has already read them into `item` (a word) and `p` (a whole number).

- Can the item have spaces or digits? **No.** It is one word of 1 to 15 English letters.
- How big can the price be? From 1 up to 100000. It has no leading zeros, like `045`.
- Do we change the case of the item? **No.** Print it exactly as typed.

**Output.** One line, piece by piece:

1. The item name.
2. A colon `:` right after it, with no space before it.
3. One space.
4. The letters `Rs` and a dot `.` (short for rupees).
5. One space.
6. The price.
7. The 2 characters `/-` right after the price, with no space.

**Process.** We join a word, some fixed text, a number and more fixed text. In some languages we must turn the number into text first.

```text
READ item, p              (already done by the starter)
PRINT item + ": Rs. " + p + "/-"
```

## Coming Up With The Solution

Let us try a few inputs by hand, character by character.

**Example 1:** `Sugar 45` → `Sugar: Rs. 45/-`

Why this example? It is the sample. It shows every fixed mark in its place.

**Example 2:** `A 1` → `A: Rs. 1/-`

Why this example? It is the smallest input: a 1-letter item and the smallest price. The fixed text is longer than the data, so any missing mark is easy to see.

**Example 3:** `Wheat 100000` → `Wheat: Rs. 100000/-`

Why this example? It is the largest price, a wholesale sack order. It has 6 digits. A type that is too small for it would print a wrong number.

**Example 4:** `dAhI 7` → `dAhI: Rs. 7/-`

Why this example? It checks the case rule. We do not fix `dAhI` to `Dahi`.

We will follow Example 1 in the dry run.

**Observations.**

- The tag is always the item length + 8 + the number of digits of the price. For `Sugar 45` that is 5 + 8 + 2 = 15 characters.
- The fixed text never changes. Only the item and the price do.
- The price is a number, but here we only print it. We never add or compare it.

### Brute force

A very literal way: build the tag one character at a time. Add every letter of the item, then the 6 characters of `: Rs. `, then the digits of the price, then `/` and `-`. To get the digits by hand, take the last digit with `% 10` again and again, then reverse them.

```text
digits ← empty
n ← p
WHILE n > 0: put the last digit of n in digits; n ← n / 10
reverse digits
out ← item + ": Rs. " + digits + "/-"
PRINT out
```

This works, but it does by hand what every language already does when it prints a number. It is slow to write and easy to get wrong.

### Optimal

Let the language print the number for you. In C use `printf("%s: Rs. %d/-\n", item, p)`. In C++ send the pieces to `cout`, or use `to_string(p)` to join them. In Java, `item + ": Rs. " + p + "/-"` turns `p` into text by itself.

```text
tag ← item + ": Rs. " + text of p + "/-"
PRINT tag
```

**A wrong turn.** In Python, many beginners write `print(item + ":", "Rs.", p, "/-")`. It looks neat. But `print` puts one space between the items it gets, so the output is `Sugar: Rs. 45 /-`, with a space before `/-`. The judge says Wrong Answer. **Lesson: when the format has no space, join the pieces yourself with `+` and `str(p)`.**

**Another wrong turn.** In Python, `item + ": Rs. " + p` stops with a `TypeError`, because you cannot add text and a number. Use `str(p)`. In C, a beginner may store the price in a `short`. A `short` holds at most 32767, so `100000` comes out as a wrong, even negative, number.

> **Note:** Dots and slashes are easy to miss when you copy by eye. Copy the fixed text from the statement, then count it: `: Rs. ` is 6 characters and `/-` is 2.

## Writing The Solution

Check these before you submit:

- Is the colon right after the item, with no space before it?
- Is there a dot after `Rs`, and one space on each side of `Rs.`?
- Is `/-` right after the price, with no space?
- Is the price an `int`, not a `short`?
- In Python, did I use `str(p)` and `+`, not commas inside `print`?
- Did I print exactly 1 line and nothing else?

[[code-tabs]]

> **Note:** In C, `%d` is the slot for the number and `%s` is the slot for the word. Everything else inside the quotes is printed as it is, so the colon, the dot and the `/-` go right inside the format text.

## Testing / Reflection

Let us dry-run the code on the sample `Sugar 45`.

[[visual:price-tag-dry-run]]

| Step | item | p | tag | printed |
|---|---|---|---|---|
| read | `Sugar` | 45 | – | – |
| build | `Sugar` | 45 | `Sugar: Rs. 45/-` | – |
| print | `Sugar` | 45 | `Sugar: Rs. 45/-` | `Sugar: Rs. 45/-` |

**What is the time complexity?** O(L + D), where L is the length of the item (at most 15) and D is the number of digits of the price (at most 6). Printing each character is one step.

**What is the space complexity?** O(L + D) for the joined tag. If you print the pieces directly, you need no extra space.

**Interesting observations.**

- A number in the input is still printed as digits. The computer turns it back into text when it prints.
- The judge compares characters, not meaning. To a shopkeeper `Rs 45` and `Rs. 45` mean the same, but to the judge they are different.
- The biggest value in the constraints is the one most likely to break a program. Always test it.

**Common mistakes.**

- Missing the dot: `Sugar: Rs 45/-`.
- A space before the colon: `Sugar : Rs. 45/-`.
- A space before `/-`, often from commas in Python's `print`.
- Writing `-/` instead of `/-`.
- Using a `short` in C, which breaks prices above 32767.

**Related problems.** Try `register-name-order` for the order of 2 variables, then `ascii-house-sign`, where the hard characters are backslashes and leading spaces.

**Interview follow-up.** What if the shop wanted the price with a comma, like `Rs. 1,250/-`? Then you would need to split the number into groups of digits. That needs division and remainder, which you will learn in the next chapters.

> **Note:** Add "punctuation in the output" to your mistake diary. Before every submit, read the expected output once more, mark by mark.

**Every mark is a character: count the fixed text, and let the language print the number.**
