## Problem

**We get a word of lowercase letters. We must print, in alphabet order, every letter from `a` to `z` that never appears in it, or `NONE` if all 26 appear. We write this inside a function `missingLetters(s)`.**

```text
Input                            Output
hockeyplayersjumpforgoldmedal    binqtvwxz
```

The word uses 17 different letters. The other 9 never appear, so we print them from `b` to `z`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "What do I print if nothing is missing?" is the question people forget, and here it has its own answer: `NONE`.

Let's break the statement into its **key parts**:

- We get **one word** with **only lowercase letters**.
- We care about **whether** a letter appears, **not how often**.
- We print the **missing** letters, in **alphabet order**, with **no spaces**.
- If no letter is missing, we print **`NONE`**, never an empty line.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string missingLetters(const string& s) {
    string res;
    // add every letter that never shows up in s, from 'a' to 'z'
    if (res.empty()) return "NONE";
    return res;
}
```

We don't know how to find the missing letters yet. But we know what goes in (a word), what comes out (a short string or `NONE`), and that the `NONE` check comes at the very end.

### Questions about the word

- Can it be empty? **No**. It has at least 1 letter.
- How long can it be? **Up to 10^5 letters.**
- Can a letter repeat? **Yes**. `mississippi` has four `s`.
- Can it have capitals or digits? **No**. So `c − 'a'` is always between 0 and 25.

### Questions about the answer

- How long can it be? **At most 25 letters**, because the word has at least one letter.
- Can it be empty? **No**. An empty answer becomes `NONE`.

> **Note:** The order "`a` to `z`" is a gift. If we look at the letters in alphabet order, the answer comes out sorted without any sorting.

### Questions about the output

- One line: the missing letters joined together, or the word `NONE`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
aeiou   ->  bcdfghjklmnpqrstvwxyz
```

**Why this example?** It is easy to check by eye: only the five vowels appear, so the answer is the 21 consonants.

```text
abcdefghijklmnopqrstuvwxy   ->  z
```

**Why this example?** Only the **last** letter is missing. A loop that stops one box early never checks `z` and prints `NONE` here.

```text
jackfruitvendorsquizmybigwaxyhelp   ->  NONE
```

**Why this example?** Every letter appears. This is the "no answer" case, and it needs its own output.

We will use the first sample, `hockeyplayersjumpforgoldmedal`, for our hand run. It has repeats and nine missing letters spread over the alphabet, including `z`.

Some observations:

- There are only **26 possible letters**, and each has a position `c − 'a'` from 0 to 25.
- So 26 boxes are enough to remember which letters we have seen.
- Walking the boxes from 0 to 25 and turning the index back into a letter with `'a' + i` gives the missing letters **already in order**.

### Brute force

The most direct idea: for each of the 26 letters, walk the whole word and look for it.

```python
for letter in "abcdefghijklmnopqrstuvwxyz":
    found = False
    for c in s:
        if c == letter:
            found = True
    if not found:
        res += letter
```

This is correct. But it reads the word **26 times**. For 10^5 letters that is 2.6 million steps. It works here, but we can read the word just **once**.

### Optimal

We use the lesson's **26-box array** with the index `c − 'a'`. This time each box only needs to say yes or no, so it holds `true` or `false`.

1. `seen[0..25]` all start `false`.
2. For every letter `c` of the word: `seen[c − 'a'] = true`.
3. For `i` from 0 to 25: if `seen[i]` is still `false`, add `'a' + i` to the answer.
4. If the answer is empty, return `NONE`.

Let's run it by hand on `hockeyplayersjumpforgoldmedal`. Starting from index 0, the first pass sees `h` (box 7), `o` (box 14), `c` (box 2), `k` (box 10), `e` (box 4), `y` (box 24), and so on. When a letter comes again, like the second `o`, its box is already `true` and simply stays `true`. After the pass, 17 boxes are `true`.

Now the second loop, from box 0:

- Box 0 (`a`) is `true`. Skip.
- Box 1 (`b`) is `false`. The answer is `b`.
- Boxes 2 to 7 are `true`. Box 8 (`i`) is `false`: `bi`.
- Box 13 (`n`): `bin`. Box 16 (`q`): `binq`. Box 19 (`t`): `binqt`.
- Boxes 21, 22 and 23 (`v`, `w`, `x`): `binqtvwx`.
- Box 24 (`y`) is `true`. Box 25 (`z`) is `false`: `binqtvwxz`.

The answer is `binqtvwxz`, as expected.

A wrong turn worth seeing: some people write the second loop as `i < 25`, thinking "the last letter is 25". Then box 25 is never checked. On our sample the answer loses its `z`, and on the word `abcdefghijklmnopqrstuvwxy` the answer becomes `NONE`. **Lesson: 26 boxes have indexes 0 to 25, so the loop runs while `i < 26`, or `i <= 25`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does every box start `false`? Yes.
- Is the index `c − 'a'`, not `c`? Yes, `c` alone would be 97 or more.
- Does the second loop check all 26 boxes? Yes, `i < 26`.
- Do we return `NONE` when nothing is missing? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the second loop on the first sample: each box that is still `false`, and the answer as it grows.

[[visual:missing-letters-dry-run]]

### What is the time complexity?

The first pass is one step per letter, and the second loop is always 26 steps, so the time complexity is `O(n + 26)`, which is `O(n)`.

### What is the space complexity?

`O(1)` extra: 26 boxes, whatever the length of the word.

### Interesting observations

- A count array can store `true`/`false` instead of counts when only "present or not" matters.
- Walking the boxes in index order gives sorted output for free.
- The answer is never longer than 25 letters, even for a word of 10^5 letters.

### Common mistakes

- Printing an empty line instead of `NONE`.
- Testing `seen[i]` instead of `!seen[i]`, which prints the letters that appear.
- Stopping the second loop at `i < 25`, so `z` is never checked.
- Using `c` as the index instead of `c − 'a'`.

### Edge cases our tests check

A single letter, only `z` missing, only `a` missing, every letter in a random order, every letter backwards, one letter repeated, and words of 10^5 letters with and without every letter.

### Interview follow-ups

- "Is the word a pangram (does it use every letter)?" It is exactly when the answer is `NONE`.
- "How many letters must we add to make it a pangram?" The length of the answer, or 0 for `NONE`.

**Reflection links a new idea to an old one: the 26-box array is a count array, and asking "which box is still zero?" is how we find what is missing.**
