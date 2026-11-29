## Problem

**Read one lowercase letter `c`. Print `VOWEL` if it is `a`, `e`, `i`, `o` or `u`. Otherwise print `CONSONANT`.**

```text
Input:  e
Output: VOWEL
```

The school van problem joined 3 comparisons with `||`. This one joins 5, one for each vowel. It is a long chain, and long chains are where small slips hide: a missing letter, a missing `c ==`, or `&&` typed out of habit. It is also our first condition on a `char` instead of a number.

## Understand The Problem

**Input.** One line with 1 lowercase letter. The starter has already read it into `c`: a `char` in C, C++ and Java, and a string of length 1 in Python and JavaScript.

- Can the letter be a capital, like `E`? **No.** The input is always lowercase, so we compare only with lowercase vowels.
- Is `y` a vowel? **Not here.** The statement says `y` is a consonant in this game.
- How many letters can come? 26. 5 of them are vowels and 21 are consonants.
- Can there be a digit or a space? **No.** The tile always has one letter from `a` to `z`.

**Output.** Exactly 1 line: `VOWEL` or `CONSONANT`.

**Process.** Compare `c` with each vowel. If it matches **any one** of them, it is a vowel. If it matches none, it is a consonant.

> **Note:** In C, C++ and Java, a single character is written in single quotes: `'a'`. Double quotes, `"a"`, make a string. In Java, `c == "a"` does not compile, because a `char` cannot be compared with a `String`. In Python and JavaScript the letter is a string, so `"a"` is right there.

## Coming Up With The Solution

Let us play the tile game.

**Example 1:** `e` → `VOWEL`

Why this example? It is the first sample. `c == 'a'` is false. `c == 'e'` is true. OR needs just one true part, so the check stops right there. `i`, `o` and `u` are not even compared.

**Example 2:** `k` → `CONSONANT`

Why this example? It is the second sample. `k` matches none of the 5 vowels. All 5 parts are false, so the whole OR is false, and the `else` block runs.

**Example 3:** `u` → `VOWEL`

Why this example? `u` is the last vowel in the chain. It is the one most often left out when typing 5 comparisons. If your chain stops at `o`, this tile says `CONSONANT`.

**Example 4:** `y` → `CONSONANT`

Why this example? Some people think of `y` as a sometimes-vowel. The statement settles it: here it is a consonant. Your code should not have a sixth comparison for it.

**Observations.**

- OR is true if at least one part is true. Since a letter equals at most one vowel, at most one part is ever true.
- The work done depends on the letter. `a` needs 1 comparison. A consonant needs all 5.
- The answer for `y` and `z` is the same as for `b`: only the 5 listed letters are vowels.

### Brute force

Keep the vowels in one string and search it:

```text
READ c
vowels ← "aeiou"
IF c is found in vowels:
    PRINT "VOWEL"
ELSE:
    PRINT "CONSONANT"
```

In Python this is `"aeiou".find(c) != -1`. It is short and hard to get wrong, since all 5 vowels sit in one place. But it hides the logic inside a library call. In this chapter we want to see the `||` chain itself, and we want code that works the same way in C, C++ and Java.

### Optimal

```text
READ c
IF c = 'a' OR c = 'e' OR c = 'i' OR c = 'o' OR c = 'u':
    word ← "VOWEL"
ELSE:
    word ← "CONSONANT"
PRINT word
```

On the first sample, the second part is true, so `word` is `VOWEL`. On the second sample, every part is false, and the `else` block sets `word` to `CONSONANT`.

**A wrong turn: an `&&` chain.** After the exam gate problem, your fingers may type `&&`:

```text
if (c == 'a' && c == 'e' && c == 'i' && c == 'o' && c == 'u')
```

This asks: is the letter `a`, and also `e`, and also `i`, all at once? No letter is 5 letters at once. The condition is never true, and every tile, even `a`, prints `CONSONANT`. Say the rule aloud: "a vowel is a **or** e **or** i...". That is OR.

> **Note:** A quick test for a chain of `==` on the same variable: if the values are all different, `&&` can never be true. `x == 1 && x == 2` is always false. A chain like that almost always wants `||`.

**Another wrong turn: bare characters.** This looks like the rule written short:

```text
if (c == 'a' || 'e' || 'i' || 'o' || 'u')
```

C++ reads it as `(c == 'a') || 'e' || ...`. The bare `'e'` is a character, and a character is a small number in C++ (`'e'` is 101). Any number that is not 0 counts as true. So the condition is always true, and `k` prints `VOWEL`. Java rejects this line, because `'e'` is not a `boolean`. Each part of `||` must be a full comparison with its own `c ==`.

**A small wrong turn: a missing vowel.** `c == 'a' || c == 'e' || c == 'i' || c == 'o'` passes both samples. It fails only on `u`. Count the parts before you submit: there should be 5.

## Writing The Solution

Check these before you submit:

- Is the operator `||` (or `or` in Python), not `&&`?
- Does every part have its own `c ==`?
- Are there exactly 5 parts: `a`, `e`, `i`, `o`, `u`?
- In C, C++ and Java, are the vowels in single quotes, like `'a'`?
- Are the words `VOWEL` and `CONSONANT` in capital letters?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `e`.

[[visual:vowel-tile-dry-run]]

| Step | c | word |
|---|---|---|
| read | e | – |
| check | e | – |
| vowel | e | VOWEL |

Then `VOWEL` is printed. The check stopped after `c == 'e'`, so `i`, `o` and `u` were never compared.

**What is the time complexity?** O(1). At most 5 comparisons and 1 print. The brute force is O(1) too: it searches a string of only 5 letters.

**What is the space complexity?** O(1): one letter and one word.

**Interesting observations.**

- The opposite rule, "is a consonant", is `c != 'a' && c != 'e' && c != 'i' && c != 'o' && c != 'u'`. De Morgan again: NOT of an OR is an AND of the NOTs, and every `==` becomes `!=`.
- Putting the most common vowel first makes the check stop sooner on average. In English text that is `e`. The answer stays the same.
- If capital letters were allowed, the chain would need 10 parts, or you would first turn the letter into lowercase.

**Common mistakes.**

- `&&` instead of `||`, which is never true.
- `c == 'a' || 'e'`, which is always true in C++ and an error in Java.
- Leaving out `u` (or any other vowel).
- `"a"` in double quotes in Java or C++, which is a string, not a `char`.

> **Note:** For an OR chain, test the first part, the last part, and one input where nothing matches. Here that is `a`, `u` and a consonant like `k`. Those 3 catch most slips in a long chain.

**Related problems.** `in-range-inclusive` uses `&&` on 2 comparisons of one number. `same-parity-both` joins conditions on 2 numbers.

**Interview follow-up.** How would you check that a letter is a consonant **and** not `y`, using only what this chapter teaches? Join the consonant test with one more part: `c != 'a' && c != 'e' && c != 'i' && c != 'o' && c != 'u' && c != 'y'`. Every part must hold, so `&&` is right this time.

**One match is enough: join full comparisons with `||`, and count your vowels.**
