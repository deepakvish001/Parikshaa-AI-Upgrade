## Problem

**For each question we get a word of different letters and a number `k`. Print the `k`-th arrangement of those letters in dictionary order, counting from 1. Write it as a recursive function `kthArrangement(pool, k, fact)` on the sorted unused letters.**

```text
Input        Output
3            bca
abc 4        cba
cab 6        z
z 1
```

The arrangements of `a b c` in dictionary order are `abc, acb, bac, bca, cab, cba`. The 4th is `bca`. The word `cab` has the same three letters, so its 6th arrangement is the last one, `cba`. A single letter has a single arrangement.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask two questions at once: "is `k` counted from 0 or from 1?" and "how big can `k` be?". The first decides a `− 1` in the formula. The second decides the type of every number in the solution.

Let's break the statement into its **key parts**:

- The letters are all **different**. Only the **set** of letters matters, not their order in the input.
- The list we imagine has all `n!` arrangements, in **dictionary order**.
- The count starts at **1**: `k = 1` is the sorted word, `k = n!` is the reversed sorted word.
- `k` can be as big as `20!`, about `2.4 · 10^18`. It fits in a signed 64-bit integer, which goes up to about `9.2 · 10^18`.
- There are up to `10^4` questions, so each one must be fast.

Before any logic, let's write the shape of the function we will fill in:

```cpp
string kthArrangement(string pool, long long k, const vector<long long>& fact) {
    // base case: no letters left: return ""
    // m letters left: each first letter starts a block of (m - 1)! words
    // idx = which block holds word k
    // return pool[idx] + the right word of the other letters
}
```

We don't know every line yet. But we know its promise: "**return word number `k` among the arrangements of the letters in `pool`.**" The first call is `kthArrangement(sorted(s), k, fact)`.

### Questions about the input

- Are the letters in the input sorted? **No.** We sort them ourselves.
- Can a letter repeat inside a word? **No.** All letters of one word are different.
- Can `k` be bigger than `n!`? **No.** It is always between 1 and `n!`.
- Does `k` fit in an `int`? **No.** Use `long long` in C++ and C, `long` in Java, `BigInt` in JavaScript.
- How many questions? **Up to `10^4`**, each with up to 20 letters.

### Questions about the output

- One line per question? **Yes.**
- Does the word have all the letters? **Yes**, each exactly once.
- Is the answer for `k = 1` the sorted word? **Yes.**
- Can two questions have the same answer? **Yes**: `abc 4` and `bca 4` both give `bca`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. For each one, find the answer by hand, then ask how a program could find it without listing everything.

```text
abcd, k = 9   ->  bcad
```

**Why this example?** Four letters have 24 arrangements, few enough to write by hand, but enough to see the pattern. Write them in four columns by their first letter:

```text
 a...        b...        c...        d...
 1 abcd      7 bacd     13 cabd     19 dabc
 2 abdc      8 badc     14 cadb     20 dacb
 3 acbd      9 bcad     15 cbad     21 dbac
 4 acdb     10 bcda     16 cbda     22 dbca
 5 adbc     11 bdac     17 cdab     23 dcab
 6 adcb     12 bdca     18 cdba     24 dcba
```

Each column has `3! = 6` words: once the first letter is fixed, the other three can be arranged in `3!` ways. Word 9 is in the second column, so it starts with `b`. Inside that column it is the 3rd word, and the column is just the arrangements of `a c d` with `b` in front. So we need the 3rd arrangement of `a c d`, which is `cad`. Answer: `bcad`.

```text
abc, k = 4   ->  bca
```

**Why this example?** It is the first sample and small enough to trace every frame. Blocks of `2! = 2`: words 1 and 2 start with `a`, words 3 and 4 with `b`. Word 4 is the **last** word of its block, a border case where an off-by-one would slip into the next block.

```text
abcdefgh, k = 20000   ->  dhfebagc
```

**Why this example?** It is the second sample: too big to list by hand comfortably (40320 words), so we must trust the block rule. And it shows that the blocks get smaller at each level: `7! = 5040`, then `6! = 720`, then `5! = 120`, and so on.

Some observations:

