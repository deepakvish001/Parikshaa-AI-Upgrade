## Problem

**A row of `n` stalls gets canopies in `c` colours. Some stalls already have their colour; the others are free. Two neighbours may not share a colour. Print every colouring, trying the colours in the given order from stall `0` on, and then print how many there are.**

```text
Input        Output
3 2          GRG
GR           1
?R?
```

Stall 1 is fixed to `R`. Stall 0 tries `G` first, and that is fine. Stall 2 must also differ from `R`, so it is `G`. When stall 0 tries `R`, the fixed `R` next to it clashes at once, and that branch ends. Only `GRG` is left.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask two things before you write anything. "May a fixed stall break the rule, and what do I print then?" and "In which order do you want the answers?" Here a clash between fixed stalls is allowed in the input and simply gives the answer `0`. The order is the given colour order, not the alphabet. A correct set of colourings in a different order is a wrong answer.

Let's break the statement into its **key parts**:

- There are **`n` stalls in a row**, numbered `0` to `n − 1`. Stall `i` has at most two neighbours: `i − 1` and `i + 1`.
- There are **`c` colours**, each one capital letter. Their **order is the order in the second line**. `YRG` means Y first, then R, then G.
- A stall is either **free** (`?`) or **pre-coloured** (a letter). A pre-coloured stall **keeps** its letter. It is never painted over.
- The only rule: **neighbours differ**. Stalls far apart may share a colour, and a colour may be unused.
- We print **every** colouring, as a string of `n` letters, in the order that comes out when we paint stall `0` first and try the colours in the given order on each stall.
- Then we print the **count**. If there is no colouring at all, the output is just `0`.
- `paintFrom` must be **recursive**, and it must **check each colour the moment it is placed**, not at the end.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int paintFrom(int pos, const string& colours, const string& pattern, string& cur, string& lines) {
    // base case: pos == n: every stall is painted: write cur, return 1
    // choices: all colours if pattern[pos] is '?', else only pattern[pos]
    // for each choice x in order: skip x if it equals cur[pos - 1]
    //     push x, recurse on pos + 1, pop x
    // return the number of colourings found below this call
}
```

We don't know every line yet. But we know what goes in (the stalls painted so far, and the next stall `pos`) and what comes out (lines added, and a count).

### Questions about the input

- Can `n` be 1? **Yes.** One stall has no neighbour, so every allowed colour works.
- Can `c` be 1? **Yes.** Then any row of two or more stalls has no colouring.
- Can two fixed neighbours have the same colour? **Yes.** Then the answer is `0`.
- Can the pattern use a letter that is not a colour? **No.** Every letter in it is one of the `c` colours.
- Are the colours sorted? **No.** Their order is part of the question.

> **Note:** The worst output is 10 free stalls and 4 colours. The first stall has 4 choices and every next stall has 3, so there are `4 · 3^9 = 78732` colourings. Each line has 10 letters and a newline, so the output is about 866 KB. That is why `n` stops at 10: with 11 stalls the output would pass 2.5 MB.

### Questions about the output

- How many lines? **The count plus one**, or exactly one line (`0`) when nothing works.
- What is on a line? **`n` letters, no spaces.**
- Is the order free? **No.** It is the paint-from-the-left, try-in-the-given-order order.
- Can the count overflow? **No.** It is at most 78732.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 3, colours: G R, pattern: ???
GRG
RGR
2
```

**Why this example?** It has no fixed stall at all, so it shows the rule alone. With two colours a valid row must alternate, and there are only two ways to alternate. Note that `GRG` comes first because `G` is first in the colour line.

```text
n = 3, colours: G R, pattern: ?R?
GRG
1
```

**Why this example?** It is the first sample. The fixed `R` in the middle removes one of the two rows of the first example. It also shows that the rule must be checked on a fixed stall too: when stall 0 is `R`, the clash is found the moment we reach stall 1.

```text
n = 4, colours: Y R G, pattern: ?G??
YGYR
YGYG
YGRY
YGRG
RGYR
RGYG
RGRY
RGRG
8
```

**Why this example?** It is the second sample. The colour order `Y R G` is not alphabetical, and the output follows it: every `Y` comes before every `R`. The answer is a product, `2 · 1 · 2 · 2 = 8`, because each stall only has to look at the one on its left.

We will use the first sample for the hand run and the dry run, and the second one for the recursion tree.

Some observations:

