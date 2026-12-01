## Problem

**Count how many times each lowercase letter appears in a word, and print every letter that appears with its count, in alphabet order. Use a function `countLetters` that returns 26 counts.**

```text
Input       Output
dussehra    a 1
            d 1
            e 1
            h 1
            r 1
            s 2
            u 1
```

`s` appears twice, every other letter once. The lines go `a`, `d`, `e`, ... in alphabet order, not in the order of the word.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Only lowercase?" decides how many boxes you need.

Let's break the statement into its **key parts**:

- We get **one word** of lowercase letters only.
- We print **one line per letter that appears**: the letter, a space, the count.
- The lines are in **alphabet order**. This is important: `a` before `d`, even if `d` comes first in the word.
- A letter that **does not appear** is **not printed**. No `b 0` lines.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<int> countLetters(const string& s) {
    vector<int> cnt(26, 0);
    // fill cnt: box 0 for 'a', ..., box 25 for 'z'
    return cnt;
}
```

We don't know the body yet. But we know the answer for the whole word fits in 26 numbers.

### Questions about the word

- Can it be empty? **No**. It has at least 1 letter.
- How long can it be? **Up to 10^5 letters.** A count can be as big as 10^5, which fits in an `int`.
- Can it have capitals, digits or spaces? **No**. Only `a` to `z`.
- Can every letter of the alphabet appear? **Yes**. Then all 26 lines are printed.

> **Note:** "Only lowercase" is what makes 26 boxes safe. With a capital `H`, `'H' - 'a'` is -25, a box that does not exist.

### Questions about the output

- Between 1 and 26 lines.
- Each line is a **letter**, not its code: `a 1`, not `97 1`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
aaaa   ->  a 4
```

**Why this example?** It is the simplest case: one letter, one line. It also shows that we print the count, not the letters themselves.

```text
zzza   ->  a 1
           z 3
```

**Why this example?** `z` comes first in the word but last in the output. It catches code that prints in the order the letters are seen.

```text
dussehra   ->  a 1, d 1, e 1, h 1, r 1, s 2, u 1
```

**Why this example?** It has a repeat (`s`), letters from both ends of the alphabet, and 19 letters that never appear. We will use it for our hand run.

Some observations:

- There are only **26 possible letters**, however long the word is.
- `'a'..'z'` are codes 97 to 122 **in order**, so `c - 'a'` is 0 to 25: exactly a box number.
- If we walk the boxes from 0 to 25, the **alphabet order comes for free**.

### Brute force

The most direct idea: for each of the 26 letters, walk the word and count it.

```python
for letter in "abcdefghijklmnopqrstuvwxyz":
    k = 0
    for c in s:
        if c == letter:
            k += 1
    if k > 0:
        print(letter, k)
```

This is correct, and it even prints in alphabet order. But it reads the whole word 26 times: about 2.6 million steps for 10^5 letters. That is fine here, but the same idea with 128 characters, or with many words, gets slow.

### Optimal

Let's read the word **once**. Keep 26 boxes, all 0. For each letter `c`, the box is `c - 'a'`, and we add 1 to it.

```python
def count_letters(s):
    cnt = [0] * 26
    for c in s:
        idx = ord(c) - ord("a")
        cnt[idx] += 1
    return cnt
```

Then print: walk `i` from 0 to 25, and for every box above 0 print the letter `'a' + i` and `cnt[i]`.

Let's run it by hand on `dussehra`, starting from index 0:

- `d`: 100 - 97 = 3, so `cnt[3]` becomes 1.
- `u`: box 20 becomes 1. `s`: box 18 becomes 1. `s` again: box 18 becomes 2.
- `e`: box 4 becomes 1. `h`: box 7. `r`: box 17. `a`: box 0.
- Printing: box 0 (`a 1`), box 3 (`d 1`), box 4 (`e 1`), box 7 (`h 1`), box 17 (`r 1`), box 18 (`s 2`), box 20 (`u 1`). The other 19 boxes are 0 and print nothing.

> **Note:** This is the count array from the arrays module. The only new part is the shift: the value `c` becomes the box `c - 'a'`.

A wrong turn worth seeing: a common first try writes `cnt[c]++`. In C++ and Java that compiles, because `c` is a number. But `'a'` is 97, and the array has 26 boxes. Java stops with `ArrayIndexOutOfBoundsException`, and C++ quietly writes outside the array. **Lesson: the box is the position `c - 'a'`, not the code `c`. Test with `a` and `z`, the two ends.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do all 26 boxes start at 0? Yes.
- Is the index `c - 'a'`, never `c`? Yes.
- Does the print loop go from 0 to 25 **inclusive** (`i < 26`)? Yes, so `z` is not lost.
- Do we skip boxes with count 0? Yes.
- Do we print `(char)('a' + i)`, not the number `'a' + i`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each letter, its box, and the box's new count.

[[visual:count-letters-dry-run]]

### What is the time complexity?

One pass over the word, `O(1)` per letter, then 26 boxes to print. The time complexity is `O(n + 26)`, which is `O(n)`.

### What is the space complexity?

`O(26)` for the boxes, which is `O(1)`: it does not grow with the word.

### Interesting observations

- The array is **sorted by letter for free**. No sorting needed, because the box number is the alphabet order.
- The same 26 boxes answer many questions: the most common letter, the missing letters, whether two words use the same letters.
- For any character, not only lowercase, use 128 boxes and the code itself as the index: `cnt[(int)c]`.

### Common mistakes

- `cnt[c]` instead of `cnt[c - 'a']`: out of bounds.
- Printing all 26 boxes, zeros included.
- Printing `'a' + i` without the cast, which shows 97 instead of `a`.
- Printing in the order the letters are first seen, not in alphabet order.

### Edge cases our tests check

A single `a`, a single `z`, one letter repeated 100,000 times, every letter once (also backwards), only `a` and `z`, counts bigger than 9, equal counts, and long words with only 3 different letters.

### Interview follow-ups

- "Which letter appears most often? On a tie, the earliest." Walk the boxes and keep the best with a strict `>`.
- "Do two words use exactly the same letters?" Count both and compare the 26 boxes.

**Reflection links a new idea to an old one: `cnt[c - 'a']` is the count array you already know, with the letter's position as the index.**
