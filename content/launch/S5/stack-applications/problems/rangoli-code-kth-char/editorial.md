## Problem

**A code like `3[x2[yz]]` stands for a pattern: `k[...]` repeats what is inside `k` times. For each code `s` and position `p`, print the `p`-th character of the decoded pattern, or `-` if it is too short. The pattern can be longer than `10^18`, so it must never be built.**

```text
Input          Output
3              b
2[ab]c 4       y
3[x2[yz]] 9    -
a2[b] 5
```

`2[ab]c` is `ababc`; its 4th character is `b`. `3[x2[yz]]` is `xyzyz` three times; position 9 is `y`. `a2[b]` is `abb`, too short for position 5, so the answer is `-`.

## Understand The Problem

Let's not jump to code. Decoding nested repeats is a classic stack exercise, and the usual solution builds the decoded string. Here that is impossible, and seeing **why** is the first step.

> **Note:** In an interview, when the output is "one character of a huge string", the question to ask is "how long can the string get?" If the answer is "longer than memory", the solution must work with **lengths**, not with the string itself.

Let's break the statement into its **key parts**:

- A **letter** is one character of the pattern.
- A **block** `k[...]` is `k` copies of its inside. Blocks **nest**.
- A multiplier `k` is from 1 to 999 and can have **two or three digits**.
- We want **one** character, at position `p`, counted **from 1**.
- If the pattern is shorter than `p`, print **`-`**.
- Nesting can be **tens of thousands** of levels deep, so no recursion.
- Lengths can pass `2^64`; we **cap** them at `2 · 10^18`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
char kthChar(const string& s, long long p) {
    // pass 1: with a stack, find each block's matching ']' and its decoded inside length
    // pass 2: walk from the left, skipping whole blocks by length, stepping into the one that holds p
}
```

We don't know every line yet. But we know there are two passes, and that neither of them builds the pattern.

### Questions about the input

- Can a code have no blocks at all, like `abc`? **Yes.**
- Can a block be empty, like `3[]`? **No.**
- Can a multiplier be `0`? **No**, it is from 1 to 999.
- Can a multiplier have more than one digit? **Yes**: `12[a]` is twelve `a`s.
- How long can all codes be together? **200000 characters.**
- How big can `p` be? **Up to `10^18`.**

### Questions about the size

- How long can a decoded pattern be? **Astronomically long.** `999[999[999[999[999[999[999[ab]]]]]]]` is about `2 · 10^21` characters, more than `2^64 ≈ 1.8 · 10^19`.
- So can we store exact lengths in 64 bits? **No.** But we don't need to. Any length that is at least `2 · 10^18` is "longer than every `p`", and that is all we ever ask about it.

> **Note:** Capping is the trick that makes big lengths safe. Store `min(true length, CAP)` with `CAP = 2 · 10^18`. Because `p ≤ 10^18 < CAP`, a capped length still answers "is `p` inside?" correctly. And the sums and products we form never overflow, as long as we check before multiplying.

### What does "position" mean here?

Positions count from 1, like the dots on Meera's border: the first dot is position 1, not 0. So for `abc`, position 1 is `a` and position 3 is `c`, and position 4 does not exist. Every formula below keeps `p` 1-based. When we need a remainder, we switch to 0-based for one moment and come back, as you will see.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
2[ab]c, p = 4     ->  ab ab c       ->  b
```

**Why this example?** It shows the two kinds of pieces at the top level: a block (length `2 · 2 = 4`) and a letter (length 1). Position 4 is inside the block, at position 2 of the second copy. Since every copy is the same, position 4 of the block is position 2 of `ab`.

```text
3[x2[yz]], p = 9  ->  xyzyz xyzyz xyzyz   ->  y
```

**Why this example?** It needs two steps down. The outer block's inside is `x2[yz]`, length 5. Position 9 is position 4 of a copy. Inside the copy, `x` uses up position 1, and position 3 of `2[yz]` (length 4) is position 1 of `yz`, which is `y`.

```text
a2[b], p = 5      ->  abb               ->  -
```

**Why this example?** The pattern has only 3 characters. We must find the total length first, to answer `-` without walking off the end.

We will use the first sample, all three lines, for the hand run.

Some observations:

