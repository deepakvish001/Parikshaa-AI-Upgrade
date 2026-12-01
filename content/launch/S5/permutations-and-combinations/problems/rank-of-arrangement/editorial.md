## Problem

**For each code, a word of different letters, print its position in the dictionary-order list of all arrangements of its letters, counting from 1. Write it as a recursive function `rankOf(word, from, fact)` that counts, seat by seat, how many words come before it.**

```text
Input        Output
3            4
bca          6
cba          1
z
```

The arrangements of `a b c` in dictionary order are `abc, acb, bac, bca, cab, cba`. So `bca` is at position 4 and `cba` at position 6, the last. A word of one letter is always at position 1.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, say the problem back as "count the words that come **before** this one, then add 1". That sentence splits the work in two: a counting part, and a `+ 1` that you must not forget.

Let's break the statement into its **key parts**:

- The letters of a word are all **different**.
- The list is **all** `n!` arrangements of those letters, in **dictionary order**.
- The answer is a **position counting from 1**: the sorted word is 1, the reversed sorted word is `n!`.
- The answer can be up to `20!`, about `2.4 · 10^18`: it needs **64 bits**.
- Up to `10^4` codes, each up to 20 letters.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long rankOf(const string& word, int from, const vector<long long>& fact) {
    // base case: nothing left of the word: return 1
    // m letters left; count the later letters smaller than word[from]
    // each one starts a block of (m - 1)! words that come before
    // return that count * (m - 1)! + rankOf(word, from + 1, fact)
}
```

We don't know every line yet. But we know its promise: "**return the position of `word[from..]` among the arrangements of its own letters.**" The first call is `rankOf(word, 0, fact)`.

### Questions about the input

- Are the letters sorted? **No**, they can be in any order; their order **is** the question.
- Can letters repeat? **No.**
- Can a word have one letter? **Yes.** Its rank is 1.
- How many letters at most? **20.**
- How many codes? **Up to `10^4`.**
- Do two codes in one test share letters? **They may**, but each code is ranked among the arrangements of **its own** letters, independently.

### Questions about the output

- Does the answer fit in an `int`? **No.** `13!` already does not.
- Is the rank of the sorted word 0 or 1? **1.**
- Is the rank of the reversed sorted word `n!`? **Yes.**
- One line per code? **Yes.**

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. For each one, find the answer by hand, then ask how a program could find it without listing the words.

```text
bcad   ->  9
```

**Why this example?** Four letters give 24 words, few enough to list. Here they are in four columns by their first letter:

```text
 a...        b...        c...        d...
 1 abcd      7 bacd     13 cabd     19 dabc
 2 abdc      8 badc     14 cadb     20 dacb
 3 acbd      9 bcad     15 cbad     21 dbac
 4 acdb     10 bcda     16 cbda     22 dbca
 5 adbc     11 bdac     17 cdab     23 dcab
 6 adcb     12 bdca     18 cdba     24 dcba
