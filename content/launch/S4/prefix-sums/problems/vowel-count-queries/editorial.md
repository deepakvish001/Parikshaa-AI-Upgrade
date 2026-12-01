## Problem

**Given a lowercase string `s` of `n` letters, numbered from 1, answer `q` questions: how many vowels (`a`, `e`, `i`, `o`, `u`) are there from letter `l` to letter `r`?**

```
Input:
6 3
jalebi
1 6
2 4
5 5

Output:
3
2
0
```

The vowels of `jalebi` are letter 2 (`a`), letter 4 (`e`) and letter 6 (`i`). The whole board, letters 1 to 6, has 3 of them. Letters 2 to 4 are `a`, `l`, `e`, so the answer is 2. Letter 5 alone is `b`, so the answer is 0.

## Understand The Problem

Let's not jump to code. A few careful minutes here save a wrong submission later.

The board is a row of letters. Each letter is either **gold** (a vowel) or **black** (anything else). A question picks a stretch of the board and asks for the number of gold letters inside it. So every question is the same kind of work: **count the letters of one kind inside a range**.

The details that decide the answer:

- **Only 5 letters are vowels: `a`, `e`, `i`, `o`, `u`.** The letter `y` is painted black, so it never counts. This is important, because in some school books `y` is "sometimes a vowel". Not here.
- **The stretch includes both ends.** From letter 2 to letter 4 means letters 2, 3 and 4: 3 letters, not 2.
- **The letters are numbered from 1.** But a string in C++, Java, Python and JavaScript is indexed from 0. So letter number `i` of the board is `s[i - 1]` in code. This one line causes most of the wrong answers on this problem.
- **There are many questions on the same board.** The board never changes between questions.

The shape of the solution, before we know it:

```
read n, q and s -> prepare something once -> for each question (l, r): print the vowel count of s[l..r]
```

We do not know yet what "prepare something once" is. That is the real question of this problem.

> **Note:** In an interview, say the rules back before you solve: "vowels are only a, e, i, o, u; y is not one; l and r are 1-based and both included". Each of these 3 sentences is a place where a quick solution goes wrong.

### Questions about the input

- How long is the board? **From 1 to 10^5 letters.**
- Can a letter be uppercase, a digit or a space? **No.** Only `a` to `z`, and the string has no spaces, so it is 1 token.
- How many questions? **From 1 to 5 · 10^4.**
- Can `l` be bigger than `r`? **No.** Always `1 ≤ l ≤ r ≤ n`, so a stretch has at least 1 letter.
- Can 2 questions be the same? **Yes.** Nothing forbids it, and each one gets its own line.

### Questions about the output

- How many lines? **Exactly `q`,** one per question, in the order they were asked.
- How big can an answer be? **At most `r - l + 1`,** and at most `n = 10^5`. That fits easily in an `int`.
- Can an answer be 0? **Yes,** when the stretch has only black letters, like `rhythms` or a single `b`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few boards by hand.

**Example 1:** `s = jalebi`, questions `(1, 6)`, `(2, 4)`, `(5, 5)` → `3`, `2`, `0`.

**Why this example?** It has a vowel at an even position and black letters between them, so the answers change from question to question. The last question is a single letter, the smallest stretch there is.

**Example 2:** `s = pyaaz`, questions `(1, 5)`, `(1, 2)`, `(2, 2)` → `2`, `0`, `0`.

**Why this example?** It has a `y`. The stretch `p y` has no vowel, and the single letter `y` has no vowel either. A program that treats `y` as a vowel prints `3`, `1`, `1` here.

**Example 3:** `s = uttarakhand`, questions `(1, 11)`, `(6, 11)` → `4`, `2`.

**Why this example?** The first letter is a vowel. Letter 1 is `s[0]` in code, so a program that mixes up 0-based and 1-based indexes loses this `u` and prints `3` for the first question.

Let's start from index 0 and do Example 1 slowly, the way a program would.

The board is `j a l e b i`. In code, `s[0] = j`, `s[1] = a`, `s[2] = l`, `s[3] = e`, `s[4] = b`, `s[5] = i`. Question `(2, 4)` means letters 2, 3, 4, which are `s[1]`, `s[2]`, `s[3]`:

