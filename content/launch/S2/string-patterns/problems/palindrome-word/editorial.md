## Problem

**For each word, print `YES` if it reads the same from both ends, else `NO`. Write `isPalindrome(w)`.**

```text
Input        Output
3            YES
malayalam    NO
dosa         YES
z
```

`malayalam` matches pair by pair from the outside in. `dosa` fails at the first pair, `d` against `a`. A single letter like `z` is a palindrome.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, say your plan for the indices out loud before you write them. "i starts at 0, j starts at n - 1, and I stop when they meet" catches most off-by-one bugs before they are typed.

Let's break the statement into its **key parts**:

- We get `t` **words**, one per line, small letters only.
- A palindrome reads the **same both ways**. So letter 0 must equal the last letter, letter 1 must equal the second-last, and so on.
- For each word we print **`YES` or `NO`**.
- The function returns **true or false**; the program turns it into `YES` or `NO`.

Before any logic, let's write the shape of the code we will fill in:

```cpp
bool isPalindrome(const string& w) {
    // compare letters from both ends, moving inwards
}
```

We don't know the body yet. But we know what goes in (one word) and what comes out (true or false).

### Questions about the words

- Can a word be empty? **No**. At least 1 letter.
- Can a word have one letter? **Yes**, and then it is a palindrome.
- Even and odd lengths? **Both.**
- Capital letters, spaces, digits? **No.**
- How long? **Up to 10^5 letters**, and up to `5·10^5` letters in all words together.

> **Note:** "Can the length be odd?" matters for the loop condition. In an odd word, the middle letter has no partner. Our loop must not try to pair it with anything, and it does not need to.

### Questions about the output

- One line per word, exactly `YES` or `NO` in capitals.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
abba   ->  YES
```

**Why this example?** The simplest even palindrome: pairs `a-a` and `b-b`, and no middle letter.

```text
amla   ->  NO
```

**Why this example?** The first and last letters match, but the inner pair `m-l` does not. A check of only the two ends says `YES` wrongly.

```text
nitin  ->  YES
```

**Why this example?** An odd length. The pairs are `n-n` and `i-i`, and the middle `t` stays alone.

We will hand run `nitin`, because the odd length shows where the loop must stop.

Some observations:

- Each letter has exactly **one partner**: index `i` pairs with index `n - 1 - i`.
- We only need to check **half** the word. Checking the right half again repeats the same pairs.
- The **first mismatch** decides the answer. After that, there is nothing more to learn.

### Brute force

Build the reversed copy of the word and compare it with the word.

```python
def is_palindrome(w):
    return w == w[::-1]
```

This is correct and short. But it builds a second string of `n` letters, and it always looks at every letter, even when the very first pair already differs.

### Optimal

Use **two indices**: `i` from the left and `j` from the right. Compare, and if they match, move both inwards.

```python
def is_palindrome(w):
    i = 0
    j = len(w) - 1
    while i < j:
        if w[i] != w[j]:
            return False
        i += 1
        j -= 1
    return True
```

Let's run it by hand on `nitin` (`n = 5`), starting from index 0:

- `i = 0`, `j = 4`: `w[0] = n`, `w[4] = n`. Same. Move: `i = 1`, `j = 3`.
- `i = 1`, `j = 3`: `w[1] = i`, `w[3] = i`. Same. Move: `i = 2`, `j = 2`.
- `i = 2`, `j = 2`: is `i < j`? **No.** The loop stops. The middle `t` was never compared, and it needed no partner.
- Return true. We print `YES`.

For `abba` the indices go `0, 3` then `1, 2`, then `i = 2`, `j = 1` and the loop stops. The condition `i < j` handles even and odd lengths with no special case.

> **Note:** The loop does at most `n / 2` comparisons. For a word of 10^5 letters that is 50,000 checks, and a word that fails at its ends stops after one.

A wrong turn worth seeing: starting with `j = n` "because the word has n letters". Then the first comparison is `w[0]` against `w[n]`, and index `n` is one place **past** the last letter. In C++ a `string` gives a hidden `'\0'` there, so the code says `NO` even for `abba`; with a plain array it reads memory that is not ours. **Lesson: the last index of a word of length n is n - 1. Write both ends down before the loop.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `j` start at `n - 1`? Yes.
- Is the loop condition `i < j`, so the middle is not compared with itself? Yes.
- Do both indices move every round, `i` up and `j` down? Yes.
- In Java, do we compare characters with `charAt`, not strings with `==`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each pair that `i` and `j` compare, and the answer for each word.

[[visual:palindrome-dry-run]]

### What is the time complexity?

At most `n / 2` comparisons per word, so `O(n)` per word, and the time complexity is `O(total length)` for the whole input.

### What is the space complexity?

`O(1)` extra: two indices. No copy of the word.

### Interesting observations

- Two indices that walk towards each other are a pattern of their own. You will meet them again for reversing in place and for pairs with a given sum.
- The brute force and the optimal give the same answers; the optimal just stops early and needs no copy.
- One-letter words need no special code: `i = 0`, `j = 0`, and the loop never runs.

### Common mistakes

- Checking only the first and the last letters.
- Starting `j` at `n`, which reads past the end.
- Writing `i <= j` and comparing the middle letter with itself (harmless, but a sign the bounds are not clear).
- In Java, comparing a reversed string with `==` instead of `equals`.

### Edge cases our tests check

One-letter and two-letter words, odd and even palindromes, words whose ends match but whose middle does not, a mismatch only at one end, palindromes of 10^5 letters, near-palindromes of 10^5 letters with one changed letter, and 10,000 words in one test.

### Interview follow-ups

- "Ignore spaces and case, like in a sentence." Move `i` and `j` past anything that is not a letter, and compare small forms.
- "Can it become a palindrome by deleting one letter?" At the first mismatch, try skipping `w[i]` or `w[j]` and check the rest.

**Reflection links a new idea to an old one: a palindrome check is the reverse loop from arrays, run from both ends at once and stopped in the middle.**
