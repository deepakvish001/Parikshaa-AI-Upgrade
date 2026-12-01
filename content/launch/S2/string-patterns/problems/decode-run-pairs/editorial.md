## Problem

**A code like `r3g2b1` stands for a long word, here `rrrggb`, but one number can be as big as `10^9`. Given the code and a place `k` (counted from 1), print the letter at place `k` without writing the long word out. Write the function `kthChar(s, k)`.**

```text
Input                  Output
2                      g
r3g2b1 5               a
k12a1000000000 13
```

In `r3g2b1`, places 1 to 3 are `r` and places 4 to 5 are `g`, so place 5 is `g`. In `k12a1000000000`, places 1 to 12 are `k`, so place 13 is the first `a`, even though the word has more than a billion letters.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. When a problem gives you something "compressed", the first question is always: how big is it when you open it? Here the answer, `10^14`, decides the whole solution.

Let's break the statement into its **key parts**:

- We get `t` **questions**. Each has a **code** and a number **`k`**.
- A code is **pairs**: one small **letter**, then its **number**. The number can have many digits, up to `10^9`.
- The code stands for a **long word**: each letter written as many times as its number, in order.
- We want the letter at **place `k`** of that word, with places counted **from 1**.
- The long word can have up to `10^14` letters, so we **must not build it**.
- `k` and the totals pass `2^31`, so in C++ and Java we need **64-bit** integers.

Before any logic, let's write the shape of the code we will fill in:

```cpp
char kthChar(const string& s, long long k) {
    // walk the pairs, read each number,
    // and find the pair that holds place k
    return '?';
}
```

We don't know the body yet. But we know what goes in (a short code and a big number), what comes out (one letter), and that `k` has the type `long long` from the very start.

### Questions about the code

- Can a code be empty? **No**. It has at least one pair.
- How big is one number? **From 1 to 10^9**, so up to 10 digits.
- How many pairs? **Up to 10^5** in one code.
- Can two pairs in a row have the same letter? **Yes**, like `a2a2`.

### Questions about `k`

- Where do places start? **At 1.** Place 1 is the first letter.
- Can `k` be the very last letter? **Yes**, `k` can equal the total length.
- Can `k` be bigger than the total? **No**. There is always an answer.
- How big can `k` be? **Up to 10^14.** That is far past `2147483647`, the largest `int`.

> **Note:** "Do places start at 0 or at 1?" is a question to ask every time a problem says "the k-th". Here it is 1, and a test with `k` equal to the last letter of a pair will catch anyone who treats it as 0.

### Questions about the output

- One letter per question.
- Always a small letter, since `k` is always inside the word.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
r3g2b1 5               ->  g
```

**Why this example?** Small numbers, so we can write the word `rrrggb` and check by eye. Place 5 is the **last** letter of the `g` pair, a boundary.

```text
k12a1000000000 13      ->  a
```

**Why this example?** A two-digit number, and a pair of a billion letters. Expanding this word needs a billion characters of memory just to answer one question.

```text
a5b5 10                ->  b
```

**Why this example?** `k` is the very last letter of the word. Code that counts places from 0 runs past the end here.

```text
m999999999n999999999o999999999p7 2999999998  ->  p
```

**Why this example?** The first three pairs together are `2999999997` letters, more than `2^31`. A 32-bit total overflows before it reaches `p`.

We will use `r3g2b1 5` for our hand run. We can check every step against the written-out word.

Some observations:

- A pair with number `num` fills the **next `num` places**. We do not need its letters, only its number, to know which places it fills.
- The pairs fill the places **in order**: the first pair fills 1 to `num1`, the second fills `num1 + 1` to `num1 + num2`, and so on.
- So the question is: **which pair's block of places contains `k`?**
- Reading a number of many digits is the same as in `expand-compressed`: `num = num * 10 + digit`.

### Brute force

The most direct idea: expand the code into the long word, exactly as in `expand-compressed`, and read the letter at index `k − 1` (indices start at 0, places at 1).

```python
word = ""
for each pair (ch, num):
    word += ch * num