- `s[1] = a`: a vowel, count = 1.
- `s[2] = l`: not a vowel, count stays 1.
- `s[3] = e`: a vowel, count = 2.

The answer is 2. Notice we walked from `s[l - 1]` to `s[r - 1]`. Writing that down once saves us from guessing later.

Observations:

- **One question is easy.** Walk the stretch and count, as we just did.
- **The board never changes.** Every question reads the same letters. If 2 questions overlap, we count the overlap 2 times.
- **The work can be huge.** A question can cover the whole board, and there are many questions.
- **Counting is adding.** If we write 1 under every vowel and 0 under every other letter, the answer to a question is the **sum** of those 0s and 1s over the stretch. So this is a **range sum** problem in disguise.

The last observation is the key one. The lesson of this chapter gives range sums in O(1) with a prefix array. Let's first see why the plain way is not enough.

### Brute force

The plain way answers each question on its own.

```
for each question (l, r):
    count = 0
    for j from l to r:
        if s[j - 1] is a, e, i, o or u: count = count + 1
    print count
```

It is clearly correct: it checks every letter of the stretch exactly once.

How much work is it? A question can cover the whole board, 10^5 letters. With 5 · 10^4 such questions, that is 10^5 · 5 · 10^4 = 5 · 10^9 letter checks. A judge does about 10^8 to 10^9 simple steps per second, so this takes many seconds. The time limit is 1 second for C++. It is still a fine checker for small tests, and our `brute.py` is exactly this.

**Complexity boxes.** The brute force is O(n · q). What would be better?

- O(n log n + q log n): sorting or binary search. Nothing here needs an order, so this does not fit naturally.
- **O(n + q): one pass over the board, then O(1) per question.** This is what we want. It needs a table built once that answers any stretch in a few steps.

> **Note:** When many questions ask about the same unchanging data, think "prepare once, answer fast". The work moves from the questions to a single pass before them.

### Optimal

Let's write the 0/1 marks under Example 1:

```
letter:   1  2  3  4  5  6
s:        j  a  l  e  b  i
mark:     0  1  0  1  0  1
```

Now keep a running total from the left. Call it `pre`. `pre[i]` is the number of vowels among the **first `i` letters**. Before any letter, the total is 0, so `pre[0] = 0`.

```
i:        0  1  2  3  4  5  6
pre[i]:   0  0  1  1  2  2  3
```

Each `pre[i]` takes one step from the one before it:

```
pre[i] = pre[i - 1] + (1 if letter i is a vowel, else 0)
```

How does `pre` answer a question? The vowels in letters 1 to `r` are `pre[r]`. The vowels in letters 1 to `l - 1` are `pre[l - 1]`. The stretch `l..r` is "letters 1 to `r`" with "letters 1 to `l - 1`" taken away. So:

```
vowels in s[l..r] = pre[r] - pre[l - 1]
```

Let's check it on Example 1:

- `(1, 6)`: `pre[6] - pre[0] = 3 - 0 = 3`. Correct.
- `(2, 4)`: `pre[4] - pre[1] = 2 - 0 = 2`. Correct: the `j` at letter 1 is taken away, and it was 0 anyway.
- `(5, 5)`: `pre[5] - pre[4] = 2 - 2 = 0`. Correct: a single `b`.

And Example 3, `uttarakhand`. The marks are `1 0 0 1 0 1 0 0 1 0 0`, so `pre = 0 1 1 1 2 2 3 3 3 4 4 4`. Question `(1, 11)` is `pre[11] - pre[0] = 4 - 0 = 4`. Question `(6, 11)` is `pre[11] - pre[5] = 4 - 2 = 2`. Both match.

**Why `pre[0] = 0` matters.** With `pre[0]` in place, the question `(1, r)` uses `pre[r] - pre[0]` and needs no special case. Without it, `l = 1` would need `pre[0]` that does not exist, and a C++ program would read before the start of the array. The extra slot at index 0 is the whole trick that keeps the formula the same for every question.