- To know where `p` falls, we only need the **length** of each piece, not its characters.
- The length of a block depends on the length of its inside, which depends on the blocks inside it. The **innermost** blocks must be finished first. That is LIFO: a stack.
- All copies of a block are identical. So "position `p` in `k` copies of length `L`" is "position `((p - 1) mod L) + 1` in one copy".
- Every step down goes into a smaller part of the code. So we never look at a character of the code twice.

### Brute force

The most direct idea is to decode the whole pattern with a stack of partial strings: at `[` push a new empty string, at `]` pop it, repeat it `k` times and append it to the string below.

```python
for c in s:
    if c is a digit:  k = k * 10 + digit
    elif c == "[":    push ("", k); k = 0
    elif c == "]":    part, mult = pop(); top += part * mult
    else:             top += c
answer = text[p - 1] if p <= len(text) else "-"
```

This is our brute solution for small tests, and it is a good way to understand the codes. But `999[999[999[a]]]` already makes a string of about `10^9` characters, and our big codes make strings of `10^21` characters and more. No computer can hold them.

A smarter-looking idea: do not store the string, just **walk** it. Keep a stack of "which block am I in, and how many copies are left", and count characters until you reach `p`. This uses little memory, and it is correct. But it takes about `p` steps, and `p` can be `10^18`. At a billion steps per second, that is about 30 years.

Both ideas spend time on the characters of the pattern. We need an idea that spends time on the characters of the **code**: at most `2 · 10^5` of them.

### Optimal

**Pass 1: lengths with a stack.** Walk the code once, left to right. Keep `cur`, the decoded length of the current level so far, and a stack of frames. A frame remembers what we need to finish a block when its `]` arrives: where the `[` was, the length of the level before the block, and the multiplier.

- **Digit:** `k = k * 10 + digit`. (Multi-digit multipliers are built here.)
- **`[` at index `i`:** push `(i, cur, k)`. Start the inside: `cur = 0`, `k = 0`.
- **Letter:** `cur = cur + 1` (capped).
- **`]` at index `i`:** pop `(o, before, mult)`. Now `cur` is the decoded length of the inside. Save `match[o] = i` and `body[o] = cur`. The level we return to now has length `before + mult · cur` (capped).

At the end, `cur` is the total length.

**Pass 2: find the character.** If `p > total`, answer `-`. Otherwise walk from the start of the code with an index `i`:

- **Letter:** if `p == 1`, this letter is the answer. Otherwise `p = p - 1` and move on.
- **Block** `k[` with its `[` at `o`: its size is `k · body[o]` (capped).
  - If `p ≤ size`, the answer is inside. Set `p = (p - 1) % body[o] + 1` and jump to `i = o + 1`, the first character inside.
  - Otherwise skip the whole block: `p = p - size`, `i = match[o] + 1`.

There is no need to know where a block's inside ends during pass 2: the answer is guaranteed to be inside once we step in, so the walk always finds its letter before reaching the `]`. In other words, pass 2 never meets a `]` at all: every `]` it could meet belongs to a block it skipped with one jump, or to a block it stepped into, whose answer lies before that `]`.

Here is pass 1 in Python:

```python
for i in range(n):
    c = s[i]
    if c.isdigit():
        k = k * 10 + int(c)
    elif c == "[":
        stack.append((i, cur, k))
        cur = 0
        k = 0
    elif c == "]":
        o, before, mult = stack.pop()
        match[o] = i
        body[o] = cur
        cur = min(CAP, before + min(CAP, mult * cur))
    else:
        cur = min(CAP, cur + 1)
```

In Python, `mult * cur` cannot overflow, so `min` is enough. In C++ and Java, `mult * cur` could overflow before we take the minimum, so the references use a helper `capMul(k, len)` that first checks `len > CAP / k` and returns `CAP` in that case.

Let's run it by hand on the first sample.

Line 1, `2[ab]c`, `p = 4`:

```text
pass 1
i=0 '2'   k = 2
i=1 '['   push (1, 0, 2); cur = 0
i=2 'a'   cur = 1
i=3 'b'   cur = 2
i=4 ']'   pop (1, 0, 2): body[1] = 2, match[1] = 4, cur = 0 + 2*2 = 4
i=5 'c'   cur = 5                                    total = 5
pass 2    p = 4 <= 5
i=0       block 2[ at o=1, size 2*2 = 4, p = 4 <= 4: p = (4-1) % 2 + 1 = 2, i = 2
i=2 'a'   p != 1: p = 1
i=3 'b'   p == 1: answer b
```

