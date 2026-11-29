## Problem

**For each pair of words, print every letter that is in both words, each letter once, in a-z order, or `NONE` if there is none. Write the function `commonLetters(a, b)`.**

```text
Input           Output
2               ap
papaya apple    mno
mango melon
```

`papaya` has the letters `p`, `a`, `y`. `apple` has `a`, `p`, `l`, `e`. Both have `a` and `p`, so the answer is `ap`: each letter once, `a` before `p`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Common letters" sounds clear, but it hides two questions: is a repeated letter printed again, and in which order do the letters come?

Let's break the statement into its **key parts**:

- We get `t` **pairs** of words of small letters.
- A letter is **common** when it is **somewhere** in the first word **and** somewhere in the second.
- Each common letter is printed **once**, even if it repeats.
- The letters come in **a-z order**, not in the order of either word.
- With no common letter we print `NONE`.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string commonLetters(const string& a, const string& b) {
    // find which letters each word has,
    // then collect the ones both have, from a to z
}
```

We don't know the body yet. But we know what goes in (two words), what comes out (a short string of at most 26 letters, or `NONE`), and that the question for each letter is only yes or no.

### Questions about the words

- Can a word be empty? **No**. Each has at least 1 letter.
- Can a word repeat a letter? **Yes**, like `papaya`.
- Can the two words be the same? **Yes**.
- Capitals or other characters? **No**. Only `a` to `z`.

### Questions about the output

- How long can the answer be? **At most 26 letters**, since each letter appears once.
- Is there always a common letter? **No**. Then `NONE`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
papaya apple    ->  ap
```

**Why this example?** Both words repeat letters, and the first word has `p` before `a`. It tests "once" and "a-z order" together.

```text
roti dal        ->  NONE
```

**Why this example?** No common letter. The answer must be the word `NONE`, not an empty line.

```text
moon noon       ->  no
```

**Why this example?** `o` is twice in both words. Matching letter by letter would print it twice.

We will hand run `papaya apple`. It has repeats in both words and the order trap, in eleven letters.

Some observations:

- For each word we only need to know, for every letter, **yes or no**: is it present?
- There are only **26** letters. So 26 boxes per word hold everything we need, like the count arrays we used before.
- If we walk the boxes from `0` to `25`, the order is a-z **by itself**, and each letter comes once **by itself**.

### Brute force

The first idea: for each of the 26 letters, search both words for it.

```python
r = "".join(ch for ch in "abcdefghijklmnopqrstuvwxyz" if ch in a and ch in b)
```

This is correct, and here it is fast enough. But each `in` walks a word, so we walk each word up to 26 times. In C++ or Java you would write two nested loops for it. We can do with one walk per word.

### Optimal

Make two arrays of 26 booleans, `inA` and `inB`. Walk `a` once and set `inA[ch − 'a'] = true` for each letter; do the same for `b`. A repeated letter only sets the same box to `true` again, so repeats stop mattering. Then walk `c` from `0` to `25`, and when `inA[c]` and `inB[c]` are both true, add the letter `'a' + c`.

```python
def common_letters(a, b):
    in_a = [False] * 26
    in_b = [False] * 26
    for ch in a:
        in_a[ord(ch) - ord("a")] = True
    for ch in b:
        in_b[ord(ch) - ord("a")] = True
    r = ""
    for c in range(26):
        if in_a[c] and in_b[c]:
            r += chr(ord("a") + c)
    if r == "":
        return "NONE"
    return r
```

Let's run it by hand on `papaya apple`, starting from index 0 of each word:

- Walk `papaya`: `p` marks box 15, `a` marks box 0, `p` again (box 15 is already true), `a` again, `y` marks box 24, `a` again. So `inA` is true at 0, 15, 24.
- Walk `apple`: `a` marks 0, `p` marks 15, `p` again, `l` marks 11, `e` marks 4. So `inB` is true at 0, 4, 11, 15.
- Walk `c = 0`: both true, `r = "a"`. `c = 4`: only `inB`. `c = 11`: only `inB`. `c = 15`: both, `r = "ap"`. `c = 24`: only `inA`.
- `r` is not empty. Return `ap`.

> **Note:** The order comes from the **walk over the boxes**, not from the words. That is why `papaya`, which has `p` first, still gives `ap`.

A wrong turn worth seeing: walk the first word and, for each letter that is also in the second word, add it. On `papaya apple` that gives `papaa`: repeats, and the order of `papaya`. Adding a "seen" box removes the repeats but still gives `pa`. **Lesson: when the output order is fixed (like a-z), walk in that order, not in the order of the input.**

Another slip: "print the letter as many times as it is in both", using counts and `min`. That answers a different question (common letters with repeats), and `papaya apple` becomes `aapp`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are the two arrays fresh for **every** pair?
- Is the box index `ch − 'a'`, from 0 to 25?
- Do we walk `c` from 0 to 25, in order?
- Do we return `NONE` when nothing was added?

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each box that is marked in both words, and the answer growing.

[[visual:common-letters-dry-run]]

### What is the time complexity?

Each word is walked once, and the boxes once: `O(|a| + |b| + 26)` per pair. The time complexity over all pairs is `O(total letters + 26 · t)`.

### What is the space complexity?

`O(1)` extra: two arrays of 26 booleans, whatever the length of the words.

### Interesting observations

- A boolean box per letter is a tiny **set**. "Is it in both?" is then an `and` of two boxes.
- Walking the boxes gives sorted output without any sorting.
- The same two arrays answer more: letters only in `a` are `inA[c] && !inB[c]`.

### Common mistakes

- Printing letters in the order of the first word.
- Printing a letter once for every match, so repeats show up.
- Forgetting `NONE` and printing an empty line.
- Reusing the arrays from the previous pair without clearing them.

### Edge cases our tests check

One-letter words, equal words, words with no common letter, words full of one letter, both words with all 26 letters, long words of `10^5` letters, and `10^4` short pairs in one test.

### Interview follow-ups

- "Print the letters in `a` that are not in `b`." Change the test to `inA[c] && !inB[c]`.
- "Common letters of `n` words." Keep a count of how many words have each letter, and print the letters whose count is `n`.

**Reflection links a new idea to an old one: an array of 26 boxes, the counting tool from before, becomes a yes/no table, and walking it from 0 to 25 hands us a-z order for free.**