- When we paint from the left, the stall on the **left** of `pos` is already painted, and the stall on the **right** is not. So the only neighbour we can test at stall `pos` is stall `pos − 1`.
- That one test is enough. Every pair of neighbours `(i − 1, i)` is tested exactly once, when stall `i` is painted. So if every placement passes its test, the whole row is valid.
- A fixed stall is just a stall with **one choice** instead of `c`. It still has to pass the same test.
- If a choice fails the test, **every** row that starts this way fails too. So we can skip the whole branch, not just one row. This is what "check at every step" buys us.
- The asked order is the **dictionary order** of the rows, if we read each letter by its place in the colour line.

### Brute force

The simplest idea is to make **every** string of `n` colours and keep the good ones. Python's `itertools.product(colours, repeat=n)` gives all `c^n` strings, and it gives them in dictionary order of the colour line, which is exactly the asked order. For each string we test two things: it matches the pattern (each fixed stall has its letter), and no two neighbours are equal.

Let's run it by hand on the first sample, colours `G R`, pattern `?R?`:

```text
GGG  stall 1 is not R          drop
GGR  stall 1 is not R          drop
GRG  matches, G R G alternate  keep
GRR  stalls 1 and 2 are equal  drop
RGG  stall 1 is not R          drop
RGR  stall 1 is not R          drop
RRG  stalls 0 and 1 are equal  drop
RRR  stalls 0 and 1 are equal  drop
count = 1
```

```python
for t in product(colours, repeat=len(pattern)):
    if all(p == "?" or p == x for p, x in zip(pattern, t)) and all(a != b for a, b in zip(t, t[1:])):
        out.append("".join(t))
```

This is our `brute.py`, and it is correct. But look at the cost. It builds all `c^n` strings even when almost all of them are bad. For 10 stalls and 4 colours that is `4^10 = 1048576` strings, to keep 78732 of them. Even a single fixed stall changes nothing: the brute still builds every string, and throws away three out of four only after building them. It also has no recursion in it, and the next problems of this chapter (queens, grids, sudoku) are far too big for "build everything, check at the end". So let's build the search that checks as it goes.

### Optimal

Let's use the **leap of faith**. We make one promise:

> `paintFrom(pos)` prints, in the right order, every valid colouring whose first `pos` stalls are the ones in `cur`, and returns how many it printed. It may assume that `cur` itself has no clash.

With that promise the function is short:

- **Base case:** `pos == n`. Every stall is painted, and every pair was tested on the way, so `cur` is one valid colouring. Write it and return `1`.
- **Recursive case:** the choices for stall `pos` are all colours in the given order if the stall is free, or only its own letter if it is fixed. For each choice `x`: if `pos > 0` and `cur[pos − 1] == x`, **skip it at once**. Otherwise push `x`, call `paintFrom(pos + 1)`, add its count to `ways`, and pop `x`. Return `ways`.

```python
def paint_from(pos, colours, pattern, cur, lines):
    n = len(pattern)
    if pos == n:
        lines.append("".join(cur))
        return 1
    ways = 0
    choices = colours if pattern[pos] == "?" else pattern[pos]
    for x in choices:
        if pos > 0 and cur[pos - 1] == x:
            continue
        cur.append(x)
        ways += paint_from(pos + 1, colours, pattern, cur, lines)
        cur.pop()
    return ways
```

This is the **choose, explore, unchoose** template of the lesson: push is the choose, the call is the explore, the pop is the unchoose. The `continue` before the push is the **check**. It costs one comparison, and every time it fires it removes a whole subtree.

Why is the order right? The loop tries the colours of stall `pos` in the given order. By the promise, the call for colour `x` prints all colourings that start with `cur` plus `x`, and they all come out before the loop moves on to the next colour. So the rows come in blocks by the colour of stall `pos`, and the blocks are in the colour order. At every stall this repeats, which is exactly dictionary order by the colour line.

Why is every printed row valid? It matches the pattern, because a fixed stall only ever offers its own letter. And it has no clash, because each pair `(i − 1, i)` passed its test when stall `i` was painted.

Why is no valid row missed? Take any valid row. At each stall its colour is one of the choices, and it passes the test, because the row has no clash. So the search walks down exactly that path and reaches the base case. Nothing we skip can lead to a valid row, because a clash on the left never goes away.

Why may we trust the smaller calls? Look at the number of stalls left, `n − pos`. Each call only makes calls with one stall fewer, and after `n` steps we reach the base case, which is surely right. If the promise holds with `k − 1` stalls left, the loop makes it hold with `k` left. That is induction.

#### The recursion tree for the second sample

Each node shows `cur`. The edges show the colour placed. Colours `Y R G`, pattern `?G??`.