Line 2, `3[x2[yz]]`, `p = 9`:

```text
pass 1
'3' '[' at 1    push (1, 0, 3); cur = 0
'x'             cur = 1
'2' '[' at 4    push (4, 1, 2); cur = 0
'y' 'z'         cur = 2
']' at 7        pop (4, 1, 2): body[4] = 2, cur = 1 + 2*2 = 5
']' at 8        pop (1, 0, 3): body[1] = 5, cur = 0 + 3*5 = 15     total = 15
pass 2    p = 9
block 3[ at o=1, size 15, p <= 15: p = (9-1) % 5 + 1 = 4, i = 2
'x'       p = 3
block 2[ at o=4, size 4, p <= 4: p = (3-1) % 2 + 1 = 1, i = 5
'y'       p == 1: answer y
```

Line 3, `a2[b]`, `p = 5`:

```text
pass 1    'a' cur = 1; block 2[b]: body = 1, cur = 1 + 2 = 3      total = 3
pass 2    p = 5 > 3: answer -
```

Four `]` closings, three steps into a block, two letters found and one `-`: the output `b`, `y`, `-` is the expected one.

> **Note:** Look at the inner `]` of line 2: it pops the frame `(4, 1, 2)`, whose `before = 1` is the `x` that came before the inner block **inside the outer block**. Each frame remembers its own level's length, which is exactly what a call frame of a recursive decoder would remember. The stack is the recursion, written out.

### Decoding stack and measuring stack, side by side

It helps to see the brute decoder and pass 1 next to each other, because pass 1 is the decoder with every string replaced by its length:

| event | decoding stack | measuring stack |
|---|---|---|
| letter `c` | append `c` to the top string | add 1 to `cur` |
| `[` with multiplier `k` | push a new empty string and `k` | push `(o, cur, k)`, set `cur = 0` |
| `]` | pop `part`, append `part * k` below | pop, `cur = before + k * cur` |
| end | the bottom string is the pattern | `cur` is the length |

The left column needs memory for the whole pattern. The right column needs one number per open block. Both do the same pushes and pops in the same order. If you have written the decoder before, pass 1 is a small edit of it.

### The stack at its deepest

Take `2[a3[b2[c]]]` and stop right after reading the last `c`:

```text
stack (bottom to top)        meaning
(1, 0, 2)                    outer block opened at index 1, nothing before it, 2 copies
(4, 1, 3)                    middle block at index 4, 'a' before it in its level, 3 copies
(7, 1, 2)                    inner block at index 7, 'b' before it in its level, 2 copies
cur = 1                      'c' read inside the inner block
```

Now the three `]` arrive. The first pops `(7, 1, 2)`: inner body 1, its level becomes `1 + 2 · 1 = 3` (`bcc`). The second pops `(4, 1, 3)`: middle body 3, level `1 + 3 · 3 = 10` (`a` and three `bcc`). The third pops `(1, 0, 2)`: outer body 10, total `2 · 10 = 20`. Every frame waits exactly as long as its block is open, and the innermost one finishes first. That is the whole reason a stack is the right tool here.

**Why is it correct?** Pass 1 computes, for each block, the exact decoded length of its inside (or the cap, if it is at least `2 · 10^18`), because a block is finished only after everything inside it is finished, and the stack hands each `]` the frame of its own `[`. Pass 2 keeps one fact true: "the answer is the `p`-th character of the decoded text of `s` starting at index `i`, up to the end of the current level". A letter that is not the answer removes one character from the front. A block that does not contain position `p` removes `size` characters from the front. A block that contains it is `k` identical copies, so position `p` in it is position `(p - 1) % L + 1` in the first copy, which starts at `o + 1`. Each step keeps the fact true, and the walk ends at the letter where `p` is 1.

**Why is the cap safe?** A capped length `C` means "the true length is at least `2 · 10^18`". In pass 2, `p` is always at most `10^18`. So when a block's size is capped, `p ≤ size` is true, and it is also true for the real size: no mistake. When `body[o]` is capped, `(p - 1) % body[o] + 1 = p`, and for the real body (even longer) it is also `p`. So every decision matches the one we would make with exact lengths.

#### A wrong turn: one-digit multipliers

Many decoders read the multiplier as "the character before `[`". For `3[ab]` that works. For `12[a]b` it reads `2`, so the pattern becomes `aab` and position 13 gives `-` instead of `b`. For `100[ab]` it reads `0`. **Lesson: build `k` digit by digit, `k = k * 10 + digit`, and reset it to 0 after each `[`.**