**Why is it correct?** By its definition, `pre[r]` counts the vowels in letters 1..`r`, and `pre[l - 1]` counts those in letters 1..`l - 1`. Since `l - 1 < r`, the first group of letters contains the second, and the difference is exactly the vowels in letters `l..r`. Building `pre` from left to right is correct because `pre[i]` adds exactly one new letter, letter `i`, to the total `pre[i - 1]`.

Now the tempting wrong turns.

The first wrong turn is the index of the letter. The prefix array is 1-based, so it is tempting to write `s[i]` while building `pre[i]`. **But this gives the wrong answer!** The string is 0-based: `s[i]` is letter `i + 1`. With `s[i]`, `pre[1]` looks at letter 2, `pre[2]` at letter 3, and so on. Every prefix is shifted by one letter: the first letter is never counted, and `pre[n]` reads `s[n]`, the position just after the end. In C++, `s[n]` on a `std::string` returns the character `'\0'`, so the program does not crash; it just prints wrong numbers. On Example 1, `(2, 4)` would count letters 3, 4, 5 (`l`, `e`, `b`) and print 1 instead of 2. The lesson: **when 2 index systems meet, write the conversion once, in one place**, like `char c = s[i - 1];`, and use `c` after that.

> **Note:** Pick one index system per array and say it in a comment. Here `pre` is 1-based, with an extra `pre[0] = 0`, and `s` is 0-based. Letter `i` is always `s[i - 1]`.

The second wrong turn is the vowel test. Writing `"aeiouy"`, from habit or from an English lesson, counts `y`. On Example 2 the answer to `(1, 2)` becomes 1, because of the `y` in `pyaaz`. Forgetting one vowel, like writing `"aeio"`, is the same mistake in the other direction. The statement lists exactly 5 vowels, so copy them from the statement and test a word with `y` and a word with `u`.

The third wrong turn is correct but slow: build nothing, and rescan every question, as in the brute force. It passes the samples and small tests easily, which makes it feel right. The hidden tests have 5 · 10^4 questions, each covering almost all 10^5 letters, and that program needs about 5 · 10^9 checks.

**C++: the prefix count.**

```cpp
vector<int> pre(n + 1, 0);
for (int i = 1; i <= n; i++) {
    char c = s[i - 1];
    bool vowel = (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u');
    pre[i] = pre[i - 1] + (vowel ? 1 : 0);
}
// a question (l, r):
int ans = pre[r] - pre[l - 1];
```

`vector<int> pre(n + 1, 0)` makes `n + 1` slots, all 0. That gives us `pre[0] = 0` for free, and slots 1 to `n` for the letters. An `int` is enough: no count goes above 10^5.

**Java: the same steps.**

```java
int[] pre = new int[n + 1];
for (int i = 1; i <= n; i++) {
    char c = s.charAt(i - 1);
    boolean vowel = (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u');
    pre[i] = pre[i - 1] + (vowel ? 1 : 0);
}
// a question (l, r):
int ans = pre[r] - pre[l - 1];
```

In Java, `new int[n + 1]` starts every slot at 0, so `pre[0] = 0` again comes for free. The string is read with `in.next()` from our fast `In` reader. Reading 10^5 questions with `Scanner` would be slow, and the output goes into a `StringBuilder` that is printed once.

**Python and JavaScript.** Python builds `pre` as a list of `n + 1` zeros and tests `s[i - 1] in VOWELS`, where `VOWELS` is the set of the 5 letters. JavaScript uses an `Int32Array(n + 1)`, which also starts at 0, and `"aeiou".includes(c)`. Both read all of the input at once and print all the answers at once, because printing 5 · 10^4 lines one by one is slow in both.

## Writing The Solution

If the examples and the formula are clear, this part is short. Sanity checks first:

- Does `pre` have `n + 1` slots, with `pre[0] = 0`?
- Does the build loop run `i` from 1 to `n`, both included?
- Is letter `i` read as `s[i - 1]`, not `s[i]`?
- Are exactly `a`, `e`, `i`, `o`, `u` the vowels, and is `y` left out?
- Is every answer `pre[r] - pre[l - 1]`, with `l - 1`, not `l`?
- Are the questions read fast, and are the answers printed in one go?

[[code-tabs]]