- With `m` letters, the arrangements split into `m` **blocks** of `(m − 1)!` words each, one block per first letter, and the blocks come in the order of the sorted letters.
- Inside a block, the words are the arrangements of the **other** letters, in their own dictionary order. That is the **same problem**, one letter smaller.
- The block that holds word `k` is block number `(k − 1) / (m − 1)!`, counting blocks from 0. The `− 1` turns the 1-based `k` into a 0-based position, so that the last word of a block does not land in the next block.
- The position inside the block is `k − idx · (m − 1)!`, again 1-based.

### Brute force

The most direct idea: start from the sorted word, which is word 1, and step to the next arrangement `k − 1` times. In C++ that is a loop over `next_permutation`; in Python, `itertools.permutations` of the sorted letters gives the arrangements in dictionary order, and we can skip to the `k`-th.

```cpp
sort(s.begin(), s.end());
for (long long step = 1; step < k; step++) next_permutation(s.begin(), s.end());
```

It is correct, and for `n ≤ 8` it is fine: at most 40320 steps. But `k` can be `2.4 · 10^18`. Even at a billion steps per second, that is about 77 years for one question. We need to **jump** to the answer instead of walking.

### Optimal

The columns in the table above are the whole idea. Let's say it as a recursion.

- **Promise.** `kth(pool, k)` returns word number `k` among the arrangements of the sorted letters in `pool`.
- **Base case.** `pool` is empty. There is exactly one arrangement of no letters: the empty word. Return `""`.
- **Choose the block.** With `m` letters, `block = (m − 1)!` and `idx = (k − 1) / block`. The first letter is `pool[idx]`.
- **Trust.** The answer is `pool[idx]` followed by word number `k − idx · block` of the other letters. Remove `pool[idx]`, keeping the rest in sorted order, and trust `kth` to find it.

```python
def kth_arrangement(pool, k, fact):
    m = len(pool)
    if m == 0:
        return ""
    block = fact[m - 1]
    idx = (k - 1) // block
    first = pool[idx]
    rest = pool[:idx] + pool[idx + 1:]
    return first + kth_arrangement(rest, k - idx * block, fact)
```

Why is it correct? The words in dictionary order are sorted first by their first letter. All words that start with `pool[0]` come first, then all that start with `pool[1]`, and so on. Each group has exactly `(m − 1)!` words. So words `1 … block` are in group 0, words `block + 1 … 2 · block` are in group 1, and word `k` is in group `(k − 1) / block`. Inside the group, all words share the first letter, so dictionary order between them is decided by the rest of the word: the group is exactly the sorted list of arrangements of the other letters, with one letter in front. The recursion finds the right one among them. The base case is right because an empty pool has exactly one word, and the only `k` it can get is 1.

Let's run it by hand on the first question of the first sample, `pool = a b c`, `k = 4`:

```text
kth([a, b, c], 4)   m = 3, block = 2! = 2, idx = (4 - 1) / 2 = 1  -> 'b'
  kth([a, c], 4 - 1*2 = 2)   m = 2, block = 1! = 1, idx = (2 - 1) / 1 = 1  -> 'c'
    kth([a], 2 - 1*1 = 1)    m = 1, block = 0! = 1, idx = 0  -> 'a'
      kth([], 1)             base case: ""
    returns "a"
  returns "ca"
returns "bca"
```

Now the frames step by step:

1. `kth([a, b, c], 4)`: three letters, blocks of 2. Words 1 and 2 start with `a`, words 3 and 4 with `b`. `(4 − 1) / 2 = 1`, so block 1: the letter `b`. Inside block 1, word 4 is word `4 − 2 = 2`.
2. `kth([a, c], 2)`: two letters, blocks of 1. `(2 − 1) / 1 = 1`: the letter `c`. Inside, word `2 − 1 = 1`.
3. `kth([a], 1)`: one letter, block of `0! = 1`. `idx = 0`: the letter `a`. Inside, word 1.
4. `kth([], 1)`: the base case returns `""`.
5. On the way back up, each frame puts its letter in front: `"a"`, then `"ca"`, then `"bca"`.

The second question, `cab` with `k = 6`, sorts to `a b c` and goes: `(6 − 1) / 2 = 2` gives `c` with `k = 2`; then `(2 − 1) / 1 = 1` gives `b` with `k = 1`; then `a`. Answer `cba`, the last word, as it should be.

> **Note:** Try `k = 4` without the `− 1`: `4 / 2 = 2` picks `c`, the wrong block. Word 4 is the **last** word of block 1, and `4 / 2` pushes it into block 2. The `− 1` is what keeps the borders right. With 0-based counting, `k − 1`, block `i` holds positions `i · block … i · block + block − 1`, and plain division finds the block.

