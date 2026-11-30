## Problem

**For each code word, print it backwards: its last character first and its first character last. Write the function `reverseWord(s)`, which returns a new string.**

```text
Input          Output
3              iahc
chai           Z
Z              7sub
bus7
```

`chai` read from the back is `i`, `a`, `h`, `c`. `Z` has one character, so it does not change. In `bus7` the digit `7` is last, so it comes first.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For strings, the first two questions are always the same: can the string be empty, and how long can it be?

Let's break the statement into its **key parts**:

- We get `t` **code words**, one per line.
- For each word we print **one new word**: the same characters in the **opposite order**.
- The function **returns** the answer. It does not print it. The program around it prints.
- Every character keeps its form. A capital `A` stays a capital `A`; only its place changes.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string reverseWord(const string& s) {
    // build a new string: last character of s first, first character last
}
```

We don't know the body yet. But we know what goes in (one word), what comes out (one word of the same length), and that we need the length `n` to know where the word ends.

### Questions about the words

- Can a word be empty? **No**. Every word has at least 1 character.
- How long can a word be? **Up to 50 characters.**
- Which characters can appear? **Letters and digits.** No spaces, so `cin >> s` reads one whole word.
- Can a word read the same both ways? **Yes**, like `noon`. Then the answer equals the word.

> **Note:** The length of the answer is always the length of the word. That gives a free check: if your output is one character longer or shorter, a loop boundary is wrong.

### Questions about the output

- One line per word, in the order of the input.
- Nothing else on the line: no spaces, no quotes.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
chai   ->  iahc
```

**Why this example?** It is the simplest normal case: four different letters, so every position is easy to follow.

```text
Z      ->  Z
```

**Why this example?** A word of length 1. Here the first and the last index are both 0. A loop with a wrong boundary often breaks exactly here.

```text
bus7   ->  7sub
```

**Why this example?** It mixes letters and a digit, and the digit moves from the back to the front. It reminds us that a digit is just a character here: we do not treat `7` as a number.

We will hand run `chai`. It is short, all four characters are different, and we can see every step.

Some observations:

- The character at index `0` must go to the **end** of the answer, and the character at index `n − 1` must go to the **front**.
- In general, box `i` of the word goes to box `n − 1 − i` of the answer. For `chai`, `n = 4`, so box `0` goes to box `3`, box `1` to box `2`, and so on.
- We must look at **every** character once. A reversed word depends on all of them.

### Brute force

The first idea many people have: walk the word from the front as usual, and put each new character **in front** of what we have built so far.

```python
def reverse_word(s):
    r = ""
    for ch in s:
        r = ch + r
    return r
```

For `chai`: `r` becomes `c`, then `hc`, then `ahc`, then `iahc`. It is correct. But `ch + r` makes a **brand new string** and copies all of `r` into it each time. For a word of length `n` that is about `n^2 / 2` character copies. With 50 characters it is fine; the habit is not.

### Optimal

Instead of walking forwards and adding at the front, walk **backwards** and add at the **end**. Adding at the end of a string is cheap.

The last index is `n − 1`, and the first is `0`. So the loop is `for (i = n − 1; i >= 0; i--)`.

```python
def reverse_word(s):
    n = len(s)
    r = ""
    for i in range(n - 1, -1, -1):
        r += s[i]
    return r
```

Let's run it by hand on `chai`, `n = 4`, starting from the first index the loop visits:

- `i = 3`: `s[3] = 'i'`. `r = "i"`.
- `i = 2`: `s[2] = 'a'`. `r = "ia"`.
- `i = 1`: `s[1] = 'h'`. `r = "iah"`.
- `i = 0`: `s[0] = 'c'`. `r = "iahc"`.
- `i = -1`: the condition `i >= 0` is false, the loop stops. We return `iahc`.

> **Note:** In Java a `String` cannot change. `r = r + c` in a loop builds a new String every round. Use a `StringBuilder`: `r.append(s.charAt(i))`, and `r.toString()` at the end.

A wrong turn worth seeing: "to reverse in place, swap box `i` with box `n − 1 − i` for every `i`". On `chai` the first two swaps give `iahc`. Then `i = 2` swaps boxes `2` and `1` back, and `i = 3` swaps boxes `3` and `0` back: the word is `chai` again. **Lesson: when you swap pairs, stop in the middle (`i < n − 1 − i`). Every pair must be swapped exactly once.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the loop start at `n − 1`, not `n`? `s[n]` is past the end.
- Does it stop after `i = 0`? The condition is `i >= 0`, not `i > 0`, or the first character is lost.
- In C++ do we keep `n` as an `int`? `s.size()` is unsigned, and `i >= 0` is always true for an unsigned `i`, so the loop would never end.
- Does the function return the new string on every path? Yes, one `return` after the loop.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each index, each character added, and each printed word.

[[visual:reverse-word-dry-run]]

### What is the time complexity?

Each character of a word is read once and added once, so one word costs `O(n)`. All words together cost `O(total length)`, and the time complexity is linear in the size of the input.

### What is the space complexity?

`O(n)` for the new string of one word. We also keep the output text, which is as long as the input.

### Interesting observations

- Box `i` goes to box `n − 1 − i`. The two indices always add up to `n − 1`. This one fact gives both the loop and the in-place swap.
- A word that reads the same both ways is exactly a word equal to its own reverse. That is how a palindrome check can be written.
- Adding at the end is cheap; adding at the front copies everything. Choose the direction of the loop so you always add at the end.

### Common mistakes

- Starting at `i = n` or running `i <= n`. Java throws `StringIndexOutOfBoundsException`; C++ reads a box that is not part of the word.
- Stopping at `i > 0`, which drops the first character.
- Swapping for every `i` instead of only the first half, which gives back the same word.
- Using an unsigned `i` in C++ with `i >= 0`: the loop never stops.

### Edge cases our tests check

Words of length 1, words of length 2, the longest words of 50 characters, words that read the same both ways, words of only digits, capital and small forms of one letter, and 10,000 words in one test.

### Interview follow-ups

- "Reverse the string in place, with no new string." Swap `s[i]` and `s[n − 1 − i]` while `i < n − 1 − i`. In Java, do it in a `char[]` from `s.toCharArray()`.
- "Is the word a palindrome?" Compare `s[i]` with `s[n − 1 − i]` for the first half; stop at the first difference.

**Reflection links a new idea to an old one: reversing a word is the same backward loop we used to reverse an array, because a string is a row of characters.**
