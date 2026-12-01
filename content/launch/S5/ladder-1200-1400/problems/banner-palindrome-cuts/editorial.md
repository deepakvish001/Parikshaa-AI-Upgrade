## Problem

**Cut the word `s` into pieces that each read the same both ways (mirror pieces), and print every such cutting, in the order "shorter piece first". Write it as `cutWays(s)`.**

```text
Input    Output
aab      2
         a a b
         aa b
```

`a`, `a`, `b` are single letters, so they are mirror pieces. `aa` is a mirror piece too. `ab` and `aab` are not, so no other cutting exists.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the two questions that matter are "do I print the ways or only count them?" and "in which order?". The order rule decides how the loops must run.

Let's break the statement into its **key parts**:

- The input is **one word** of at most 12 lowercase letters.
- A cutting uses **every letter once, in order**. We never skip or move a letter.
- Every piece must be a **mirror piece** (a palindrome).
- We print **all** cuttings, not only one, and the **count** first.
- The order: compare piece by piece; at the first difference, the **shorter piece wins**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<string> cutWays(const string& s) {
    // returns every cutting, as pieces joined by single spaces,
    // already in the asked order
}
```

We don't know the inside yet. But we know the input (a word), the output (a list of lines) and the kind of work: we have to **try** choices and keep the good ones.

### Questions about the input

- Can the word have one letter? **Yes.** The answer is then 1 way: the letter itself.
- Can letters repeat? **Yes**, and repeats are exactly what make long mirror pieces.
- Is the word long? **No**, at most 12 letters.

### Questions about the output

- Can there be zero ways? **No.** Cutting after every letter always works, because a single letter is a mirror piece.
- What is the largest number of ways? **2048.** A word of 12 equal letters, like `aaaaaaaaaaaa`, can be cut at any of its 11 gaps or not, and every piece is still made of equal letters. That is `2^11 = 2048` ways.
- How big is the output then? 2048 lines of at most 23 characters: small.

### Questions about the pieces

- Can a piece be one letter? **Yes**, always a mirror piece.
- Can a piece be the whole word? **Yes**, if the whole word is a palindrome (`abba`).
- Can two pieces overlap or leave a gap? **No.** Each letter is in exactly one piece.
- Do two cuttings with the same pieces in the same order count once? **Yes**, a cutting is fixed by where the cuts are.

> **Note:** "At most 12 letters" is the clue. It says the problem expects us to try choices, because even the number of answers can be exponential. When the output itself can have `2^(n-1)` lines, no method can be faster than that; the goal is to not waste time on top of it.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
a      ->  1 way:  a
```

**Why this example?** It is the smallest input. It shows that the count is never 0.

```text
abba   ->  3 ways:  a b b a  |  a bb a  |  abba
```

**Why this example?** It has a long mirror piece (`abba`) and a short one inside (`bb`). It also shows the order: every way that starts with `a` comes before the way that starts with `abba`.

```text
abca   ->  1 way:  a b c a
```

**Why this example?** `abca` starts and ends with the same letter but is **not** a mirror piece. A check that only looks at the two ends would wrongly accept it and print a second way.

We will use the first sample, `aab`, for the hand run: it has two ways and a piece (`ab`) that must be refused.

Some observations:

- The **first piece** always starts at index 0. It ends somewhere: at 0, 1, 2, ... For each end that gives a mirror piece, the rest of the word is a **smaller copy of the same problem**.
- So the whole job is: choose the first piece, then solve the rest. That is a recursion.
- The order rule talks about the first piece, then the second, and so on. If we try the first piece's lengths from short to long, all ways with a shorter first piece come out first. Inside them, the same is true for the second piece. So **trying shorter pieces first gives exactly the asked order**, with no sorting.

### Which tool and why