#### A wrong turn: no cap

Without a cap, lengths are stored in 64-bit numbers and wrap around. For `2[2[...2[q]...]]` with 70 levels, the true length is `2^70`, but a 64-bit unsigned length becomes 0 after 64 doublings. Then pass 2 sees blocks of size 0, divides by a body length of 0, or answers `-` for a position that exists. **Lesson: whenever a value can grow without limit, decide what you really need to know about it. Here it is only "bigger than `p` or not", so a cap is enough.**

#### A wrong turn: `p % L` instead of `(p - 1) % L + 1`

Positions here start at 1. Position `L` in a copy of length `L` is the last character. `p % L` turns it into 0, a position that does not exist, and the walk never finds `p == 1`. The safe recipe: convert to 0-based (`p - 1`), take the remainder, and convert back (`+ 1`). **Lesson: when you take a remainder of a 1-based position, go through 0-based.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the multiplier built from all its digits and reset after `[`? Yes.
- Does each frame store the index of `[`, the length before it, and the multiplier? Yes.
- Is every length capped, and does `capMul` check before multiplying? Yes.
- Is `p > total` checked before pass 2? Yes, so pass 2 always finds a letter.
- Is the step into a block `p = (p - 1) % body + 1`? Yes.
- Is there no recursion? Yes: one explicit stack in pass 1, and a simple loop in pass 2. In JavaScript, lengths are `BigInt`, because they go far past `2^53`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking: lengths instead of strings, the cap, and the modulo step.

## Testing / Reflection

Let's watch the code on the first sample. The frames show each `]` closing a block with its length, each step into a block with the new `p`, and each letter that is found.

[[visual:rangoli-code-dry-run]]

### What is the time complexity?

Pass 1 looks at each character of the code once, and each `[` is pushed and popped once. Pass 2 only moves forward, or jumps into a block (forward) or past it (forward), so it also looks at each character at most once. The time complexity is `O(|s|)` per code and `O(N)` in total, with `N ≤ 2 · 10^5`. It does not depend on `p` or on the decoded length at all.

### What is the space complexity?

The arrays `match` and `body` have one cell per character of the code, and the stack holds at most one frame per open block. So `O(|s|)`. A code nested 50000 levels deep has 50000 frames at its peak, which is nothing for the heap, while a recursive decoder would put 50000 call frames on the call stack.

### Interesting observations

- The same stack pass that **decodes** a string can **measure** it. Swap "append the string" for "add the length", and "repeat `k` times" for "multiply by `k`".
- The answer depends only on `p` modulo the lengths along one path from the top level down to one letter. All other blocks are skipped as single numbers.
- The cap `2 · 10^18` is twice the largest `p`. Any number above `10^18` would work; this one also keeps sums below `2^63`, because `CAP + CAP = 4 · 10^18 < 9.2 · 10^18`.
- If many positions are asked for the same code, pass 1 is done once and only pass 2 runs per question.

### Common mistakes

- Building the decoded string: out of memory at once.
- Walking the pattern character by character: about `p` steps.
- Reading only one digit of the multiplier.
- Letting lengths overflow, or multiplying before checking the cap in C++ and Java.
- `p % L` instead of `(p - 1) % L + 1`.
- Forgetting the `p > total` check, so pass 2 walks off the end of the code.
- A recursive decoder on 50000 nested blocks: stack overflow in C++ and Java, and a recursion error in Python.

### Edge cases our tests check

Codes with no blocks, a single letter, multipliers of 1, two-digit and three-digit multipliers (including `100` with a zero digit), positions that are the last character of a copy, the very last character of the whole pattern and one past it, ten levels of `2[` with the last position, 70 levels of `2[` (length `2^70`, past `2^64`), seven levels of `999[` (length about `2 · 10^21`), chains nested about 50000 deep, many blocks side by side, and 10000 short codes at once.

### A longer hand run: skipping blocks

The sample never skips a block, so here is one that does. Code `x3[y]z2[w]`, `p = 7`. Pass 1 gives `body = 1` for both blocks and total `1 + 3 + 1 + 2 = 7`.

```text
'x'           p = 7 -> 6
block 3[y]    size 3, p = 6 > 3: skip it, p = 3, jump past its ']'
'z'           p = 3 -> 2
block 2[w]    size 2, p = 2 <= 2: p = (2-1) % 1 + 1 = 1, step in
'w'           p == 1: answer w
```

