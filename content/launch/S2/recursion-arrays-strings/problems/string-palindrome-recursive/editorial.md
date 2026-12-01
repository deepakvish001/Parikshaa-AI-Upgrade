## Problem

**For each word, print `YES` if it reads the same in both directions and `NO` if not, using a recursive function `isPal(s, i, j)` that compares the outer pair and then checks the inside.**

```text
Input     Output
3         YES
level     NO
abca      YES
z
```

`level` matches on every pair. `abca` matches on the outside (`a` and `a`) but not inside (`b` and `c`). The one-letter word `z` is a palindrome.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For a palindrome, ask "upper and lower case mixed?", "spaces?" and "can the word have one letter?". Here the answers are no, no and yes.

Let's break the statement into its **key parts**:

- We get `t` **words**, one per line, lowercase letters only.
- For each word we print **`YES` or `NO`**.
- `isPal(s, i, j)` looks only at the part `s[i .. j]`. The first call is `isPal(s, 0, n - 1)`.
- The word goes **by reference**. We never build a reversed copy or a substring.

Before any logic, let's write the shape of the code:

```cpp
bool isPal(const string& s, int i, int j) {
    // base case: zero or one letter left
    // recursive case: compare s[i] and s[j], then the inside
}
```

Two indexes describe the part we still have to check. Each call moves both of them one step inwards.

### Questions about the words

- Can a word have one letter? **Yes.** It is a palindrome.
- Can the length be even? **Yes**, and odd too.
- Upper case, digits, spaces? **No.** Only `a` to `z`.
- How long? **Up to 5000 letters**, so up to 2501 calls deep. The total of all words is at most `2·10^5`.

### Questions about the output

- One line per word, `YES` or `NO`, in capitals.

> **Note:** The part `s[i .. j]` can be empty. For `noon`, after the pairs `(0, 3)` and `(1, 2)` we call `isPal(s, 2, 1)`: `i` is already past `j`. That is why the base case is `i >= j`, not `i == j`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
z      ->  YES
```

**Why this example?** One letter. `i = j = 0`, the base case, and no comparison at all.

```text
noon   ->  YES
```

**Why this example?** An even length. Two matching pairs, and then the indexes **cross** (`i = 2, j = 1`). A base case `i == j` would never fire here.

```text
abca   ->  NO
```

**Why this example?** The outer pair matches, so a check that stops after one good pair says `YES`. The mismatch is one step inside. It is the best small test for the recursive case.

We will hand run `level` and `abca`, the first two words of the first sample.

Some observations:

- A word is a palindrome **exactly when** its outer letters are equal **and** the inside is a palindrome.
- One mismatch is enough to say `NO`. We can stop at once.
- Each call checks one pair, so a word of length `n` needs about `n / 2` calls.

### Brute force

Build the reversed word and compare:

```python
answer = "YES" if w == w[::-1] else "NO"
```

This is correct and short. But `w[::-1]` makes a full copy of the word, and it always reads every letter, even when the first pair already differs. We want the check from the lesson, by recursion on two indexes.

### Optimal

We use the **leap of faith**. Suppose `isPal(s, i + 1, j - 1)` correctly answers for the inside. Then `isPal(s, i, j)` only has to check the outer pair:

```python
def is_pal(s, i, j):
    if i >= j:
        return True
    if s[i] != s[j]:
        return False
    return is_pal(s, i + 1, j - 1)
```

There are **two ways to stop**. The base case `i >= j` means at most one letter is left: `True`. A mismatch means the word fails: `False`. Only when the pair matches do we recurse, and then the answer of the inside **is** our answer.

Let's run it by hand on `level` (`n = 5`):

- `isPal(s, 0, 4)`: `s[0] = l`, `s[4] = l`. Equal, go inside.
- `isPal(s, 1, 3)`: `s[1] = e`, `s[3] = e`. Equal, go inside.
- `isPal(s, 2, 2)`: `i >= j`. Base case, `True`. Every frame passes `True` up. Print `YES`.

And on `abca` (`n = 4`):

- `isPal(s, 0, 3)`: `s[0] = a`, `s[3] = a`. Equal, go inside.
- `isPal(s, 1, 2)`: `s[1] = b`, `s[2] = c`. Different. Return `False`. Print `NO`.

> **Note:** For `abca` we never look at a third pair. Recursion with an early `return False` stops the search at the first mismatch, just like `break` in a loop.

A wrong turn worth seeing: a common first try writes `if s[i] == s[j]: return True`. It reads well ("the ends match, so yes"), and it passes `level`, `noon` and `z`. But on `abca` it answers `YES` after the first pair. **Lesson: a matching pair is not an answer, it is permission to look further. Only the base case may say `True`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the base case `i >= j`, so both odd and even lengths stop? Yes.
- Is the first call `isPal(s, 0, n - 1)`, with `n - 1` and not `n`? Yes.
- Do we return the inside answer, `return isPal(s, i + 1, j - 1)`, and not drop it? Yes.
- Is the word passed as `const string&` in C++? Yes, no copy per call.
- Is the depth safe? About 2501 frames for 5000 letters.

[[code-tabs]]

Notice how short this part is. The real work was in the two ways to stop.

## Testing / Reflection

Let's watch the code on the first sample: every pair compared, the base case, and the one mismatch.

[[visual:string-palindrome-recursive-dry-run]]

### What is the time complexity?

A word of length `n` makes at most about `n / 2` calls, each `O(1)`. Over all words that is `O(total length)`, at most `2·10^5` letters, so the time complexity is linear.

### What is the space complexity?

The call stack holds up to about `n / 2` frames for one word, so `O(n)`. The loop version with two indexes needs `O(1)`.

### Interesting observations

- This recursion returns a `bool`, and the answer from the deepest frame travels up **unchanged**. No frame adds anything on the way back.
- The function stops early on a mismatch. The brute force with `w[::-1]` never does.
- The same two-index shape reversed an array in the last problem. There each frame **swapped** its pair; here each frame **compares** it.

### Common mistakes

- Using `s[n - i]` as the mirror: it reads one past the end.
- Returning `True` as soon as one pair matches.
- Base case `i == j` only: even lengths run past each other and the indexes go out of range.
- Passing `s.substr(1, n - 2)` each time: correct, but `O(n²)` copying.

### Edge cases our tests check

One letter, two letters, odd and even palindromes, a mismatch only at the outer pair, only next to the middle, only one step inside, words of 5000 letters, and 1000 words of one letter.

### Interview follow-ups

- "Ignore case and skip spaces, as in `Never odd or even`." Move `i` and `j` past spaces before comparing, and compare lower-case letters.
- "Can you make it a palindrome by deleting at most one letter?" At the first mismatch, try skipping `s[i]` or skipping `s[j]`.

**Reflection links a new idea to an old one: the palindrome loop from the strings chapter, with `i` and `j` walking inwards, is the same check as this recursion; the loop moves the indexes in a `while`, the recursion moves them in the next call.**