Now the second sample, `abcdefgh` with `k = 20000`, where blocks shrink at each level:

```text
pool          m  block  k      idx = (k - 1) / block   letter   new k
abcdefgh      8  5040   20000  3                       d        20000 - 15120 = 4880
abcefgh       7  720    4880   6                       h        4880 - 4320 = 560
abcefg        6  120    560    4                       f        560 - 480 = 80
abceg         5  24     80     3                       e        80 - 72 = 8
abcg          4  6      8      1                       b        8 - 6 = 2
acg           3  2      2      0                       a        2
cg            2  1      2      1                       g        1
c             1  1      1      0                       c        1
```

The answer is `dhfebagc`, the expected output. Notice row 2: after `d` is removed, the pool is `a b c e f g h`, and `idx = 6` is `h`, the 7th letter **of what is left**, not of the original word. This is why the pool must lose the chosen letter and stay sorted.

Let's also do the first example, `abcd` with `k = 9`, frame by frame, and watch the stack go down and come back up. Each line is one frame; the arrow on the right is what the frame returns.

```text
frame 1: kth([a, b, c, d], 9)  block 6, idx (9 - 1) / 6 = 1, letter b, next k 9 - 6 = 3   -> "bcad"
frame 2: kth([a, c, d], 3)     block 2, idx (3 - 1) / 2 = 1, letter c, next k 3 - 2 = 1   -> "cad"
frame 3: kth([a, d], 1)        block 1, idx (1 - 1) / 1 = 0, letter a, next k 1          -> "ad"
frame 4: kth([d], 1)           block 1, idx 0, letter d, next k 1                        -> "d"
frame 5: kth([], 1)            base case                                                 -> ""
```

Going **down**, each frame decides one letter and passes a smaller question to the next frame. Coming **up**, nothing is decided any more: each frame only glues its letter in front of the word it got back. Compare with the table of 24 words: frame 1 picked column `b`, which holds words 7 to 12; frame 2 picked, inside that column, the words `bc..`, which are words 9 and 10; frame 3 picked the first of those two. Every frame **narrows the range** of possible positions, by a factor of `m`, until one word is left.

This narrowing view is a good way to check your own code. At every frame, the answer word must be somewhere in a range of `block` consecutive positions, and the range must contain the original `k`. In frame 1 the range is 7 to 12; in frame 2 it is 9 to 10; in frame 3 it is 9 to 9. If you ever compute a range that does not contain `k`, there is an off-by-one in your division.

How do we **test** this solution, beyond the samples? The brute force is perfect as a checker for small words: for every word of up to 6 letters and **every** `k` from 1 to `n!`, compare the two answers. That is only `1 + 2 + 6 + 24 + 120 + 720 = 873` questions, and it tries every block border. A second, very strong test needs no brute force at all: for 20 letters, ask for `k = 1`, `k = 20!` and a few `k` near `19!`. The answers must be the sorted word, the reversed word, and words that start with `a` or `b` with the rest almost sorted or almost reversed. If any of these looks wrong, the factorials have overflowed.

There is a neat way to see all the `idx` values at once. Write `k − 1` in the **factorial number system**: `20000 − 1 = 19999 = 3 · 7! + 6 · 6! + 4 · 5! + 3 · 4! + 1 · 3! + 0 · 2! + 1 · 1! + 0 · 0!`. The digits `3 6 4 3 1 0 1 0` are exactly the `idx` column. Each digit at place `j` is at most `j`, just like a normal decimal digit is at most 9. So the `k`-th arrangement and the factorial digits of `k − 1` are the same thing written in two ways. And the largest `k`, `n!`, gives `k − 1 = n! − 1`, whose digits are `n − 1, n − 2, …, 1, 0`: always the last letter left, which is the reversed sorted word.

How deep is the recursion? One frame per letter plus the base case: at most 21 frames. That is tiny in every language, so no stack settings are needed.

Now some wrong turns worth seeing.

**Wrong turn 1: forget the `− 1`.** With `idx = k // block`, the code treats `k` as if it counted from 0. For `abc, 4` it picks block 2, `c`, then `a`, then `b`: `cab`, which is word 5. For `abc, 6`, `6 // 2 = 3`, and `pool[3]` does not exist: the program crashes or prints garbage. **Lesson: when a problem counts from 1 and your blocks count from 0, convert once, with `k − 1`, at the place where you divide.**