```text
                          []
          Y /             | R              \ G
          [Y]            [R]              [G]   stall 1 is G: clash, branch ends
           | G            | G
         [YG]           [RG]
       Y /   \ R       Y /   \ R
   [YGY]    [YGR]    [RGY]    [RGR]
   R / \ G  Y / \ G  R / \ G  Y / \ G
  YGYR YGYG YGRY YGRG RGYR RGYG RGRY RGRG
```

The tree has 18 calls: 1 root, 3 one-letter prefixes, 2 two-letter prefixes, 4 three-letter prefixes, and 8 leaves. The `[G]` branch dies after one test, because the fixed `G` on stall 1 clashes with it. Inside `[YG]` the colour `G` is not even shown: it fails the test against stall 1 and is skipped before any call. The leaves, read **left to right**, are the eight lines of the output.

#### The stack frames, step by step

Here is the first sample as the call stack sees it. Each line is one event; the indentation is the depth. `cur` is **one shared list** for the whole search.

```text
f(pos=0, cur=[])          x = G: no stall on the left, push G
  f(pos=1, cur=[G])         stall 1 is fixed R: R != G, push R
    f(pos=2, cur=[G, R])      x = G: G != R, push G
      f(pos=3, cur=[G, R, G])   leaf: write "GRG", returns 1
    f(pos=2)                  ways = 1; pop G; x = R: R == R, skip; returns 1
  f(pos=1)                  ways = 1; pop R; returns 1
f(pos=0)                  ways = 1; pop G; x = R: push R
  f(pos=1, cur=[R])         stall 1 is fixed R: R == R, skip; returns 0
f(pos=0)                  ways = 1; pop R; returns 1
```

The main function prints `GRG` and then `1`. Every push has its pop in the same frame, so when the top call returns, `cur` is empty again. The whole search made 5 calls.

> **Note:** In Java and C we keep `cur` as a fixed array of `n` letters. Painting stall `pos` writes `cur[pos] = x`, and the next try on the same stall simply overwrites it, so there is nothing to pop. We only read `cur[pos − 1]`, which always holds the colour of the current path. The reference still writes `?` back after the call, to make the unchoose step visible.

#### A wrong turn worth seeing

The first mistake is to **trust a fixed stall**. The thought is: "the owner already chose this colour, so I don't need to check it". The code checks the left neighbour only when `pattern[pos]` is `?`. Trace colours `G R` and pattern `?G`. Stall 0 tries `G` and pushes it. Stall 1 is fixed `G`, the check is skipped, and `GG` is printed. Then `RG`. The output has a row with two green neighbours. On the first sample it prints `RRG` as well as `GRG`. **Lesson: a fixed stall has fewer choices, not fewer rules. Every placement passes the same test.**

The second mistake is the opposite: to **forget the pattern**. The loop always runs over all `c` colours, so a fixed stall gets painted over. The neighbour test is still right, so every printed row is a clean row, but it is the answer for a row of free stalls. On the first sample it prints `GRG` and `RGR`, and `RGR` has a green stall 1 where the owner paid for red. **Lesson: the choices of a step come from the input, not only from the rule.**

The third mistake is about **which neighbour** to test. Someone writes `cur[pos + 1] == x`, thinking "the next stall must differ". But stall `pos + 1` is not painted yet. In the Java version the array starts as a copy of the pattern, so `cur[pos + 1]` holds `?` at first and later whatever colour an **earlier branch** left there. Trace colours `R G` and pattern `??`. Stall 0 gets `R`, stall 1 has no right neighbour and takes `R` and then `G`: the rows `RR` and `RG`. Back on stall 0, the colour `G` is now compared with the stale `G` in `cur[1]` and skipped. The output is `RR`, `RG`, `2`: the count is even right, but one row is bad and `GR` is missing. **Lesson: when you fill from the left, only the left is known. Test against what is placed, never against what is still to come.**

The last one is not a wrong answer, but it is the trap this chapter is about: **checking only at the end**. Paint every stall with every allowed colour and test the full row at the leaf. The answers are the same. The cost is not:

| row | colourings | calls, check at every step | calls, check at the end |
|---|---|---|---|
| `?R?`, colours `G R` | 1 | 5 | 9 |
| `???`, colours `R G B` | 12 | 22 | 40 |
| `?R??R?`, colours `R G` | 0 | 6 | 41 |
| 10 free, colours `R G B` | 1536 | 3070 | 88573 |
| 10 free, colours `R G B Y` | 78732 | 118097 | 1398101 |

