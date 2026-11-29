## Problem

**Each tag is a word of capital letters. It is MIRROR when it reads the same backwards and uses only the letters `A H I M O T U V W X Y`, PALINDROME when it reads the same backwards but has some other letter, and NO otherwise.**

```text
Input       Output
6           MIRROR
WOW         MIRROR
TOOT        PALINDROME
ABBA        MIRROR
MOM         NO
TOM         PALINDROME
RACECAR
```

`WOW`, `TOOT` and `MOM` pass both tests. `ABBA` and `RACECAR` read the same backwards but have letters like `B`, `R`, `C` and `E`. `TOM` has only good letters, but backwards it is `MOT`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a revision problem, so the statement does not name the tool. Picking the tool is part of the work. "Reads the same backwards" and "every letter is in a small set" are two different checks, each with its own row in the method table.

Let's break the statement into its **key parts**:

- We get `t` **words** of capital letters.
- Check 1: does the word **read the same backwards**?
- Check 2: is **every letter** one of the 11 mirror letters?
- The answer depends on **both**: yes and yes is MIRROR, yes and no is PALINDROME, and no on check 1 is NO, whatever check 2 says.

We write the whole program ourselves, so let's write its shape first:

```cpp
bool isPalindrome(const string& w) {
    // two indices from both ends
}

bool allMirrorLetters(const string& w) {
    // every letter is in the mirror set
}

int main() {
    // read t; for each word print NO, MIRROR or PALINDROME
    return 0;
}
```

### Questions about the input

- Small letters? **No**. Only `A` to `Z`.
- How long can a word be? **Up to 10^5 letters**, and all words together at most `2·10^5`. Each check must be one walk.
- Can a word be one letter? **Yes**. One letter always reads the same backwards, so it is MIRROR or PALINDROME.

### Questions about the output

- One line per word, one of three words in capitals.
- Is a word that fails check 1 but passes check 2 special? **No**. It is NO.

## Coming Up With The Solution

Let's look at a few examples first.

```text
MOM   ->  MIRROR
```

**Why this example?** Both checks pass. It is the case the stall owner wants.

```text
ABBA  ->  PALINDROME
```

**Why this example?** Check 1 passes, check 2 fails because of `B`. A program that only checks palindromes calls it MIRROR.

```text
TOM   ->  NO
```

**Why this example?** Check 2 passes, check 1 fails. A program that only checks the letters calls it MIRROR. Together with `ABBA` this shows that **neither check alone** is enough.

Some observations:

- Check 1 is the two-indices pattern: `i` from the left, `j` from the right, stop at the first pair that differs.
- Check 2 is "is this letter in a small set?". With only capital letters, a 26-box table `good[c − 'A']` answers it with one array access.
- The order of the checks can save work: if check 1 fails we can print NO at once.

### Brute force

Build the reversed word and compare, and look each letter up in the list of 11 mirror letters:

```python
rev = ""
for c in w:
    rev = c + rev
if rev != w:
    out.append("NO")
elif all(c in "AHIMOTUVWXY" for c in w):
    out.append("MIRROR")
else:
    out.append("PALINDROME")
```

This is correct, but `rev = c + rev` copies the whole string for every letter. A word of `10^5` letters makes about `5·10^9` character copies. Far too slow.

### Optimal

Two small functions, each one walk:

1. `isPalindrome(w)`: `i = 0`, `j = len − 1`; while `i < j`, if `w[i] != w[j]` return false, else move both inward. Return true.
2. `allMirrorLetters(w)`: for every letter, if `good[c − 'A']` is false, return false. Return true.

Then: not a palindrome gives NO; a palindrome with all mirror letters gives MIRROR; otherwise PALINDROME.

Let's run it by hand on the first sample, starting from word 0:

- `WOW`: `W = W`, then `i = j = 1`, stop: palindrome. `W`, `O`, `W` are all good: MIRROR.
- `TOOT`: `T = T`, `O = O`: palindrome; all good: MIRROR.
- `ABBA`: palindrome. `A` is good, `B` is not: PALINDROME.
- `MOM`: MIRROR. `TOM`: `T` against `M` differ at once: NO.
- `RACECAR`: palindrome; `R` is not good: PALINDROME.

> **Note:** The table `good` is filled once, before reading any word. Filling it again for every word works, but it is wasted work; more importantly, writing the 11 letters once in one place makes a typo easy to spot.

A wrong turn worth seeing: after reading "MIRROR when the letters look the same in a mirror", it is tempting to write only the letter check, and to treat the palindrome as a detail. On `TOM` that prints MIRROR. Others write only the palindrome check and print MIRROR for `ABBA`. **Lesson: when a rule has "and" in it, write one check per part, test each part with its own example, and only then combine them.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the palindrome loop stop at `i < j`, so a one-letter word is a palindrome? Yes.
- Is `j` started at `len − 1`, not `len`? Yes, and in C++ we cast `size()` to `int` first.
- Is `good` filled with exactly the 11 letters? Yes.
- Is NO printed for a non-palindrome even when every letter is good? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each tag and the box it goes into.

[[visual:mirror-name-tags-dry-run]]

### What is the time complexity?

Each check walks the word at most once, so a word of length `L` costs `O(L)`, and the time complexity is `O(total length)` for all tags.

### What is the space complexity?

`O(1)` extra: the 26-box table and two indices.

### Interesting observations

- The answer has three values because two yes-or-no checks give four cases, and two of them (the non-palindromes) share the answer NO.
- A small set of allowed letters is a 26-box table, the same tool as a letter count, only with true or false in each box.
- Checking the palindrome first lets us skip the letter check for most random words.

### Common mistakes

- Checking only the palindrome, or only the letters.
- Building the reversed word with `rev = c + rev`, which is quadratic.
- Starting `j` at `len` and reading past the end.
- A typo in the mirror letter list, for example leaving out `Y`.

### Edge cases our tests check

One-letter words that mirror and that do not, words with only mirror letters that are not palindromes (`AH`, `TOM`), palindromes whose only bad letter is in the middle, even and odd lengths, a single word of `10^5` letters, and 10,000 short words.

### Interview follow-ups

- "Letters like `b` and `d` are mirror images of each other." Then a tag is a mirror if each `w[i]` is the mirror partner of `w[j]`: a table from each letter to its partner replaces the equality test.
- "Ignore spaces in the tag." Move `i` and `j` past spaces before comparing, like a palindrome after cleaning.

**Reflection links a new idea to an old one: the two-indices palindrome check and a 26-box table, two old tools, joined by one "and".**