return word[k - 1]
```

Let's run it by hand on `r3g2b1 5`, starting from the first pair. `r3` gives `rrr`, `g2` gives `gg`, `b1` gives `b`. The word is `rrrggb`. Index `5 − 1 = 4` is `g`. Correct.

A softer version does not store the word but still walks it: for each pair, step through its `num` letters one by one, counting places until the count reaches `k`.

Both are correct. But look at the sizes. On `k12a1000000000` the first version builds a string of a billion and twelve characters, about 1 GB, to answer one question. Our memory limit is 256 MB. The second version needs no memory, but it takes `k` steps, and `k` can be `10^14`: even at `10^9` steps per second that is more than a day.

What is the waste? Both look at **every letter**, but every letter inside one pair is the same. One pair is one block of places, and we can jump over a whole block in **one step**. Let's list the usual ways to be faster:

- `O(n log n)` or binary search would help if we had to answer many `k` for the **same** code: build the running totals once and search them. Here each code has one question, so that is more than we need.
- `O(code length)` means walking the code once, `O(1)` work per pair. That is the target, and it is as fast as reading the input.

### Optimal

Walk the pairs one by one. For each pair, read its letter `ch` and its number `num`. Then ask one question: **is place `k` inside this pair's block?**

- If `k <= num`, yes: the answer is `ch`. Stop.
- Otherwise, the whole block of `num` places comes **before** place `k`. Skip it: `k -= num`. Now `k` counts places from the start of the **next** pair. Go on.

```python
def kth_char(s, k):
    n = len(s)
    i = 0
    while i < n:
        ch = s[i]
        j = i + 1
        num = 0
        while j < n and "0" <= s[j] <= "9":
            num = num * 10 + (ord(s[j]) - ord("0"))
            j += 1
        if k <= num:
            return ch
        k -= num
        i = j
    return "?"
```

The last `return "?"` is never reached, because `k` is never bigger than the total. It is there so that every path returns something.

Let's run it by hand on `r3g2b1` with `k = 5`, starting from index 0:

- `i = 0`: `ch = 'r'`, `j` reads `3`, `num = 3`. Is `5 <= 3`? No. The three `r`s come before our place: `k = 5 − 3 = 2`. `i = 2`.
- `i = 2`: `ch = 'g'`, `num = 2`. Is `2 <= 2`? Yes. Return `g`.

Compare with the written word `rrrggb`: place 5 is the second `g`. And inside the `g` block, `k = 2` says exactly that: the 2nd `g`.

Now `k12a1000000000` with `k = 13`:

- `i = 0`: `ch = 'k'`, `j` reads `1`, `2`, so `num = 12`. Is `13 <= 12`? No. `k = 13 − 12 = 1`. `i = 3`.
- `i = 3`: `ch = 'a'`, `j` reads ten digits, `num = 1000000000`. Is `1 <= 1000000000`? Yes. Return `a`.

Two steps, no billion-letter word.

And `a5b5` with `k = 10`, the last letter:

- `a5`: is `10 <= 5`? No. `k = 5`.
- `b5`: is `5 <= 5`? Yes. Return `b`.

The test `<=` matters here. With `<` we would skip the `b` block too and fall off the end.

Last, `m999999999n999999999o999999999p7` with `k = 2999999998`:

- `m`: is `2999999998 <= 999999999`? No. `k = 2000000000`.
- `n`: is `2000000000 <= 999999999`? No. `k = 1000000001`.
- `o`: is `1000000001 <= 999999999`? No. `k = 2`.
- `p`: is `2 <= 7`? Yes. Return `p`.

Notice that `k` only ever goes **down**. It starts as the biggest number in the whole run, and that first value is already past `2^31`, so it must be read into a 64-bit variable.

> **Note:** After each skip, `k` means "the place, counted from the start of the current pair". That one sentence explains both rules: `k <= num` because the pair holds its places 1 to `num`, and `k -= num` because the next pair starts right after those `num` places.

#### Why 64-bit, even though each number fits in an `int`

Each number is at most `10^9`, which fits in an `int`. But `k` can be `10^14`, and it must be read into a 64-bit variable from the start. Our solution only ever **subtracts** from `k`, so `k` never grows. An `int` would be enough for `num`: reading `1000000000` reaches `10^9` only at the last digit, still inside an `int`. We still make `num` 64-bit, so that `k <= num` and `k -= num` never mix an `int` with a `long long`, and so the code stays safe if a later version allows bigger numbers.

A different, natural plan keeps a running **total** and compares `k <= total`. That plan is fine **if** the total is 64-bit. With an `int` total, the example `m999999999n999999999o999999999p7` adds up to `2999999997` after three pairs, which is past `2147483647`. In Java the `int` wraps around to a negative number, `k <= total` is false for every later pair, and the letter is never found. In C++ signed overflow is even worse: the behaviour is undefined.

#### Three wrong turns

Let's collect the slips, because each one is a real habit.

- **Expanding the word.** It works on every small test and is the first thing many people write, because `expand-compressed` did exactly that. Here the word has up to `10^14` letters. **Lesson: before you build something, ask how big it is. If it is too big to build, find a way to jump over it.**
- **A 32-bit total.** `int total += num` overflows once the code passes about `2.1·10^9` letters. **Lesson: when a value is a sum of many large numbers, or is given as up to `10^14`, give it a 64-bit type before you write the loop.**
- **Counting places from 0.** Writing `if (k < num)` treats `k` as an index that starts at 0. On `x3y4` with `k = 3` it skips the `x` block and answers `y`; with `k = 7`, the last letter, it finds nothing at all. **Lesson: decide whether `k` is a place (from 1) or an index (from 0), write it down, and test the last letter of a block.**

#### Recap

1. One pair is one block of `num` places. We never need its letters.
2. Walk the pairs; read each number with `num * 10 + digit`.
3. If `k <= num`, the answer is this letter. Else `k -= num` and go on.
4. `k` and `num` are 64-bit.

As pseudocode:

```text
for each pair (ch, num) in order:
    if k <= num: return ch
    k = k - num
