## Problem

**We get one word of lowercase letters. We must count every letter in a count array of `26` boxes, inside a function `countLetters(word)`, so that each letter that appears is printed with its count, from `a` to `z`.**

```text
Input          Output
rasgulla       a 2
               g 1
               l 2
               r 1
               s 1
               u 1
```

The word has two `a`s and two `l`s, and one each of `g`, `r`, `s` and `u`. The letters come out from `a` to `z`, not in the order of the word.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Only lowercase letters?" is the question that tells you how many boxes you need.

Let's break the statement into its **key parts**:

- We get **one word**, only the letters `a` to `z`.
- We return a **count array of `26` boxes**. Box `0` is for `a`, box `25` is for `z`.
- The harness prints the letters with a count **more than `0`**, from box `0` to box `25`. So the order is **alphabet order**, and it comes for free from the order of the boxes.
- A letter that is not in the word is **not printed**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<int> countLetters(const string& word) {
    vector<int> cnt(26, 0);
    // for each letter: find its box, add 1
    return cnt;
}
```

We don't know the body yet. But we know what goes in (a word), what comes out (26 counts), and that the real question is: **which box does a letter go to?**

### Questions about the word

- Can it be empty? **No**. It has at least 1 letter.
- How long can it be? **Up to 10^5 letters.**
- Can letters repeat? **Yes**.
- Can there be capital letters, digits or spaces? **No**. Only `a` to `z`.

### Questions about the letters

- How many different letters can there be? **At most 26.** So the count array never needs more than 26 boxes.
- What is a letter, to the computer? **A small number.** In C++ and Java a `char` is a number: `'a'` is `97`, `'b'` is `98`, and `'z'` is `122`.

> **Note:** That second answer is the key. The letter `'a'` is the number `97`, not `0`. To get box `0` for `a`, we subtract: `'a' - 'a' = 0`, `'b' - 'a' = 1`, `'z' - 'a' = 25`. This is the offset trick from the lesson, used on letters.

### Questions about the output

- One line per letter that appears: the letter, a space, the count. At most 26 lines.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
rasgulla   ->  a 2, g 1, l 2, r 1, s 1, u 1
```

**Why this example?** It has repeats (`a` and `l`), and its first letter is `r`, which is not first in the alphabet. The printed order is clearly not the order of the word.

```text
pizza      ->  a 1, i 1, p 1, z 2
```

**Why this example?** It uses `z`, the last box, and `a`, the first box. Both ends of the count array get checked.

```text
a          ->  a 1
```

**Why this example?** The smallest word. One letter, one line, box `0`.

We will use `rasgulla` for our hand run. It is short, it repeats letters, and its order is mixed.

Some observations:

- Every letter adds `1` to exactly one box. The total of all boxes is the length of the word.
- The order of the letters in the word does not matter for the counts.
- The output order comes from the boxes. Walking box `0` to box `25` is walking `a` to `z`.

### Brute force

The most direct idea: for each letter from `a` to `z`, walk the whole word and count that letter.

```python
for letter in "abcdefghijklmnopqrstuvwxyz":
    c = word.count(letter)
    if c > 0:
        print(letter, c)
```

This is correct, and the order is right because the outer loop goes from `a` to `z`. But it walks the word 26 times. For `10^5` letters that is `2.6·10^6` steps, which is fine here; with a bigger alphabet, or if the question changed, this habit gets slow. And it hides the idea we want: one walk that drops each letter into its box.

### Optimal

We walk the word once. For each letter `ch`, its box is `k = ch - 'a'`, and we do `cnt[k] += 1`. In Python, a letter is not a number, so we write `ord(ch) - ord("a")`.

```python
def count_letters(word):
    cnt = [0] * 26
    for i in range(len(word)):
        ch = word[i]
        k = ord(ch) - ord("a")
        cnt[k] += 1
    return cnt
```

Let's run it by hand on `rasgulla`, starting from index `0`:

- `i = 0`, `ch = r`: `k = 114 - 97 = 17`. `cnt[17] = 1`.
- `i = 1`, `ch = a`: `k = 0`. `cnt[0] = 1`.
- `i = 2`, `ch = s`: `k = 18`. `cnt[18] = 1`.
- `i = 3`, `ch = g`: `k = 6`. `cnt[6] = 1`.
- `i = 4`, `ch = u`: `k = 20`. `cnt[20] = 1`.
- `i = 5`, `ch = l`: `k = 11`. `cnt[11] = 1`.
- `i = 6`, `ch = l`: `k = 11` again. `cnt[11] = 2`.
- `i = 7`, `ch = a`: `k = 0` again. `cnt[0] = 2`.

Now the harness walks the boxes from `0` to `25` and prints the full ones: box `0` is `a 2`, box `6` is `g 1`, box `11` is `l 2`, box `17` is `r 1`, box `18` is `s 1`, box `20` is `u 1`. That is the expected output.

A wrong turn worth seeing: a first try often writes `cnt[ch]++`, with no `- 'a'`. In C++ and Java this compiles, because a `char` is a number. But `'r'` is `114`, and the array has only boxes `0` to `25`. Java stops with `ArrayIndexOutOfBoundsException`; C++ writes into memory that is not ours. Another wrong turn is printing while walking the word, the first time each letter is met. The counts are right, but `rasgulla` prints `r` first. **Lesson: the box number is the letter minus `'a'`, and alphabet order comes from walking the boxes, not the word.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the array have exactly `26` boxes? Yes.
- Is the box `ch - 'a'`, so `a` is `0` and `z` is `25`? Yes.
- Does every letter of the word get counted, the last one too? Yes, `i` goes up to `len(word) - 1`.
- Do we return the array? Yes; the harness does the printing.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, letter by letter: which box each letter goes to, and how the boxes fill.

[[visual:letters-of-a-word-dry-run]]

### What is the time complexity?

One walk over the word, and each step is one subtraction and one add, so the time complexity is `O(n)`. The harness then walks `26` boxes, which is `O(1)`.

### What is the space complexity?

`O(1)` extra: 26 boxes, whatever the length of the word.

### Interesting observations

- A letter is a small number, and `ch - 'a'` turns `a..z` into `0..25`. It is the same offset trick as `x + 50` for temperatures from `-50`.
- The output is sorted, but we never sorted anything. The boxes are already in order.
- The 26 counts add up to the length of the word: a quick check when you debug.

### Common mistakes

- Using `cnt[ch]` instead of `cnt[ch - 'a']`: out of range in Java, memory damage in C++.
- Printing in the order of the word instead of the order of the boxes.
- Making `25` boxes instead of `26`, so `z` has no box.
- In Python, writing `word[i] - "a"`, which is an error: use `ord`.

### Edge cases our tests check

A one-letter word, the letters `a` and `z`, every letter from `a` to `z`, a word in reverse alphabet order, one letter repeated `100000` times, and long random words.

### Interview follow-ups

- "Are two words anagrams?" Count both words and compare the 26 boxes.
- "Capital letters too?" Use 52 boxes, or turn every letter to lowercase first.

**Reflection links a new idea to an old one: a letter is just a small number, so the count array from the lesson works on words with one subtraction.**