The statement says "every way", and the word is tiny (12 letters). From the clue map of this chapter, that is **recursion and backtracking**: pick a choice, explore everything after it, undo it, try the next choice. The pruning is natural: the moment a candidate piece is not a mirror piece, we do not go deeper on it at all. No stack, heap or sorting trick is needed, because the answer itself is exponential. Our only job is to make sure no time is spent on branches that cannot lead to an answer.

### Brute force

The most direct idea: every gap between two letters is either cut or not. A word of `n` letters has `n - 1` gaps, so there are `2^(n-1)` cuttings. Use a bitmask for the gaps.

```python
for mask in range(1 << (n - 1)):
    build the pieces from the mask
    if every piece == piece reversed: keep it
sort the kept cuttings by their piece lengths
```

Let's check it by hand on `aab`. There are 2 gaps, so 4 masks:

```text
mask 00 -> aab        aab is not a mirror piece: drop
mask 01 -> a | ab     ab is not a mirror piece: drop
mask 10 -> aa | b     keep, lengths (2, 1)
mask 11 -> a | a | b  keep, lengths (1, 1, 1)
```

Sorting by the list of lengths puts `(1, 1, 1)` before `(2, 1)`, so `a a b` comes first. Why does comparing lengths work? Two cuttings of the same word that agree on their first `k` pieces also agree on where piece `k + 1` starts. So "the shorter piece" at the first difference is the same as "the smaller length" at the first difference.

For `n = 12` that is 2048 masks, each checked in about 12 steps. It is fast here and it is correct. We keep it as `brute.py` to test the real solution. But it has two weak points that matter in bigger versions of this problem: it builds **every** cutting even when the first piece is already bad, and it needs a **sort** at the end to get the order.

### Optimal

Let's use backtracking. We keep a list `pieces` with the pieces chosen so far. They cover `s[0..start-1]`.

- **Base case:** `start == len(s)`. All letters are used. Save `pieces`, joined by spaces.
- **Choices:** for `end` from `start` to `len(s) - 1`, the next piece is `s[start..end]`. If it is a mirror piece: add it, call `place(end + 1)`, then **remove it** again.

```python
def place(s, start, pieces, ways):
    if start == len(s):
        ways.append(" ".join(pieces))
        return
    for end in range(start, len(s)):
        if is_mirror(s, start, end):
            pieces.append(s[start:end + 1])
            place(s, end + 1, pieces, ways)
            pieces.pop()
```

The mirror check uses two pointers moving towards the middle:

```python
def is_mirror(s, lo, hi):
    while lo < hi:
        if s[lo] != s[hi]:
            return False
        lo += 1
        hi -= 1
    return True
```

Let's run it by hand on `aab` and draw the calls:

```text
place(0) pieces=[]
  end=0: "a" ok -> pieces=[a]
    place(1)
      end=1: "a" ok -> pieces=[a, a]
        place(2)
          end=2: "b" ok -> pieces=[a, a, b]
            place(3): start == 3, save "a a b"
          pop -> [a, a]
      pop -> [a]
      end=2: "ab" not a mirror, skip
  pop -> []
  end=1: "aa" ok -> pieces=[aa]
    place(2)
      end=2: "b" ok -> pieces=[aa, b]
        place(3): save "aa b"
      pop -> [aa]
  pop -> []
  end=2: "aab" not a mirror, skip
```

Two ways, saved in the right order, with no sort. Notice also what did **not** happen: after `ab` was refused, the code never looked at anything that starts with `a | ab`. The brute force builds `a | ab` completely and only then throws it away.

Let's run the second sample, `abba`, more briefly. Only the successful pieces are shown:

```text
place(0): a        -> place(1): b  -> place(2): b  -> place(3): a  -> save "a b b a"
                                   -> place(2): "ba" no
                      place(1): bb -> place(3): a  -> save "a bb a"
                      place(1): "bba" no
place(0): "ab" no, "abb" no
place(0): abba     -> place(4): save "abba"
```