```

`bcad` starts with `b`. Every word in the `a` column comes before it: that is `3! = 6` words. Inside the `b` column, the rest of the word is `cad`, and the words go `acd, adc, cad, …`. `cad` starts with `c`; the smaller unused letter `a` gives `2! = 2` words before it (`bacd`, `badc`). Inside `bc..`, the rest is `ad`, which is the first of its two words. So `6 + 2 + 0 = 8` words come before `bcad`, and its position is `8 + 1 = 9`.

```text
bca  ->  4,   cba  ->  6
```

**Why this example?** It is the first sample, small enough to trace every frame, and it has both a middle word and the last word. For `cba`, both other letters are smaller than `c`: `2 · 2! = 4`; then `b` has one smaller letter after it: `1 · 1! = 1`; then nothing. `4 + 1 + 0 = 5` words come before, position 6.

```text
dhfebagc  ->  20000
```

**Why this example?** It is the second sample. It is the word we **built** in the problem about the `k`-th arrangement, from `k = 20000`. Ranking it must give 20000 back. That makes it a perfect check: the two problems undo each other.

Some observations:

- A word `v` comes **before** `w` in dictionary order exactly when, at the first seat where they differ, `v` has the smaller letter.
- So the words before `w` can be sorted into groups by **that first seat** `i`: they agree with `w` on seats `0 … i − 1`, and put a smaller letter than `w[i]` in seat `i`. Seats after `i` are free.
- At seat `i`, the letters still unused are exactly the letters of `w` **after** seat `i` (plus `w[i]` itself). So the choices for a smaller letter are the letters after seat `i` that are smaller than `w[i]`.
- Each such choice leaves `n − 1 − i` letters to arrange freely: `(n − 1 − i)!` words.

### Brute force

The most direct idea: start from the sorted word, which has position 1, and step to the next arrangement until we reach our code, counting the steps.

```cpp
string s = w;
sort(s.begin(), s.end());
long long pos = 1;
while (s != w) {
    next_permutation(s.begin(), s.end());
    pos++;
}
```

It is correct, and for 8 letters it takes at most 40320 steps. But for the reversed 20-letter word it needs `20! − 1` steps, about `2.4 · 10^18`. At a billion steps per second that is 77 years. We must **count** the words before the code, not **walk** past them.

### Optimal

The observations already give a formula. Let's write it as a recursion, so that each frame handles one seat:

- **Promise.** `rank(w)` returns the position of `w` among the arrangements of its own letters, counting from 1.
- **Base case.** `w` is empty. The empty word is the 1st (and only) arrangement of no letters: return **1**. This is where the `+ 1` lives.
- **Count one seat.** Let `m = |w|` and `smaller` = the number of letters in `w[1..]` that are smaller than `w[0]`. Each of them, put in seat 0, starts a block of `(m − 1)!` words, all before `w`. So `smaller · (m − 1)!` words come before `w` because of seat 0.
- **Trust.** All the other words before `w` start with `w[0]` and then have a rest that comes before `w[1..]`. There are exactly `rank(w[1..]) − 1` of them. So `rank(w) = smaller · (m − 1)! + rank(w[1..])`.

```python
def rank_of(word, fact):
    m = len(word)
    if m == 0:
        return 1
    smaller = 0
    for c in word[1:]:
        if c < word[0]:
            smaller += 1
    below = smaller * fact[m - 1]
    return below + rank_of(word[1:], fact)
```

Look at the trust step once more, because the `− 1` and `+ 1` are easy to mix up. `rank(w[1..])` is a **position**, so `rank(w[1..]) − 1` words of the rest come before `w[1..]`. The words before `w` are: the `smaller · (m − 1)!` words from smaller first letters, plus those `rank(w[1..]) − 1` words with the same first letter. That is `smaller · (m − 1)! + rank(w[1..]) − 1` words before `w`, so the position of `w` is one more: `smaller · (m − 1)! + rank(w[1..])`. The `− 1` and the `+ 1` cancel, and the formula stays clean.

Why is **every** word before `w` counted, and counted **once**? Take any word `v` that comes before `w`. There is a first seat `i` where `v` and `w` differ, and there `v[i] < w[i]`. So `v` belongs to exactly one group: the group of seat `i` and the letter `v[i]`. In the recursion, that group is counted by the frame of seat `i`, inside `smaller · (m − 1)!`, and by no other frame: frames before seat `i` only count words whose letter differs **at their own seat**, and `v` agrees with `w` there. Frames after seat `i` only count words that agree with `w` on seat `i`, and `v` does not. So the frames split the words before `w` into separate groups, and the sum counts each word once.

Why is each group's size `(m − 1)!`? Once the first `i` seats copy `w` and seat `i` holds a chosen smaller letter, the remaining `m − 1` letters (the rest of the unused ones) can go into the remaining seats in any order, and every such order gives a different word that is still before `w`, because the first difference already decided it.

Let's run it by hand on the first code of the first sample, `bca`:

```text
rank("bca")   m = 3, later letters c, a: smaller than b: a  -> smaller 1, below 1 * 2! = 2
  rank("ca")  m = 2, later letter a: smaller than c       -> smaller 1, below 1 * 1! = 1
    rank("a") m = 1, no later letters                     -> smaller 0, below 0
      rank("")  base case                                 -> 1
    returns 0 + 1 = 1
  returns 1 + 1 = 2