```

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Is `k` read as a 64-bit integer (`long long`, `long`, `nextLong`)?
- Is `num` a 64-bit integer too, and reset to `0` for every pair?
- Does the inner loop read **all** the digits of a number, checking `j < n` first?
- Is the test `k <= num`, not `k < num`?
- Does `i` jump to `j`, the next letter, after a skip?
- Do we never build the long word?

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, pair by pair: the letter, its number, and how `k` shrinks until a pair holds it.

[[visual:decode-pairs-dry-run]]

### What is the time complexity?

`i` and `j` together read each character of the code once, and each pair costs `O(1)` beyond its digits. So the time complexity is `O(code length)` per question and `O(total input)` for all questions. It does not depend on `k` or on the length of the long word at all. The brute force was `O(length of the long word)`, up to `10^14`.

### What is the space complexity?

`O(1)` extra: a few integers and one letter. The first brute force needed memory for the whole long word.

### Interesting observations

- `expand-compressed` and this problem read the code in the same way. The difference is what we do with each pair: there we write its letters, here we only use its size.
- "Skip a whole block in one step" is a common way to beat a problem whose data is huge but has a simple shape.
- `k` changes meaning as we go: after each skip it counts from the start of the next pair. Saying what a variable means after each step keeps off-by-one errors away.
- If one code had many questions, we would store the running totals once and use binary search. That is a later idea, but this walk is its first half.

### Common mistakes

- Expanding the code into the long word.
- Keeping `k` or a running total in a 32-bit `int`.
- `k < num` instead of `k <= num`.
- Reading only one digit of each number.
- Forgetting to reset `num` to `0` for each pair.

### Edge cases our tests check

A single pair of one letter, `k` at the first letter, at the last letter of a pair, at the first letter of the next pair and at the very last letter of the word, the same letter in two pairs in a row, numbers of one digit and of ten digits, `k` equal to `2^31` and past it, a code of `72000` pairs of nearly `10^9` each, and `10^4` short questions in one test.

### Interview follow-ups

- "Many questions on the same code." Build the running totals once (as 64-bit numbers), then answer each question with binary search in `O(log pairs)`.
- "Print the letters from place `a` to place `b`." Find the pair of `a` with this walk, then write letters until place `b`.
- "The code is nested, like `2(ab3)`." Then the size of each part is computed first, and the same skip idea works on the sizes.

### Related problems

`expand-compressed` builds the word that we refused to build here. `compress-runs` makes these codes from a word. `longest-run-of-a-letter` reads a word in runs, the other side of the same picture.

**Reflection links a new idea to an old one: the pair-reading loop from expand-compressed, plus one subtraction, finds a letter in a word of 10^14 letters without ever writing it.**