Three ways, in the order of the sample. The refused pieces (`ba`, `bba`, `ab`, `abb`) each cost one check and nothing more.

It helps to see the full recursion tree once, for the word `aaa`. Every piece of equal letters is a mirror piece, so nothing is refused, and the tree shows the largest possible shape for 3 letters:

```text
place(0)
├── a   -> place(1)
│          ├── a   -> place(2)
│          │          └── a  -> place(3) save "a a a"
│          └── aa  -> place(3) save "a aa"
├── aa  -> place(2)
│          └── a   -> place(3) save "aa a"
└── aaa -> place(3) save "aaa"
```

Four leaves, `2^(3-1) = 4` ways. Read the leaves from top to bottom: `a a a`, `a aa`, `aa a`, `aaa`. At every branching node the shorter piece is on top, so the leaves come out in the asked order. For `aab` the same tree loses its lower half: `ab` and `aab` are refused, and only two leaves stay. Count the frames: the deepest chain is `place(0)`, `place(1)`, `place(2)`, `place(3)`, so at most `n + 1 = 13` frames for any input here.

> **Note:** The `pop` after the call is the **undo** step. Without it, `pieces` would still hold `a, a, b` when we try `aa`, and the second way would print as `a a b aa b`. Every backtracking problem has this line; forgetting it is the most common mistake of the whole topic.

A wrong turn worth seeing: "to print in the right order, try the longest piece first, because the whole word is the nicest cutting". Run that on `aab`: the loop tries `aab` (no), `aa` (yes, then `b`), then `a`. It saves `aa b` first and `a a b` second. Same ways, reversed order, wrong answer. **Lesson: the loop order is the output order. Read the order rule, then make the loop match it.**

Why is "shortest first" exactly right, and not only right on this example? Take two different cuttings `A` and `B`, and let piece `k` be the first piece where they differ. Up to that point both took the same choices, so both are inside the same call `place(start)` at that moment. That call tries the ends in increasing order, so the branch with the shorter piece `k` runs completely before the branch with the longer one. Everything saved in the first branch is saved before everything in the second. That is the order rule, word for word.

A second wrong turn: "a mirror piece starts and ends with the same letter, so check `s[start] == s[end]`". That is necessary but not enough: `abca` passes. **Lesson: test a check on a case that passes the easy test and fails the real one.**

A third wrong turn shows up when people save the answer:

```python
if start == len(s):
    ways.append(pieces)
    return
```

This saves the **same list object** every time. The `pop` calls later empty it, so at the end every saved way is the same empty list. Saving `" ".join(pieces)` (or `pieces[:]`) stores a copy that later changes cannot touch. **Lesson: in backtracking, the working list is shared by all branches; anything you keep must be a copy.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the loop try `end` from `start` **upwards**? Yes: shorter pieces first.
- Is there a `pop` after **every** recursive call? Yes.
- Does the base case save a **copy** (the joined string), not the list itself? Yes. Saving the list object would make all saved ways change together.
- Does the mirror check compare **all** pairs of letters? Yes.
- Is the depth safe? At most 13 frames.

[[code-tabs]]

The C version keeps only the end index of each piece in an array and builds the output text at the base case. The idea is the same.

Small differences between the languages:

- In C++, `s.substr(start, len)` makes a new string each time. With at most 12 letters that is nothing. In a bigger version, store `(start, end)` pairs and build the text only when you save a way.
- In Java, `String.join(" ", pieces)` builds the copy for us. `pieces.remove(pieces.size() - 1)` removes by **index**; with a list of `Integer`, `remove(x)` would remove by value instead, a classic Java trap.
- In JavaScript and Python the code is almost the same as the plan.

## Testing / Reflection

Let's watch the code on the first sample, `aab`, step by step: each frame either takes one more mirror piece or reaches the end of the word and saves a way.

[[visual:banner-cuts-dry-run]]

### What is the time complexity?

