## Problem

**For each pair of small-letter words, print `YES` if they use the same letters the same number of times (in any order), else `NO`. Write `isAnagram(a, b)`.**

```text
Input      Output
3          YES
tap pat    NO
ab abc     YES
on no
```

`tap` and `pat` have one `t`, one `a` and one `p` each. `ab` and `abc` have different lengths, so they cannot match. `on` and `no` are the same two letters swapped.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, restate "anagram" in your own words before coding: "same letters, same counts, any order". The word "counts" is the part people forget, and it decides the whole solution.

Let's break the statement into its **key parts**:

- We get `t` **pairs**, two words per line.
- Two words are anagrams when **every letter appears the same number of times** in both.
- The **order does not matter** at all.
- For each pair we print **`YES` or `NO`**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
bool isAnagram(const string& a, const string& b) {
    // compare how many times each letter appears in a and in b
}
```

We don't know the body yet. But the restated rule already tells us what to compare: counts of letters.

### Questions about the words

- Can a word be empty? **No**. At least 1 letter.
- Only small letters? **Yes**, `a` to `z`, so 26 kinds.
- Can the two words have different lengths? **Yes**, and then the answer is `NO`.
- Can letters repeat? **Yes**, and the repeats must match too.
- How long? **Up to 10^5 letters per word**, `5·10^5` in the whole input.

> **Note:** "Only small letters" is the key fact. It means 26 possible letters, so 26 boxes are enough to hold every count, and `c - 'a'` gives each letter its box.

### Questions about the output

- One line per pair, exactly `YES` or `NO`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
tap pat    ->  YES
```

**Why this example?** The simplest anagram: three different letters, each once, in another order.

```text
aab abb    ->  NO
```

**Why this example?** Both words use only `a` and `b`, and the lengths are equal. Only the **counts** differ. A check of "does every letter of `a` appear in `b`" says `YES` wrongly.

```text
ab abc     ->  NO
```

**Why this example?** `b` has an extra letter. Every letter of `a` is in `b`, so again the "appears" check fails. The length check catches it at once.

We will hand run `tap pat`, then look at `aab abb`.

Some observations:

- We need **counts**, not just "is the letter there".
- There are only **26 letters**, so the counts fit in one array of 26 boxes.
- One array is enough: count **up** for `a` and **down** for `b`. Matching letters cancel out.

### Brute force

For each of the 26 letters, count it in `a`, count it in `b`, and compare.

```python
def is_anagram(a, b):
    for ch in "abcdefghijklmnopqrstuvwxyz":
        if a.count(ch) != b.count(ch):
            return False
    return True
```

This is correct. But each `count` walks a whole word, so both words are walked 26 times. For long words that is a lot of repeated work.

### Optimal

Walk each word **once**, using one count array:

1. If the lengths differ, return false.
2. For each letter `c` of `a`: `cnt[c - 'a']++`.
3. For each letter `c` of `b`: `cnt[c - 'a']--`.
4. The words are anagrams exactly when all 26 boxes are 0.

```python
def is_anagram(a, b):
    if len(a) != len(b):
        return False
    cnt = [0] * 26
    for c in a:
        cnt[ord(c) - ord("a")] += 1
    for c in b:
        cnt[ord(c) - ord("a")] -= 1
    for k in range(26):
        if cnt[k] != 0:
            return False
    return True
```

Let's run it by hand on `tap pat`, starting from the first letter of `a`:

- Lengths are 3 and 3. Go on.
- `t` is box 19: `cnt[19] = 1`. `a` is box 0: `cnt[0] = 1`. `p` is box 15: `cnt[15] = 1`.
- Now `pat`: `p` makes `cnt[15] = 0`, `a` makes `cnt[0] = 0`, `t` makes `cnt[19] = 0`.
- Every box is 0. Return true: `YES`.

For `aab abb`: after `aab`, `cnt[0] = 2` and `cnt[1] = 1`. After `abb`, `cnt[0] = 1` and `cnt[1] = -1`. Box 0 is not 0, so the answer is `NO`.

> **Note:** Do not check that the **sum** of the boxes is 0. With equal lengths the sum is always 0. In `aab abb` it is `1 + (-1) = 0`, yet the words are not anagrams. Every box on its own must be 0.

A wrong turn worth seeing: a clever-looking shortcut is "same length and the same sum of letter codes". For `ad` and `bc` the sums are `97 + 100 = 197` and `98 + 99 = 197`, so the shortcut says `YES`, but the words share no letter at all. **Lesson: a single number like a sum mixes the letters together and loses information. Keep one count per letter.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the length check first? Yes.
- Is the array 26 boxes, all starting at 0? Yes, and it is new for every pair.
- Do we add for `a` and subtract for `b`? Yes.
- Do we check **all 26** boxes, not only the letters of `a`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each box going up for a letter of `a` and down for a letter of `b`.

[[visual:anagram-dry-run]]

### What is the time complexity?

Each word is walked once and then 26 boxes are checked, so a pair costs `O(|a| + |b| + 26)`, and the time complexity is `O(total length)` for the whole input.

### What is the space complexity?

26 boxes, which is `O(1)` extra.

### Interesting observations

- The count array turns "same letters in any order" into "same 26 numbers". Order disappears by itself.
- Up for one word and down for the other means we need **one** array, not two, and the final check is simply "all zero".
- The length check is not needed for correctness when we check all 26 boxes, but it answers many pairs instantly.

### Common mistakes

- Checking only that each letter of `a` appears in `b`.
- Checking only the boxes of the letters of `a`, which misses a letter that is only in `b`.
- Comparing the sum of the boxes, or the sum of the letter codes.
- Forgetting to reset the array between pairs.

### Edge cases our tests check

One letter, equal and different; an extra letter in either word; the same set of letters with different counts; equal code sums with no common letter; words of almost 10^5 letters that are anagrams or differ in one letter; and 10,000 short pairs.

### Interview follow-ups

- "How many letters must be deleted to make them anagrams?" Add up the absolute values of the 26 boxes.
- "What if the words can have any character?" Use a box for each of the 256 character codes, or a map.

**Reflection links a new idea to an old one: the anagram check is the count array from the characters chapter, filled from two words in opposite directions.**
