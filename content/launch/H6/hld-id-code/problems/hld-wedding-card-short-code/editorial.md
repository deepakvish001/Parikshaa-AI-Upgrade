## Problem

**Write a number with 57 characters that nobody mixes up, and read such a code back strictly.**

```text
Input       Output
9           222
3           232
code 0      2KZ
code 57     1000
code 1000   2425
read 2KZ    bad
read 2kZ    bad
read 2KO    bad
read KZ
read 22KZ
```

`K` is worth 17 and `Z` 31, so `2KZ` is 1000. `22KZ` adds up to 1000 too, but no card has it printed, so it is refused.

## Understand The Problem

- Four characters already give 57 * 57 * 57 * 57 = 10,556,001 codes, short enough to type from a card.
- Leaving out five characters costs almost no length and saves many wrong cards.
- Reading and writing must agree on one code for each number.

> **Note:** The zero of this alphabet is `2`. A `2` in front changes nothing in the sum, which is why the length has to be checked apart.

## Coming Up With The Solution

### Example 1: a code by hand

Take `width` 2 and the number 500. 500 divided by 57 is 8, and 44 is left. 8 is `A`, 44 is `n`, so the code is `An`. Back: 8 * 57 + 44 = 500.

**Why this example?** The remainder 44 comes out first but belongs at the end. Forget to turn the characters round and you print `nA`.

### Brute force

Work out powers of 57 and fill each place from the top; read by writing the sum again and comparing. It is right, but it does the work twice.

### Optimal

To write, divide by 57 and collect the remainders, turn them round and fill up with `2`. To read, first refuse a wrong length, a needless `2` in front and any stranger. Then go from left to right: the sum so far times 57, plus the worth of the next character.

## Writing The Solution

Make one `CardCodes`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(length of the code) and the extra space is O(length of the code).

Common mistake: Being kind when reading. If a short or strange text is repaired, a guest who mistypes sees another family's card instead of a clear message.

**Be strict when you read: one number, one code.**