returns 2 + 2 = 4
```

Now the frames step by step:

1. `rank("bca")`: the letters after `b` are `c` and `a`. Only `a` is smaller. Words starting with `a` form one block of `2! = 2` words (`abc`, `acb`), and both come before `bca`. `below = 2`.
2. `rank("ca")`: after `c` comes `a`, which is smaller. One block of `1! = 1` word (`ac`) comes before `ca`. `below = 1`.
3. `rank("a")`: no later letters, nothing smaller. `below = 0`.
4. `rank("")`: the base case returns 1.
5. Coming back up: `0 + 1 = 1` (`a` is 1st among the words of `a`), then `1 + 1 = 2` (`ca` is 2nd among `ac, ca`), then `2 + 2 = 4` (`bca` is 4th). That is the expected answer.

The second code, `cba`: `smaller = 2` (`b` and `a`), `below = 2 · 2! = 4`; then `ba` has `smaller = 1`, `below = 1`; then `a` gives 0; plus 1. Total `4 + 1 + 0 + 1 = 6`, the last position, as it must be for the reversed word.

> **Note:** At each seat we count the smaller letters **after** the seat, not all smaller letters of the word. A letter before the seat is already used: it cannot be put in this seat again. In `cab`, when we look at `b` (the last seat), the letter `a` is smaller, but it sits **before** `b`, so it does not count. That is the whole difference between a right and a wrong answer here.

Here is the second sample, `dhfebagc`, seat by seat. The `smaller` column must match the block indices we found when we built this word from `k = 20000` in the problem before:

```text
seat  letter  later smaller letters   smaller  block (m-1)!  below
0     d       a b c                   3        5040          15120
1     h       f e b a g c             6        720           4320
2     f       e b a c                 4        120           480
3     e       b a c                   3        24            72
4     b       a                       1        6             6
5     a       -                       0        2             0
6     g       c                       1        1             1
7     c       -                       0        1             0
                                                       sum   20000 - 1 = 19999
```

The sum is 19999 words before the code, and the base case adds 1: rank 20000. And the `smaller` column, `3 6 4 3 1 0 1 0`, is exactly the list of block indices from the `k`-th arrangement problem. That is no accident: "how many unused letters are smaller than the one I chose" is the same as "which position among the unused sorted letters did I choose".

Let's also see the stack for a 4-letter code, `dacb`, to watch the values come back up:

```text
frame 1: rank("dacb")  smaller 3 (a, c, b), below 3 * 3! = 18   -> 18 + 2 = 20
frame 2: rank("acb")   smaller 0,           below 0            -> 0 + 2 = 2
frame 3: rank("cb")    smaller 1 (b),       below 1 * 1! = 1   -> 1 + 1 = 2
frame 4: rank("b")     smaller 0,           below 0            -> 0 + 1 = 1
frame 5: rank("")      base case                               -> 1
```

The table of 24 words agrees: `dacb` is word 20. Going **down**, each frame counts one seat. Coming **up**, each frame adds its own count to the position of the rest. This is the mirror image of the `k`-th arrangement: there, each frame **divided** `k` to find a letter; here, each frame **multiplies** a count by the block size to rebuild `k`.

How deep is the recursion? One frame per letter plus the base: at most 21 frames, tiny in every language.

How do we test it? Three cheap checks need no brute force. The sorted word must give 1. The reversed word must give `n!`. And for any word, ranking the `k`-th arrangement must give `k` back: if you have the solution of the previous problem, run both on random `k` and compare. For words of up to 7 letters, the brute force can also check **every** arrangement, which is only 5913 words in all.

Where does most of the rank come from? Look at the second sample's table again: seat 0 gives 15120 of the 19999 words, seat 1 gives 4320, and seats 4 to 7 together give only 7. The block sizes shrink so fast that a word's rank is decided almost entirely by its first few letters. A useful check follows: if two words share their first letter, their ranks differ by less than `(n − 1)!`; if their first letters differ, the one with the smaller first letter has the smaller rank, whatever comes after. You can use this to sanity-check any answer without a computer.

For 13 letters the numbers are already beyond an `int`. Take `bacdefghijklm`: one letter after `b` is smaller, so `below = 1 · 12! = 479001600`, which still fits; the rest is sorted and adds 0; the rank is `479001601`. But for `mlkjihgfedcba`, the reversed word, the rank is `13! = 6227020800`, and the first seat alone adds `12 · 12! = 5748019200`, more than `2^31 − 1 = 2147483647`. A program with `int` prints a wrong, often negative, number here. Our tests include both words.

Now some wrong turns worth seeing.

**Wrong turn 1: count all smaller letters.** It is tempting to write "for each seat, count the letters of the word smaller than this one":

```python
smaller = sum(1 for c in word if c < word[i])
```

For `cab` that gives `2 · 2! + 0 + 1 · 1! + 1 = 6` instead of 5: at the last seat it counts `a` again, though `a` was already used in seat 1. **Lesson: the choices at a seat are the letters still unused, and those are exactly the letters after the seat. Count only to the right.**

**Wrong turn 2: return 0 at the base.** Then the function counts the words **before** the code and returns a 0-based position: the sorted word gets 0, `bca` gets 3. Every answer is one too small. **Lesson: decide what the function returns, a count or a position, and make the base case match. A count of words before an empty word is 0; its position is 1.**

**Wrong turn 3: `int` everywhere.**

```java
int[] fact = new int[21];
```

`12! = 479001600` fits in an `int`, `13!` does not; it wraps to `1932053504`, and the rank is garbage from 13 letters on. **Lesson: compute the largest possible answer first. `20!` needs `long` (Java), `long long` (C++, C) or `BigInt` (JavaScript).**

**Wrong turn 4: walk with next permutation.** It is the brute force: correct and far too slow for big ranks. **Lesson: when an answer can be `10^18`, the program must compute it, not count up to it.**

**Wrong turn 5: the wrong block size.** Some write `fact[n − i]` for seat `i` instead of `fact[n − 1 − i]`, thinking "`n − i` letters are left". But one of those letters is the one **in** the seat; only `n − 1 − i` letters are free to arrange behind it. For `bca` this gives `1 · 3! + 1 · 2! + 1 = 9`, which is not even a valid position for 3 letters. **Lesson: the block is "arrange what is left behind this seat", and that does not include the seat itself. When an answer is bigger than `n!`, the block size is off by one.**

There is also a **loop** version of the same formula, which some people find easier to read. It walks the seats from left to right and keeps a running total that starts at 1:

```python
def rank_loop(word, fact):
    n = len(word)
    rank = 1
    for i in range(n):
        smaller = sum(1 for c in word[i + 1:] if c < word[i])
        rank += smaller * fact[n - 1 - i]
    return rank