With 4 colours the late check builds every one of the `4^10` rows, more than ten times the work. With 3 colours it is almost thirty times. **Lesson: test a rule the moment the pieces it needs are in place. A test at the leaf can only reject one row; a test at depth `k` rejects every row below it.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the base case `pos == n`, and does it write the row and return `1`? Yes.
- Does a free stall try **all** colours, in the order of the colour line? Yes.
- Does a fixed stall try **only** its own letter? Yes.
- Is the test against `cur[pos − 1]`, the stall on the **left**, and is it guarded by `pos > 0`? Yes.
- Does the test run for fixed stalls too? Yes, it is the same loop for both.
- Is there a pop for every push, right after the call? Yes.
- Is the count added only from the base case? Yes.
- Is the output built in one string or list and printed once? Yes: 78732 separate prints are slow in some languages.
- In C, is the buffer large enough? 78732 lines of 11 bytes fit in `78732 × 11` bytes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, colours `G R` and pattern `?R?`. The frames show each colour going onto a stall, the leaf writing `GRG`, the colours coming off again, and the `R` branch on stall 0 ending at its very first test.

[[visual:stalls-dry-run]]

### What is the time complexity?

Count the calls. Every call in the tree is a **clash-free prefix**: its stalls follow the pattern and have no equal neighbours, because a prefix with a clash is never entered. With `c` colours there are at most `c · (c − 1)^(k − 1)` clash-free rows of length `k`. Each call does a loop of at most `c` steps, and each leaf copies a row of `n` letters. For 10 free stalls and 4 colours that is 118097 calls and 78732 rows of 10 letters, well under a second in every language. In general the time complexity is `O(c · P + K · n)`, where `P` is the number of clash-free prefixes and `K` the number of colourings. Since the output alone is `K · n` letters, and `P` is at most about 1.5 times `K` when every stall is free, nothing can be much faster.

### What is the space complexity?

The stack holds at most `n + 1 = 11` frames and `cur` holds at most `n` letters, so the search uses `O(n)`. The collected output is `O(K · n)`, which we must produce anyway.

### Interesting observations

- With every stall free the count has a formula, `c · (c − 1)^(n − 1)`: `c` choices for stall 0, then `c − 1` for every next one. Fixed stalls break the formula, which is why we search.
- With 2 colours and no fixed stall there are always exactly 2 colourings, the two alternating rows.
- With 1 colour the answer is `1` for one stall and `0` for more.
- A fixed stall can make the answer `0` without touching another fixed stall. In `?R??R?` with colours `R G` the free stalls between the two `R`s are forced to `G R`, and then the second `R` clashes.
- The first printed row always uses the earliest allowed colour on every stall, so it is the "greedy" row. If you only needed one colouring, you could stop at the first leaf.

### Common mistakes

- Skipping the test on fixed stalls: a free stall next to a fixed one may copy its colour.
- Painting over fixed stalls: the output is the list for an all-free row.
- Testing `cur[pos + 1]`: that stall is not painted yet.
- Forgetting the guard `pos > 0`: on stall 0 there is no left neighbour, and `cur[pos − 1]` is an error on an empty list in Python and out of bounds in C++ and Java.
- Sorting the colours: the order must follow the colour line.
- Checking the rule only at the leaf: correct, but it builds `c^n` rows.
- Printing a blank line or `0` with an extra line when there is no colouring: the output is only `0`.

### Edge cases our tests check

One stall with one colour; two stalls with one colour (answer `0`); a single fixed stall; two fixed neighbours that clash; a free stall just before a fixed one; the forced chain `?R??R?` that ends in `0`; colours given in reverse or mixed order; both ends fixed to the same colour; every stall fixed; 10 stalls with 2 colours; and the longest output, 10 free stalls with 4 colours, 78733 lines.

### Interview follow-ups

- "The stalls stand in a **circle**, so the last stall is next to the first." Add one more test at the last stall: it must also differ from `cur[0]`. Do it on stall `n − 1`, not at the leaf, so the branch still dies early.
- "The stalls form a **grid**." Paint row by row, left to right. When you paint a cell, its left and its upper neighbours are already known, so test both.
- "Every colour must be used at least once." Keep a count per colour. If the stalls left are fewer than the colours not yet used, return at once: that is a **bound**, the second pruning tool of the lesson.
- "Only print the count, for `n` up to 50." Listing is impossible then, and the count is much larger than 78732. A later chapter counts this without listing every row.
- "Print only the first colouring." Return `true` from the base case and stop the loop as soon as a call says `true`, as the word search of the lesson does.

**Reflection: the whole speed-up of backtracking comes from one line, the `continue` that tests the newest colour against the stall on its left; put the test as early as the rule allows, and the tree holds only prefixes that can still become answers.**