**Wrong turn 2: `int` factorials.**

```java
int[] fact = new int[21];
for (int i = 1; i <= 20; i++) fact[i] = fact[i - 1] * i;
```

`12! = 479001600` still fits in an `int`, but `13! = 6227020800` does not, and it silently wraps to `1932053504`. And `17!` even comes out negative. With 13 or more letters, the blocks have the wrong size, and `idx` can land outside the pool, so Java throws an exception. **Lesson: compute the biggest value first. `20!` is about `2.4 · 10^18`; it needs `long` in Java and `long long` in C++ and C, and in JavaScript even a `double` is not exact above `2^53`, so we use `BigInt`.**

**Wrong turn 3: remove the letter the fast way.** To remove `pool[idx]`, someone moves the last letter into its place and drops the end, a common O(1) trick:

```cpp
pool[idx] = pool[m - 1];
pool.pop_back();
```

For `abcd, 9` the first step picks `b` and leaves `a d c`: no longer sorted. The next step wants the 2nd letter of the sorted rest, `c`, but finds `d`, and the answer becomes `bdac` instead of `bcad`. **Lesson: the block rule uses the position in the sorted order. Removing must keep the order: `erase`, `substring`, `slice`, or `memmove`.**

**Wrong turn 4: step `k − 1` times.** It is the brute force: correct and hopeless. On a question with `k = 2 · 10^18` it would run for decades. **Lesson: when a number in the input can be `10^18`, any loop that counts up to it is wrong, however fast each step is.**

**Wrong turn 5: the new `k` as `k % block`.** It looks like the natural partner of the division, and it is right most of the time. But for the last word of a block it breaks. For `abc, 4`: `4 % 2 = 0`, and the next frame is asked for word 0 of `a c`, which does not exist. With `k − 1` the pair works: `(k − 1) / block` is the block, and `(k − 1) % block` is the **0-based** position inside it, so the next `k` is `(k − 1) % block + 1`. That is exactly `k − idx · block`. **Lesson: keep one counting system per variable. Either carry a 0-based position all the way down (and the base case expects 0), or carry a 1-based `k` (and the base case expects 1). Mixing the two inside one formula is where the bugs live.**

Many people like the 0-based version better, because then nothing needs a `− 1` except the very first call:

```python
def kth0(pool, pos, fact):
    if not pool:
        return ""
    block = fact[len(pool) - 1]
    idx, pos = divmod(pos, block)
    return pool[idx] + kth0(pool[:idx] + pool[idx + 1:], pos, fact)

answer = kth0(sorted(s), k - 1, fact)
```

Both are fine. The important part is to decide once and stay with it.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we **sort** the letters of each word before the first call? Yes.
- Are the factorials computed once, `fact[0] = 1` up to `fact[20]`, in 64-bit? Yes.
- Is the base case the empty pool, returning the empty word? Yes.
- Is it `idx = (k − 1) / block`, with the `− 1`? Yes.
- Is the new `k` equal to `k − idx · block`, still 1-based? Yes.
- Does removing the letter keep the pool sorted? Yes.
- Is `k` read as a 64-bit number (a `BigInt` in JavaScript)? Yes.
- Do we print one line per question, and build the whole output first instead of printing letter by letter? Yes: with `10^4` questions, one big write is much faster.

A few language notes. In C++, `pool` is passed **by value**, so each frame gets its own copy and `erase` does not disturb the caller; with 20 letters the copies are cheap. Note that `idx * block` is a `long long` product because `block` is a `long long`. In Java, we build the rest with `pool.substring(0, idx) + pool.substring(idx + 1)` and read `k` with `in.nextLong()`. In C, we write the answer letter by letter into `res` and remove a letter with `memmove`, which shifts the tail left by one and keeps the order; the recursion passes `res + 1` for the next seat. In JavaScript, `k` and the factorials are `BigInt`s (`1n`, `BigInt(i)`), and we convert only the small `idx` back to a normal number with `Number(...)`. In Python, integers never overflow, so the only trap is the `− 1`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each frame picks the block that holds word `k`, and the base case returns the empty word so the letters come back up in order.

[[visual:kth-arrangement-dry-run]]

### What is the time complexity?