The recursion tree has one leaf per finished cutting and at most `2^(n-1)` leaves. Each node tries at most `n` ends and each mirror check costs at most `n` steps. A loose bound is `O(2^(n-1) · n^2)`; with `n ≤ 12` that is far below a million steps. The output itself has up to `2^(n-1)` lines of length about `n`, so no method can beat `O(2^(n-1) · n)` in the worst case. The time complexity of our solution is within a factor `n` of that.

### What is the space complexity?

The stack holds at most `n + 1` frames and `pieces` holds at most `n` pieces, so `O(n)` besides the output. The saved ways take `O(2^(n-1) · n)` characters, which is the size of the answer we must print anyway.

A quick sanity check on the numbers: for `aaaaaaaaaaaa` the tree has 2048 leaves and fewer than 4096 inner calls in total, because every inner call has at least one child. Even counting the mirror checks, that is a few tens of thousands of steps. The program finishes in a blink in every language.

### Interesting observations

- The pruning is free: a bad piece is refused before we go deeper, so the tree only contains good partial cuttings. The brute force builds bad cuttings to the end and throws them away.
- The number of ways depends on repeats. All different letters: 1 way. All equal letters: `2^(n-1)` ways.
- The order rule matched the natural loop order. That is common: when an answer list must be in some order, first ask which loop order produces it for free.
- Here are some counts, which make good quick tests:

```text
word           ways
a              1
abcdefghijkl   1
aab            2
abba           3
racecar        4
aaaa           8
aaaaaaaaaaaa   2048
```

### Checking against the brute force

Small words are the best place to catch bugs. Generate random words of length 3 to 8 over the letters `a` and `b` (two letters give many mirror pieces), run both `brute.py` and the backtracking, and compare the outputs line by line. Two letters matter: over 26 letters almost every piece of length 2 or more is refused, and a bug in the long-piece branch would never show. Our random tests use alphabets of 1 to 5 letters for exactly this reason.

### Common mistakes

- No `pop` after the call: leftover pieces in later ways.
- Checking only the first and last letter: `abca` is accepted.
- Longest piece first: right ways, wrong order.
- Saving the list object instead of a copy: every saved way ends up the same (or empty).
- Printing the ways but forgetting the count line.

### Edge cases our tests check

One letter, two equal letters, 12 equal letters (2048 ways), 12 different letters (1 way), `abca`-style blocks that fool an ends-only check, palindromes inside palindromes like `racecar` and `noonnoon`, and random words over 2 to 5 letters.

### Interview follow-ups

- "Only count the ways, for `n` up to 2000." Printing is then impossible, but counting is a DP: `ways[i]` = sum of `ways[j]` over mirror pieces `s[j..i-1]`. The backtracking tree becomes a table. In code:

```python
cnt = [0] * (n + 1)
cnt[0] = 1
for i in range(1, n + 1):
    for j in range(i):
        if pal[j][i - 1]:
            cnt[i] += cnt[j]
```

`cnt[n]` is the answer, in `O(n^2)` once `pal` is ready.
- "Find the fewest pieces." Also a DP over the end index, or a search that stops a branch as soon as it uses more pieces than the best found so far.
- "Speed up the mirror check." Precompute `pal[i][j]` for all pairs: `s[i] == s[j]` and `pal[i+1][j-1]`.
- "Every piece must have at least 2 letters." Then some words have no cutting at all (`ab`), and the count can be 0: start the loop at `end = start + 1` and print 0 when nothing is saved.
- "Print only the `k`-th way in the order." With the counting DP done from the right (`cnt` of each suffix), you can walk the choices and skip whole branches whose count is smaller than `k`, without listing them. This is the same "skip a subtree by its size" idea as finding the `k`-th arrangement.

**Reflection: backtracking is "choose, explore, undo". The undo line keeps the shared list honest, and the loop order decides the output order, so both deserve a check before you run anything.**
