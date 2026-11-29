## Problem

**We get a word of lowercase letters and a number `k`. Every letter must move `k` places forward in the alphabet, going round from `z` back to `a`. We write this inside a function `shiftWord(s, k)` and return the new word.**

```text
Input          Output
wizard         zlcdug
29
```

`29` places is one full turn of `26` plus `3` more, so every letter moves `3` places. The `z` in the middle goes round the end and becomes `c`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here one question, "how big can `k` be?", decides the whole solution.

Let's break the statement into its **key parts**:

- We get a **word** `s`. It has **only lowercase letters**, so every character is between `a` and `z`.
- We get a number `k`, the **number of places** every letter moves **forward**.
- After `z` comes `a` again. The alphabet is a **circle**, not a line.
- We **return a new word** of the same length. The harness prints it.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string shiftWord(const string& s, int k) {
    string res = s;
    // change every res[i] to the letter k places after s[i]
    return res;
}
```

We don't know the formula yet. But we know what goes in (a word and a number), what comes out (a word of the same length), and that each letter is handled on its own.

### Questions about the word

- Can it be empty? **No**. It has at least 1 letter.
- How long can it be? **Up to 10^5 letters.**
- Can it have capital letters, digits or spaces? **No**. Only `a` to `z`.

### Questions about `k`

- Can `k` be 0? **Yes**. Then the word stays the same.
- How big can it be? **Up to 10^9.** That is far more than 26.
- Does it fit in an `int`? **Yes**. 10^9 is below 2^31 − 1, and so is 10^9 + 25.

> **Note:** "Can `k` be bigger than 26?" is the question that matters most. If you assume `k` is small, your code may work on every example you try and still fail the judge.

### Questions about the output

- One word, same length, only lowercase letters. Nothing else on the line.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
cab, k = 1   ->  dbc
```

**Why this example?** It is the easiest one. Every letter moves one place, and nothing goes past `z`.

```text
xyz, k = 3   ->  abc
```

**Why this example?** Every letter goes past `z` and must come round to the start. A solution that forgets the circle prints characters that are not letters.

```text
wizard, k = 29   ->  zlcdug
```

**Why this example?** It mixes normal letters with a wrap (`z`), and `k` is bigger than 26. It covers both traps, and it is short enough to run by hand. We will use it for our hand run.

Some observations:

- Moving **26 places** brings every letter back to itself. So moving `29` places is the same as moving `3`. Only **`k % 26`** matters.
- It is easier to work with the **position** of a letter than with its code. The position is `c − 'a'`: `0` for `a`, `25` for `z`.
- A new position past `25` must go round. Taking `% 26` of the new position does exactly that.

### Brute force

The most direct idea copies what we do by hand: move each letter **one place at a time**, `k` times. One step turns `z` into `a` and every other letter into the next one.

```python
for _ in range(k):
    for i in range(len(letters)):
        if letters[i] == "z":
            letters[i] = "a"
        else:
            letters[i] = chr(ord(letters[i]) + 1)
```

This is correct. But `k` can be 10^9, and the word can have 10^5 letters. That is 10^14 steps, which would take days. Even if we first cut `k` to `k % 26`, we still repeat the same small step up to 25 times for every letter. Let's do each letter in **one** step.

### Optimal

We use the lesson's two tools: **position** `c − 'a'` and **wrap** with `% 26`.

1. Compute `shift = k % 26` once, before the loop.
2. For every letter `c`: `pos = c − 'a'`.
3. The new position is `newPos = (pos + shift) % 26`.
4. The new letter is `'a' + newPos`.

```python
def shift_word(s, k):
    shift = k % 26
    res = []
    for c in s:
        pos = ord(c) - ord("a")
        new_pos = (pos + shift) % 26
        res.append(chr(ord("a") + new_pos))
    return "".join(res)
```

In C++ and Java, `c − 'a'` works directly on a `char`. In Java the sum `'a' + newPos` is an `int`, so we write `(char) ('a' + newPos)`.

Let's run it by hand on `wizard` with `k = 29`. First `shift = 29 % 26 = 3`. Now each letter, starting from index 0:

- `w`: `pos = 22`, `(22 + 3) % 26 = 25`, so `z`.
- `i`: `pos = 8`, `(8 + 3) % 26 = 11`, so `l`.
- `z`: `pos = 25`, `(25 + 3) % 26 = 2`, so `c`. This is the wrap.
- `a`: `pos = 0`, `(0 + 3) % 26 = 3`, so `d`.
- `r`: `pos = 17`, `(17 + 3) % 26 = 20`, so `u`.
- `d`: `pos = 3`, `(3 + 3) % 26 = 6`, so `g`.

The answer is `zlcdug`, as expected.

A wrong turn worth seeing: some people skip positions and write `(c + k) % 26` on the **code**. For `a`, the code is `97`, and `97 % 26 = 19`, so even with `k = 0` the letter `a` turns into `t`. Others write `c − 'a' + k` and subtract `26` once if it passes `25`. That works for small `k`, but for `k = 29` and `z` it gives `25 + 29 − 26 = 28`, which is still past `z`. **Lesson: change the letter into a position first, wrap with `% 26`, and only then change it back into a letter.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we take `k % 26` so `k` never makes a huge position? Yes.
- Do we subtract `'a'` before the `% 26`, not after? Yes.
- Do we add `'a'` back to get a letter? Yes.
- In Java, do we cast the `int` back to `char`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, one letter at a time: its position, the new position, and the new letter.

[[visual:caesar-shift-dry-run]]

### What is the time complexity?

The loop does a fixed number of steps for each letter, so the time complexity is `O(n)` for a word of `n` letters. The size of `k` does not matter, because we use `k % 26`.

### What is the space complexity?

`O(n)` for the new word. We cannot do better, because we must return it.

### Interesting observations

- A circle of 26 boxes means "add, then `% 26`". The same idea works for clock hours (`% 12`) and days of the week (`% 7`).
- Taking `k % 26` once before the loop keeps every number small, so even a 10^9 shift needs no special care.
- Moving `25` places forward is the same as moving `1` place backward.

### Common mistakes

- Forgetting `% 26`, so `z` turns into `{` or worse.
- Taking `% 26` of the character code instead of the position.
- Moving backward by mistake with `pos − shift`.
- In Java, printing `'a' + newPos` without the `(char)` cast, which prints a number.

### Edge cases our tests check

`k = 0`, `k = 26` and `k = 52` (no change), words where every letter wraps, the whole alphabet, a single letter, `k = 10^9`, and words of 10^5 letters.

### Interview follow-ups

- "How do you decode the word?" Move `k` places backward: `(pos − shift + 26) % 26`.
- "What if the word has capital letters too?" Check the group first, and use `'A'` as the base for capital letters.

**Reflection links a new idea to an old one: a letter is a number in a circle of 26, so "move and wrap" is the same `% 26` you used for remainders.**