Each question makes `n + 1` calls. Each call does one division and removes one letter from a pool of at most `n` letters, which costs `O(n)`. So one question costs `O(n²)`, at most about 400 steps for `n = 20`, and all `10^4` questions together take a few million steps. The time complexity is `O(t · n²)`, compared with `O(k · n)` per question for stepping, which can be `10^19` steps.

### What is the space complexity?

The stack is at most `n + 1 = 21` frames, and each frame holds a pool of at most `n` letters: `O(n²)` in the simple version, `O(n)` if the pool is shared and changed in place, as in the C code. The factorial table has 21 numbers.

### Interesting observations

- The `k`-th arrangement is the factorial number system in disguise: the digits of `k − 1` in base `(m − 1)!, …, 1!, 0!` are the block indices.
- The same block idea answers many questions without listing: which word is `k`-th, what is the rank of a given word (the next problem, the exact inverse), how many words start with a given prefix (`(n − len)!`).
- The first letter changes only every `(n − 1)!` words, the last letters change at every step. That is why the word list looks like an odometer, with the leftmost wheel turning slowest.
- Only the base case knows the word is finished; every other frame adds one letter in front of what comes back. This is a "build on the way back up" recursion, like returning `first + rest`.
- If letters could repeat, the blocks would have different sizes (multinomials instead of `(m − 1)!`), and you would walk through the distinct letters, subtracting block sizes until `k` fits.
- The answer depends only on the **sorted** letters and on `k`. So two questions with the same set of letters and the same `k` always get the same word, whatever order the letters came in. Our tests use this: some give the letters reversed or shuffled.
- A size check that helps in contests: `10! = 3628800` is the largest factorial a brute force can walk through quickly, and `20!` is the largest one that fits in signed 64 bits (`21!` is about `5.1 · 10^19`, too big). When you see `n ≤ 20` together with a huge `k`, think of factorial blocks at once.

### Common mistakes

- Using `k` instead of `k − 1` in the division.
- Factorials in an `int`, or `k` read as an `int`.
- In JavaScript, using normal numbers: `20!` is not exact as a `double`.
- Not sorting the letters of the input word first.
- Removing the chosen letter in a way that breaks the sorted order.
- Taking the new `k` as `k % block`: for the last word of a block this gives 0 instead of `block`. The safe form is `k − idx · block`.
- Computing `fact[m]` instead of `fact[m − 1]` as the block size.

### Edge cases our tests check

One letter; two letters both ways; `k = 1` and `k = n!` for many `n`; the borders of the blocks, `m · (n − 1)!` and `m · (n − 1)! + 1`; letters given out of order or reversed; 13 letters with `k = 13!` and `k = 12! + 1`, where `int` overflows; 20 letters with `k = 20!`, `k = 19!` and `k = 19! + 1`; `k = 10^18` and `2 · 10^18`, where stepping is hopeless; and files with `10^4` questions of 20 letters each.

### Interview follow-ups

- "Given a word, find its **rank** `k`." Reverse the process: count how many smaller letters are still unused at each position and multiply by the block size. That is the next problem in this chapter.
- "Letters **may repeat**." Blocks then have sizes `(m − 1)! / (c1! · c2! · …)` for each distinct first letter; walk the distinct letters and subtract.
- "Find the `k`-th arrangement of `n = 100` items." `100!` does not fit in 64 bits. But you can cap the factorials at a value above any possible `k` (say `2 · 10^18`), since a block bigger than `k` always means `idx = 0`.
- "Print the `k`-th to `(k + 9)`-th arrangements." Find the `k`-th with blocks, then step 9 times with next permutation.
- "Do it without recursion." The same loop: for each position, divide, pick, remove, subtract.
- "Answer `10^5` questions on the **same** 20 letters." Nothing changes per question, but you can keep the factorial table and the sorted letters once. If the letters were up to `10^5` long, removing from the middle of an array would cost too much, and you would need a structure that finds and deletes the `idx`-th unused letter quickly (a Fenwick tree, later in the course).
- "Is word `w` before word `v` in the book?" No search needed: just compare the two words as strings. Dictionary order is string order.

**Reflection links a new idea to an old one: just as the digits of a number tell you which hundred, which ten and which one it is in, the factorial digits of `k − 1` tell you which block, which sub-block and which word the arrangement is in, so we never need to list the words at all.**