```

The starting value 1 plays the role of the base case. Both versions do the same work; the recursive one makes the promise of each step easier to state, and it is the shape you will reuse when the block sizes depend on what is left, as with repeated letters.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are the factorials `fact[0] = 1 … fact[20]` computed once, in 64-bit? Yes.
- Is the base case "nothing left", returning 1, not 0? Yes.
- Do we count only the letters **after** the current seat? Yes.
- Is the block size `fact[m − 1]`, where `m` is the number of letters left? Yes.
- Is the rank a 64-bit number, printed as such? Yes.
- Do we collect all answers and print them with one write at the end? Yes: with `10^4` codes, many small prints are slow in Java and Python.
- Do we **not** sort the word? Yes: its order is the question.

A few language notes. In C++ and Java, instead of cutting a new string at every frame, we pass the index `from` of the first letter that is left; the rest of the word is `word[from..]`, and `m = word.size() − from`. In C, the pointer `w + 1` plays the same role. In Java, `smaller * fact[m − 1]` is a `long` because `fact` is a `long[]`. In JavaScript, the factorials and the rank are `BigInt`s, and `BigInt(smaller)` turns the small count into one; we print with `toString()`. In Python, `word[1:]` makes a new short string at each frame, which is fine for 20 letters.

Why does JavaScript need `BigInt` even though it only prints the answer? A JavaScript `number` is a 64-bit floating-point value with 53 bits for the digits. Above `2^53 ≈ 9 · 10^15` it can no longer hold every whole number: `2^53 + 1` is rounded to `2^53`. Our ranks go up to `2.4 · 10^18`, far above that, so a plain `number` would print the right size but wrong last digits. With `BigInt` every step is exact, and only the tiny `smaller` count needs converting with `BigInt(smaller)`. Mixing a `BigInt` and a `number` in one `*` or `+` is an error in JavaScript, which is actually helpful: it stops the silent rounding.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each frame counts the smaller letters after its seat, and the base case returns the 1 that makes the answer a position.

[[visual:rank-dry-run]]

### What is the time complexity?

Each code makes `n + 1` calls, and each call scans the rest of the word once to count the smaller letters: at most `n` steps. So one code costs `O(n²)`, at most about 400 steps for 20 letters, and all `10^4` codes together a few million steps. The time complexity is `O(t · n²)`. Counting up with next permutation would cost up to `n!` steps for one code.

### What is the space complexity?

The stack is at most `n + 1 = 21` frames, each with a few numbers: `O(n)` (the Python version also makes short slices, `O(n²)` letters in all). The factorial table has 21 numbers.

### Interesting observations

- The rank and the `k`-th arrangement are **inverses**: the counts of smaller later letters are the factorial digits of `rank − 1`, and the `k`-th arrangement reads them back.
- The count of smaller later letters at each seat is called the **Lehmer code** of the permutation. It turns a permutation into a number and back without any search.
- Adding up the `smaller` counts (without the factorials) gives the number of **inversions** of the word: pairs of seats where a bigger letter stands before a smaller one. The rank weights each inversion by the size of its block.
- The first seat matters most: one smaller letter in seat 0 is worth `(n − 1)!` words, more than all the later seats together can add (they add at most `(n − 1)! − 1`).
- If letters could repeat, each choice of a smaller **distinct** letter would start a block whose size is a multinomial, not `(m − 1)!`. The idea stays the same; only the block size changes.
- Ranking and unranking are a common pair in contests: one problem asks for both, or a puzzle asks you to move "`d` steps forward" through the list. Writing the two functions next to each other, with the same `fact` table and the same 1-based convention, avoids half the bugs.
- The rank ignores which letters they are: only their relative order matters. `bca`, `efd` and `xyw` all have the pattern "middle, biggest, smallest", and all have rank 4.

### Common mistakes

- Counting every smaller letter of the word, instead of only the letters after the seat.
- Returning 0 at the base and printing a 0-based rank.
- Factorials or the rank in an `int`.
- Using `fact[m]` instead of `fact[m − 1]` for the block size.
- In JavaScript, using normal numbers: ranks above `2^53` lose their last digits.
- Sorting the input word before ranking it: then every answer is 1.

### Edge cases our tests check

One letter; both words of two letters; the borders of the blocks of `3!` for four letters; `bac` and `cab`, where counting used letters goes wrong; the first, last and middle words of 5 and 8 letters; 13-letter words whose ranks pass `2^31`; 20 letters with rank 1, rank `20!`, rank `19! + 1` and rank `19 · 19! + 1`; and files with `10^4` codes of up to 20 letters, many with ranks near `20!`, where counting up is hopeless.

### Interview follow-ups

- "Letters **may repeat**; give the rank among the **distinct** words." For each smaller distinct letter, add the number of distinct arrangements of the remaining letters, a multinomial.
- "Words of `10^5` letters, rank modulo a prime." Counting smaller later letters naively is `O(n²)`; a Fenwick tree counts them in `O(log n)` each, going from right to left.
- "Find the word that is `d` positions after this one." Rank it, add `d`, and find the `(rank + d)`-th arrangement.
- "How many codes lie between two given codes?" The difference of their ranks, minus 1.
- "Do it without recursion." A loop over the seats, adding `smaller · (n − 1 − i)!`, starting from 1.
- "Can the code be reached from the sorted word with an **even** number of swaps?" Add up the `smaller` counts without the factorials: that is the number of inversions. If it is even, yes; if it is odd, no. Every swap of two letters changes the number of inversions by an odd amount, so the parity is fixed.
- "Rank the code among arrangements in **decreasing** dictionary order." The position from the other end is `n! + 1 − rank`: the first word becomes the last.
- "The register skips every code that starts with a vowel." Count the blocks of vowel first letters that come before, and subtract them; inside a non-vowel block, the usual rank of the rest applies.

**Reflection links a new idea to an old one: reading a number like 347 means "3 hundreds, 4 tens, 7 ones"; ranking a word means "this many blocks of `(n − 1)!`, this many blocks of `(n − 2)!`, and so on", the same place-value idea with factorials as the places.**
