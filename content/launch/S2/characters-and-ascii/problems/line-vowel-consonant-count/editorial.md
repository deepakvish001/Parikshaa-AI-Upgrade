## Problem

**We get one line of text. We must count its vowels (`a e i o u`, small or capital) and its consonants (every other letter), and skip everything that is not a letter. We write `isVowel`, `countVowels` and `countConsonants`.**

```text
Input              Output
Chalo, Pune 2!     4 5
```

The vowels are `a`, `o`, `u`, `e`. The consonants are `C`, `h`, `l`, `P`, `n`. The comma, the space, the `2` and the `!` are not letters, so they are not counted.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Do capital letters count?" and "Is a space a consonant?" each change the code.

Let's break the statement into its **key parts**:

- We get **one line**. It can have **spaces**, so we must **read the whole line**, not one word.
- Every character falls into **one of three groups**: a **vowel**, a **consonant** (a letter that is not a vowel), or **not a letter** at all.
- **Both cases count.** `A` is a vowel just like `a`, and `B` is a consonant just like `b`.
- We print **two numbers**: vowels first, then consonants.

Before any logic, let's write the shape of the code we will fill in:

```cpp
bool isVowel(char c) {
    // true for a e i o u, small or capital
}

int countVowels(const string& s) {
    // how many characters are vowels
}

int countConsonants(const string& s) {
    // how many characters are letters but not vowels
}
```

We don't know the bodies yet. But we know what goes in (one character, or the whole line), what comes out (true or false, or a count), and who calls whom.

### Questions about the line

- Can it be empty? **No**. It has at least 1 character.
- How long can it be? **Up to 10^5 characters.**
- Can it have spaces? **Yes**. That is why we read the whole line.
- Can it have no letters at all? **Yes**. Then the answer is `0 0`.

### Questions about the characters

- Is `y` a vowel? **No**. Here it is a consonant.
- Are digits consonants? **No**. A digit is not a letter.
- Are signs like `[`, `_` or `` ` `` letters? **No**. Their codes sit between `Z` and `a`, which is a trap we will meet below.

> **Note:** A small question like "is `y` a vowel?" is worth asking aloud. Different problems answer it differently, and the statement is the only judge.

### Questions about the output

- Two numbers on one line, a single space between them. Each is at most 10^5, so an `int` is enough.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
mango        ->  2 3
```

**Why this example?** It is the easiest: small letters only, no spaces. It checks the five vowels.

```text
I Ate 3 IDLIS, Okay?   ->  7 6
```

**Why this example?** It has capital vowels (`I`, `A`, `O`), a digit, spaces, signs and a `y`. A solution that checks only small vowels counts `I` as a consonant and prints the wrong pair.

```text
123 456     ->  0 0
```

**Why this example?** There is no letter at all. A solution that calls every "not a vowel" a consonant prints `0 7` here.

We will use the first sample, `Chalo, Pune 2!`, for our hand run. It has both cases, a sign, a space and a digit, and it is short.

Some observations:

- Checking a vowel is easier if we **first make the letter small**. Then we compare with only five characters, not ten.
- The lesson gives the formula: if `c` is between `'A'` and `'Z'`, the small letter is `c − 'A' + 'a'`.
- A consonant needs **two** facts: it is a letter, and it is not a vowel. Being "not a vowel" alone is not enough.

### Brute force

The most direct idea: write all 10 vowels in one list and all 42 consonants in another, and compare each character with every entry.

```python
vowel_list = "aeiouAEIOU"
consonant_list = "bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ"
for c in s:
    for x in vowel_list:
        if c == x:
            v += 1
    for x in consonant_list:
        if c == x:
            k += 1
```

This is correct. But it does 52 comparisons for every character, and the long list is easy to type wrong: one missing letter and the count is off. The letter codes are in order, so a **range check** can replace the whole list.

### Optimal

1. `isVowel(c)`: if `c` is a capital, change it to small with `c − 'A' + 'a'`. Then return `c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u'`.
2. `isLetter(c)`: `(c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')`. Two ranges, one for each case.
3. `countVowels(s)` adds 1 for each `c` where `isVowel(c)` is true.
4. `countConsonants(s)` adds 1 for each `c` where `isLetter(c)` is true **and** `isVowel(c)` is false.

Let's run it by hand on `Chalo, Pune 2!`, starting from index 0:

- `C`: capital, becomes `c`; not a vowel; it is a letter, so consonants `1`.
- `h`: not a vowel, a letter: consonants `2`.
- `a`: a vowel: vowels `1`.
- `l`: consonants `3`.
- `o`: vowels `2`.
- `,` and the space: not letters, skipped.
- `P`: becomes `p`, consonants `4`. `u`: vowels `3`. `n`: consonants `5`. `e`: vowels `4`.
- The space, `2` and `!`: skipped.

The answer is `4 5`, as expected.

A wrong turn worth seeing: a quick way to test "is it a letter?" is `c >= 'A' && c <= 'z'`, one range from `A` to `z`. It looks neat, but six signs live between `Z` (90) and `a` (97): `[ \ ] ^ _` and `` ` ``. With that check, `_` would count as a consonant. **Lesson: small and capital letters are two separate blocks of codes, so test them with two ranges.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `isVowel` handle capitals? Yes, it lowercases first.
- Does a consonant need to be a letter? Yes, two range checks.
- Do we read the whole line with `getline` or `readLine`, not one word? Yes.
- In Java, do we cast `c − 'A' + 'a'` back to `char`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: every time a counter goes up, and which character caused it. The code walks the line twice: `countVowels` first, then `countConsonants`.

[[visual:vowel-consonant-dry-run]]

### What is the time complexity?

Each function walks the line once and does a few comparisons per character, so the time complexity is `O(n)` for a line of `n` characters.

### What is the space complexity?

`O(1)` extra: two counters. The line itself is the input.

### Interesting observations

- Three groups, not two: vowel, consonant, and "not a letter". Most bugs come from forgetting the third group.
- Lowercasing first halves the work of `isVowel`.
- Small helper functions (`isVowel`, `isLetter`) make the counting functions read like the statement.

### Common mistakes

- Checking only `a e i o u`, so capital vowels become consonants.
- Counting every non-vowel as a consonant, so spaces and digits are added.
- Reading with `cin >> s` or `next()`, which stops at the first space.
- Using one range `'A'..'z'` for letters.

### Edge cases our tests check

A line with no letters, only vowels, only consonants, a word with no vowel (`Rhythm`), `y` in both cases, signs between `Z` and `a`, lines full of spaces, and lines of 10^5 characters.

### Interview follow-ups

- "Count each vowel separately." Use 5 counters, or a 26-box count array indexed by `c − 'a'` after lowercasing.
- "Remove all vowels from the line." Build a new string and keep only the characters where `isVowel` is false.

**Reflection links a new idea to an old one: classifying a character is the same range check you used for numbers, because a character is a number.**