The skip is where `match` earns its place: without it, we would have to walk through the inside of `3[y]` to find where it ends, and with deep blocks inside, that walk could be long. With `match`, a skip is one jump.

### Testing it yourself: a stress test

Before trusting pass 2, compare it with the brute decoder on many tiny random codes: multipliers from 1 to 4, at most three levels, and every `p` from 1 to the length plus 2. When the outputs differ, the code is short enough to trace with the two columns `p` and `i`. Two places deserve special tests. First, every `p` that is a multiple of a body length (the last character of a copy), because that is where `p % L` goes wrong. Second, a code with a two-digit multiplier, because that is where one-digit parsing goes wrong. Our edge tests include both on purpose, so a wrong solution fails early with a small, readable test.

### What changes in each language

The idea is the same in all five references, but the number types are not. In Python, integers never overflow, so the cap is only there to keep numbers small and the code equal to the others. In C++ and Java, `long long` and `long` hold up to about `9.2 · 10^18`, so the cap of `2 · 10^18` leaves room for one addition of two capped values, and the multiplication is protected by the check `len > CAP / k`. In C, the same helper is written by hand. In JavaScript, a `Number` is exact only up to `2^53 ≈ 9 · 10^15`, so lengths and `p` are `BigInt` values; the code reads `p` with `BigInt(...)` and compares with `1n`.

### How the tests were built

The generator writes codes with an explicit stack of open blocks, so it can make chains 50000 levels deep without recursion. It has modes for small patterns (so the brute force can check them), random mixes, big multipliers from 10 to 999, deep chains, and wide rows of sibling blocks. For each code it computes the capped length the same way as pass 1 and then picks `p`: usually inside, sometimes the very last character, sometimes 1, and sometimes just past the end. In the big and deep modes `p` is usually in the upper half of `[1, min(length, 10^18)]`, which is where the character-by-character walk runs out of time.

### Check yourself

Use `2[a3[b2[c]]]` from above (total length 20, the pattern is `abccbccbcc` twice) and find these by hand with pass 2 only:

```text
p = 7     ->  c
p = 11    ->  a
p = 21    ->  -
```

For `p = 7`: the outer block holds it, `p` stays 7 inside a copy of length 10; `a` uses one, so `p = 6`; the middle block (size 9) holds it, `p = (6 - 1) % 3 + 1 = 3`; `b` uses one, `p = 2`; the inner block (size 2) holds it, `p = (2 - 1) % 1 + 1 = 1`; the letter is `c`. For `p = 11`: `(11 - 1) % 10 + 1 = 1`, the first letter of a copy, `a`. For `p = 21`: the total is 20, so `-` before pass 2 even starts.

### The same walk, written recursively

For comparison, pass 2 as a recursive function would be `find(level, p)`: go over the pieces of this level; skip pieces by length; when a block holds `p`, return `find(inside of that block, (p - 1) % body + 1)`. Notice that the recursive call is the **last** thing the function does. Such a "tail call" needs no frame to come back to, which is why our loop can simply reset `i` and `p` and continue, with no stack at all in pass 2. Pass 1 is different: after a block closes, the outer level still has work (adding `before`), so it needs real frames, and the stack keeps them.

### Interview follow-ups

- "Print the decoded string, it is guaranteed to be short." Then the brute force with a stack of partial strings is the answer; mention that you use a list of parts and join them, not `+=` in a loop.
- "Answer many positions for one code." Do pass 1 once; each question is one pass 2, `O(|s|)`. With more care, store for each block the prefix sums of its children's lengths and binary search; then a question costs `O(depth · log)`.
- "Count how many times the letter `a` appears." Pass 1 with counts per letter instead of lengths: at `]`, multiply each count by `k`.
- "Allow letters to be uppercase or digits inside blocks." Digits would make the code ambiguous; ask how a multiplier is marked.
- "Do it recursively." Fine for shallow codes; for 50000 levels, explain the explicit stack, or run the recursion in a thread with a big stack.

**Reflection links a new idea to an old one: the bracket-matching stack from the lesson pairs each `[` with its `]`; here each pair also carries a number, its decoded length, and the stack hands the inner numbers up to the outer blocks. Measuring instead of building is what turns an impossible string into a few hundred thousand steps.**