The C++ and Java code match step by step: read `n`, `q` and the string, build `pre` in one pass, then answer each question with one subtraction and add it to the output. The C version reads the string with `scanf("%100004s", ...)` into a fixed buffer and writes the answers with `sprintf` into one big buffer. All 5 versions do the same O(n + q) work.

## Testing / Reflection

Let's run the code on Example 1, `jalebi` with the questions `(1, 6)`, `(2, 4)` and `(5, 5)`. First we watch `pre` fill up letter by letter, then each question become one subtraction.

[[visual:vowel-prefix-dry-run]]

`pre` ends as `0 0 1 1 2 2 3`. The 3 questions become `3 - 0 = 3`, `2 - 0 = 2` and `2 - 2 = 0`. The output is 3, 2, 0, the same as by hand.

**Time complexity:** building `pre` takes 1 step per letter, O(n). Each question is 1 subtraction, O(1), so all questions take O(q). In total O(n + q). For n = 10^5 and q = 5 · 10^4, that is about 1.5 · 10^5 steps, against 5 · 10^9 for the brute force.

**Space complexity:** O(n) for the `n + 1` slots of `pre`, plus the input and the output.

Interesting observations:

- **Counting is summing 0s and 1s.** Any "how many letters of a kind in a range" question turns into a range sum of marks.
- **The extra slot `pre[0] = 0` removes the special case** for stretches that start at letter 1.
- **A prefix array trades a little memory for a lot of time.** `n + 1` integers, and every question drops from O(n) to O(1).
- **The same idea counts anything you can mark with 0 or 1**: digits in a string, even numbers in an array, days with rain. Only the test that makes the mark changes.

How we tested it:

- The brute force, rescanning each stretch, checked every small test.
- Boards with only `y`, and the word `rhythms`, catch counting `y`.
- Boards that start with a vowel, and questions on letter 1 and letter `n`, catch the shifted index.
- The board `aeiou` with single-letter questions at both ends checks the borders.
- 5 · 10^4 questions that each cover almost all 10^5 letters catch the rescan.
- A board with no vowels checks the answer 0, and a board of only vowels checks the answer `n`.

Common mistakes:

- Reading letter `i` as `s[i]` instead of `s[i - 1]`.
- Answering with `pre[r] - pre[l]`, which drops letter `l` from the stretch.
- Counting `y`, or forgetting one of the 5 vowels.
- Making `pre` only `n` slots long, so `pre[n]` does not exist.
- Rescanning every stretch, which is correct but too slow.
- Reading the input with `Scanner` in Java, or printing each answer with `endl` in C++.

Related problems in this chapter: `rainfall-range-totals` (the same range sum, with numbers instead of marks), `over-runs-zero-based` (the same formula when the questions are 0-based) and `even-readings-in-range` (a prefix count with a different test for the mark).

Interview follow-ups:

- **What if a question asks for every vowel separately, how many `a`, how many `e` and so on?** Keep 5 prefix arrays, one per vowel, and answer each with its own subtraction. More generally, 26 arrays give the count of any letter in O(1).
- **What if the board is repainted, so letters change between questions?** A plain prefix array would need O(n) work per change. A Fenwick tree or a segment tree supports both a change and a range count in O(log n). That comes later in the course.
- **What if memory is tight and `n` is huge?** The counts fit in 32 bits here. For a board of 10^9 letters you would read it in chunks and store `pre` only at every 1000th letter, then count at most 999 letters directly per question.
- **What if the questions are 0-based, like `s[l..r]` with `0 ≤ l ≤ r < n`?** Then the answer is `pre[r + 1] - pre[l]`. Same idea, shifted by one: write the shift down before coding.
- **What if the string has uppercase letters too?** Lower each letter first, or add `A`, `E`, `I`, `O`, `U` to the test. Ask which is meant.

**Revision card:** mark vowels with 1 and others with 0; `pre[0] = 0`, `pre[i] = pre[i - 1] + mark(s[i - 1])`; answer `pre[r] - pre[l - 1]`; O(n + q); letter `i` is `s[i - 1]`, `y` is not a vowel, and never rescan a stretch per question.

**Turn "how many of a kind in a range" into a sum of 0s and 1s, and one prefix array answers every question with a single subtraction.**
