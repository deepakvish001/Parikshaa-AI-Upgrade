## Problem

**For each word, print `DIGITS` if every character is a digit, `LETTERS` if every character is a letter (small or capital), and `MIXED` otherwise. Use `isDigitChar` and `isLetterChar` inside `kindOf`.**

```text
Input     Output
5         DIGITS
4521      LETTERS
Pooja     MIXED
R2D2      LETTERS
x         DIGITS
007
```

`4521` and `007` are only digits. `Pooja` and `x` are only letters. `R2D2` has both, so it is `MIXED`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Is `Pooja` a letters word, with its capital P?" is exactly the kind of question that saves a wrong answer.

Let's break the statement into its **key parts**:

- We get `t` **words**, one per line.
- Each word gets **one of three answers**.
- `DIGITS` and `LETTERS` need **every** character to be of that kind. This is important: one look is not enough.
- **Capital letters are letters.** `ROHAN` is `LETTERS`.

Before any logic, let's write the shape of the code we will fill in:

```cpp
bool isDigitChar(char c)  { /* '0'..'9' */ }
bool isLetterChar(char c) { /* 'a'..'z' or 'A'..'Z' */ }

string kindOf(const string& w) {
    // look at every character, then decide
}
```

We don't know the bodies yet. But we know two tiny checks feed one decision.

### Questions about the words

- Can a word be empty? **No**. It has 1 to 30 characters.
- Can it have spaces or punctuation? **No**. Only digits and letters.
- Can a word start with a digit and end with a letter? **Yes**, and the odd character can also sit in the middle.
- Can a one-character word be `MIXED`? **No**. One character has one kind.

> **Note:** "Only digits and letters" means every character is one of the two. So a word is `MIXED` exactly when it has at least one of each.

### Questions about the output

- One line per word, in the input order.
- The words `DIGITS`, `LETTERS`, `MIXED` exactly, in capitals.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
4521   ->  DIGITS
```

**Why this example?** It is the simplest case: every character is a digit, nothing to think about.

```text
Pooja  ->  LETTERS
```

**Why this example?** It starts with a capital. A letter check that only knows `'a'..'z'` calls it `MIXED`.

```text
B1B    ->  MIXED
```

**Why this example?** The first and last characters are both letters, but the middle one is a digit. Any shortcut that looks only at the ends gets it wrong.

For the hand run we will take the first sample: it has every answer, a capital and a one-character word.

Some observations:

- We must look at **every character**. The odd one can be anywhere.
- We can only decide **after** the whole word is read.
- Counting is enough: if all `n` characters are digits, the digit count is `n`.

### Brute force

The most direct idea: make a copy of the word that keeps only the digits, and another that keeps only the letters. If the digit copy equals the word, it is all digits.

```python
only_digits = "".join(c for c in w if c in "0123456789")
if only_digits == w:
    print("DIGITS")
```

This is correct, and with words of 30 characters it is fast enough. But it builds two new strings per word and searches lists of characters, when two counters would do.

### Optimal

Let's count both kinds in one pass, then compare with the length.

```python
def kind_of(w):
    digits = 0
    letters = 0
    for c in w:
        if is_digit_char(c):
            digits += 1
        elif is_letter_char(c):
            letters += 1
    n = len(w)
    if digits == n:
        return "DIGITS"
    if letters == n:
        return "LETTERS"
    return "MIXED"
```

`is_digit_char(c)` is `"0" <= c <= "9"`, and `is_letter_char(c)` checks both letter groups.

Let's run it by hand on the first sample, starting from index 0:

- `4521`: 4 digits, 0 letters, length 4. Digits equal the length: `DIGITS`.
- `Pooja`: 0 digits, 5 letters (the capital `P` counts), length 5: `LETTERS`.
- `R2D2`: 2 digits, 2 letters, length 4. Neither count is 4: `MIXED`.
- `x`: 0 digits, 1 letter, length 1: `LETTERS`.
- `007`: 3 digits, length 3: `DIGITS`.

> **Note:** Notice where the decision is: **after** the loop. Inside the loop we only collect facts.

A wrong turn worth seeing: a common first try sets the answer inside the loop, `kind = "DIGITS"` for a digit and `kind = "LETTERS"` for a letter. Each character overwrites the last answer, so `R2D2` ends as `DIGITS`, because its last character is `2`. **Lesson: when a question is about "every" element, gather counts in the loop and decide after it.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `isLetterChar` check **both** `'a'..'z'` and `'A'..'Z'`? Yes.
- Do both counters start at 0 for **every** word? Yes, they live inside `kindOf`.
- Is the decision made after the loop? Yes.
- Do we print one line per word? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the counts for each word, and the answer they give.

[[visual:digit-word-dry-run]]

### What is the time complexity?

Each word is read once, with two comparisons per character. For one word it is `O(|w|)`, and the time complexity is `O(total length)` for all the words, at most 2·10^4 × 30 characters.

### What is the space complexity?

`O(1)` extra per word: two counters. We keep the output, which is `O(t)` lines.

### Interesting observations

- "Every character is X" means "the count of X equals the length". Counting turns an "all" question into one comparison.
- The two small checks are reused: the same `isDigitChar` can sum digits, and `isLetterChar` can count letters.
- We could stop early once we have seen one digit **and** one letter. For 30 characters it does not matter, for long words it can.

### Common mistakes

- Deciding from the first character.
- Forgetting capitals in the letter check.
- Overwriting the answer inside the loop, so the last character decides.
- Forgetting to reset the counters for the next word (when they live outside the function).

### Edge cases our tests check

One digit, one capital letter, the odd character at the start, the end and the middle, names in every case pattern, words whose first and last characters agree but are `MIXED`, 30-character words of each kind, and 20,000 words.

### Interview follow-ups

- "Is the word a valid number, maybe with a minus sign in front?" Allow `-` only at index 0 and need at least one digit after it.
- "Is it a valid name: letters only, first letter a capital?" Check `w[0]` is in `'A'..'Z'`, then the rest are letters.

**Reflection links a new idea to an old one: deciding after the loop is the same pattern as finding a maximum, where you look at every element before you answer.**
