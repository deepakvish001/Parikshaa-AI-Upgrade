## Problem

**Given a board of letters and a list of words, say for each word whether it can be traced as a trail of side-neighbour cells (up, down, left, right) that never uses a cell twice.**

```text
Input        Output
2 2 2        YES
ab           NO
dc
abcd
abd
```

`abcd` goes right from `a` to `b`, down to `c`, and left to `d`. For `abd`, after `a` and `b` the only free side neighbour of `b` is `c`, and no other cell holds an `a`, so the answer is `NO`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, the two questions that change the code are about moves and reuse. "Which neighbours count: 4 or 8?" and "May a cell be used twice in one word?" Here it is 4 side neighbours and no reuse. A third useful question: "Does finding one word change the board for the next?" Here it does not, and our code must make sure of that.

Let's break the statement into its **key parts**:

- The board has **`r` rows and `c` columns**, at most 6 each, one lowercase letter per cell.
- A trail may **start anywhere** the first letter is.
- Each step goes to a **side neighbour**: up, down, left or right. **No corner steps.**
- A trail may **not use a cell twice**, even if the word repeats a letter.
- We only answer **YES or NO** per word. We do not print the trail.
- Each word is checked on the **original board**. The words are independent.
- `traceFrom` must be **recursive**, and it must mark the cells on the trail by **writing `#`** and **undo** the mark afterwards.

Before any logic, let's write the shape of the function we will fill in:

```cpp
bool traceFrom(vector<string>& grid, const string& word, int k, int i, int j) {
    // fail at once: (i, j) off the board, or grid[i][j] != word[k] ('#' never matches)
    // base case: k is the last index: the whole word is traced
    // choose: keep = grid[i][j]; grid[i][j] = '#'
    // explore: try the 4 side neighbours with k + 1, stop at the first success
    // unchoose: grid[i][j] = keep; return what we found
}
```

We don't know every line yet. But we know what goes in (the letter we need next, `k`, and the cell we stand on) and what comes out (true or false, with the board exactly as it was).

### Questions about the input

- Can the board be a single cell? **Yes.** Then only one-letter words can be found.
- Can a word be longer than the board has cells? **Yes.** Then it can never be traced.
- Can a word be one letter? **Yes.** It is found if that letter is anywhere.
- Can the same word appear twice? **Yes.** Each one gets its own line.
- Are there capital letters or spaces? **No.** Only lowercase letters.

### Questions about the output

- How many lines? **`q`**, one per word, in the input order.
- What is on a line? **`YES` or `NO`.**
- Do we print the trail? **No.**

> **Note:** Writing `#` into the cell is a trick from the lesson. A visited cell then fails the **letter test** by itself, because no word contains `#`. So one comparison checks two rules at once: "is this the right letter?" and "is this cell still free?". But it changes the board, so the letter **must** be written back before the function returns.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
board:  ab      word: abcd    YES   a -> b (right) -> c (down) -> d (left)
        dc      word: abd     NO    b's free side neighbours: only c
```

**Why this example?** It is the first sample. It is the smallest board where a trail must **turn**, and the smallest board where a search fails after going two letters deep. We will use it for the hand run and the dry run.

```text
board:  chai    poha   YES   p, o, h in the middle row, then up to a
        pohe    soda   NO    s, o, d, and then d has no free a next to it
        dosa    hoho   NO    the second o is either the same cell or a corner step away
                idli   NO    there is no l at all
```

**Why this example?** It is the second sample, and every word has a different reason. `poha` needs a turn. `soda` has all its letters but no trail. `hoho` is the trap for two wrong ideas: if you allow corner steps, or if you allow a cell twice, it becomes `YES`. And `idli` can be answered without any search at all.

```text
board:  aaab    word: aab    YES
```

**Why this example?** The first start cell `a` at the far left goes `a`, `a`, and then finds another `a` where it needs `b`. That start fails. The right trail starts at the second cell. If the first try leaves its `#` marks behind, the second start finds a broken board and the answer wrongly becomes `NO`. This is why the undo matters even inside one word.

Some observations:

- A trail is built **one letter per step**, and the choices for the next step are at most **4** cells. After the first step, one of them is the cell we came from, which is marked, so in practice there are at most **3**.
- Most branches die **at once**: a neighbour off the board, a wrong letter, or a `#`. That is one comparison each.
- We can stop at the **first** full match. The question is yes or no, not "how many".
- Some words can be rejected **before** any search. If the word needs a letter more times than the board has it, no trail can exist, because a trail uses each cell once.

### Brute force

The simplest idea is to list **every trail** on the board: start at every cell, walk to side neighbours that are not yet on the trail, and stop when the trail is as long as the longest word. Put the string that each trail spells into a set. Then each word is one set lookup.

Let's run it by hand on the first sample. The trails from the cell `a` are:

```text
a
ab      ad
abc     adc
abcd    adcb
```

From `b`, `d` and `c` there are seven more strings each, like `bcd` and `cdab`. The set has `abcd`, so the first word is `YES`. No trail spells `abd`, so the second word is `NO`.

```python
def walk(i, j, s, used):
    s += grid[i][j]
    seen.add(s)
    if len(s) == longest:
        return
    used.add((i, j))
    for di, dj in ((-1, 0), (1, 0), (0, -1), (0, 1)):
        a, b = i + di, j + dj
        if 0 <= a < r and 0 <= b < c and (a, b) not in used:
            walk(a, b, s, used)
    used.discard((i, j))
```

This is our `brute.py`, and it is correct. Notice that it already backtracks: `used.discard` is the unchoose. But it walks **every** trail of the board, whatever the words are, and it keeps every string in memory. On a 6 × 6 board with words of 10 letters, that is hundreds of thousands of trails. Worse, it cannot stop early for a word, and it cannot skip a trail whose first letters already fail to match. So let's search for each word directly, and cut a branch at the first wrong letter.

### Optimal

Let's use the **leap of faith**. We make one promise:

> `traceFrom(k, i, j)` returns true exactly when `word[k..]` can be traced starting at cell `(i, j)` without using a cell that holds `#`. When it returns, the board is exactly as it was when it was called.

With that promise the function is short:

- **Fail fast:** if `(i, j)` is off the board, or `grid[i][j]` is not `word[k]`, return false. A `#` cell fails here too.
- **Base case:** `k` is the last index of the word. The last letter matched, so return true.
- **Choose:** save the letter in `keep`, and write `#` into the cell.
- **Explore:** for each of the 4 side neighbours, call `traceFrom(k + 1, ...)`. Stop at the first true.
- **Unchoose:** write `keep` back into the cell. Return what we found.

```python
def trace_from(grid, word, k, i, j):
    if i < 0 or i >= len(grid) or j < 0 or j >= len(grid[0]) or grid[i][j] != word[k]:
        return False
    if k == len(word) - 1:
        return True
    keep = grid[i][j]
    grid[i][j] = "#"
    ok = False
    for di, dj in STEPS:
        if trace_from(grid, word, k + 1, i + di, j + dj):
            ok = True
            break
    grid[i][j] = keep
    return ok
```

And the function around it:

```python
def has_trail(grid, word, have):
    for ch in set(word):
        if word.count(ch) > have.get(ch, 0):
            return False
    for i in range(len(grid)):
        for j in range(len(grid[0])):
            if trace_from(grid, word, 0, i, j):
                return True
    return False
```

`have` counts the letters of the board once, at the start. The first loop is the **letter-count check**: a cheap test that rejects some words with no search at all.

Why is a true answer right? The calls that returned true form a chain of cells, one per letter, each a side neighbour of the one before, each holding the right letter. No cell repeats, because every cell on the chain held `#` while the deeper calls ran, and a `#` fails the letter test.

Why is no trail missed? Take any real trail of the word. Its start cell is tried by `has_trail`. At each step its next cell is one of the 4 neighbours we try, it holds the right letter, and it is not on the trail so far, so it is not `#`. So the search can follow it to the end. The search may find a different trail first, which is fine: the answer is only YES or NO.

Why may we trust the smaller calls? Look at the letters left, `len(word) − k`. Each call only makes calls with one letter fewer, and the last letter is the base case. The promise also says the board comes back unchanged, and that is exactly what the unchoose line gives: whatever the deeper calls did, they undid it, and we undo our own `#`.

Why is the letter-count check safe? A trail uses each cell at most once, so a trail for the word contains each letter as many times as the word does. If the board has fewer copies of some letter, no trail can exist. The check never says NO to a word that has a trail.

#### The recursion tree for `abd`

Each node is one call `f(k, i, j)`. Rows and columns start at 0. Calls that fail at the first line are leaves of the tree.

```text
f(0, 0,0) 'a' ok, mark
  f(1, -1,0)   off the board
  f(1, 1,0)    'd' is not 'b'
  f(1, 0,-1)   off the board
  f(1, 0,1) 'b' ok, mark
    f(2, -1,1)   off the board
    f(2, 1,1)    'c' is not 'd'
    f(2, 0,0)    '#' is not 'd'   (the a is on the trail)
    f(2, 0,2)    off the board
    undo b, return false
  undo a, return false
f(0, 0,1)    'b' is not 'a'
f(0, 1,0)    'd' is not 'a'
f(0, 1,1)    'c' is not 'a'
```

12 calls, and only 2 of them mark a cell. Ten calls die after a single test. That is pruning by the order of the tests: bounds first, then the letter.

#### The stack frames, step by step

Here is the word `abcd` of the first sample as the call stack sees it. The board is **one shared grid**; we write the board after each event.

```text
f(k=0, 0,0)            'a' matches; mark            board  #b / dc
  f(k=1, -1,0)           off the board, false
  f(k=1, 1,0)            'd' is not 'b', false
  f(k=1, 0,-1)           off the board, false
  f(k=1, 0,1)            'b' matches; mark          board  ## / dc
    f(k=2, -1,1)           off the board, false
    f(k=2, 1,1)            'c' matches; mark        board  ## / d#
      f(k=3, 0,1)            '#' is not 'd', false
      f(k=3, 2,1)            off the board, false
      f(k=3, 1,0)            'd' matches, last letter: true
    f(k=2, 1,1)            ok = true; undo c         board  ## / dc
  f(k=1, 0,1)            ok = true; undo b           board  #b / dc
f(k=0, 0,0)            ok = true; undo a             board  ab / dc
```

The answer is `YES`, and the board ends exactly as it started, so the next word, `abd`, sees the real board. 10 calls in all.

> **Note:** The loop stops at the first success, but the undo line still runs, because the `break` only leaves the loop, not the function. If you write `return true` inside the loop instead, the `#` stays on the board. In C++ and Java the loop condition `!ok` does the same job as `break`.

#### A wrong turn worth seeing

The first mistake is to **forget the undo**. The `#` is written, the search goes on, and the letter never comes back. Take the second sample. `chai` is found, and the cells of `c`, `h` and `a` in the top row stay `#`. Then `poha` needs the `a` of the top row, which is now `#`, and the answer is `NO`. Inside one word it breaks too: on the board `aaab` the first start marks two cells and fails, and the second start cannot use them. **Lesson: every mark you make before the calls, you remove after them. The board you hand back must be the board you were given.**

The second mistake is about **moves**. Some people write the 8 directions from memory, as for a king in chess. Then `hoho` on the canteen board is found: `h`, `o`, `h` in a little corner, and then a corner step from the last `h` down to the other `o`. On the first sample, `abd` is found too: `b` to `d` is a corner step. **Lesson: read which neighbours the statement allows, and write exactly those.**

The third mistake is to **not mark at all**. Then the trail may walk back onto a cell it has already used. On the board `aa / bb`, the word `aba` goes `a`, `b`, and back to the same `a`, and the answer is `YES`. On the canteen board `hoho` goes `h`, `o`, `h`, `o` on just two cells. **Lesson: the mark is what turns a walk into a trail. Without it the search counts walks.**

The last one is not wrong, only slower: **no letter-count check**. On a 6 × 6 board of 36 `a`s, the word `aaaaaaaaab` has no `b` to end on. Without the check, the search walks every trail of nine `a`s from every start before it gives up:

| board | word | calls with the check | calls without it |
|---|---|---|---|
| `ab / dc` | `abd` | 12 | 12 |
| canteen board | `idli` | 0 | 16 |
| 36 cells of `a` | `aaaaaaaaab` | 0 | 299156 |
| 36 cells of `a` | `aaaaaaaaaa` | 18 | 18 |

For 50 such words that is about 15 million calls. In C++ that is still fast, but in Python it took us about 2.6 seconds against a limit of 3. The check costs a few counts per word and takes the whole search away. **Lesson: before an exponential search, look for a cheap fact that already decides the answer.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the bounds test before the letter test, so we never read outside the board? Yes.
- Does `#` fail the letter test, because words only have lowercase letters? Yes.
- Is the base case "`k` is the last index", checked after the letter matched? Yes.
- Are there exactly 4 directions: up, down, left, right? Yes.
- Is the letter saved before `#` is written, and written back before every return after the mark? Yes.
- Does the search stop at the first success? Yes, with `break` or `!ok`.
- Is `have` counted once from the original board, and is the letter-count check done before the starts? Yes.
- Is every cell tried as a start, not only the first match? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, the board `ab / dc`. The frames show each matched cell being marked with `#`, the `d` found next to the `c`, the marks being undone on the way back, and then the search for `abd` stopping when `b` has no free `d` beside it.

[[visual:trail-dry-run]]

### What is the time complexity?

Count the calls for one word of length `L`. From a start cell the first step has at most 4 choices, and every later step at most 3, because the cell we came from is marked. So one start makes at most about `4 · 3^(L − 2)` trails, each with a few failing calls around it, and there are `R · C` starts. For `L = 10` on 36 cells that bound is about 2.8 million calls per word. The real number is much lower, because the edges of the board and the marked cells cut many steps: 299156 on the all-`a` board, the worst case, and only tens of calls on a board of mixed letters, where most branches die at the first wrong letter. So the time complexity is `O(R · C · 3^L)` per word in the worst case, and the letter-count check adds only `O(L + 26)`.

### What is the space complexity?

The recursion is at most `L ≤ 10` calls deep, and the marks live in the board itself, so the extra space is `O(L)`. The letter counts are 26 numbers.

### Interesting observations

- The `#` trick needs no visited array, but it changes the input. If the board were shared with other code, a separate `visited` array of `R × C` booleans would be safer. The logic is the same.
- The order of the 4 directions does not change any answer. It only changes which trail is found first, and how many calls it takes.
- A word and its reverse always have the same answer: a trail read backwards is a trail.
- Starting from the **rarer end** of the word can save a lot. On 35 `a`s and one `b` in a corner, `aaaaaaaaab` takes 5612 calls but `baaaaaaaaa` takes 50, because it starts at the only `b`.

### Common mistakes

- No undo: later starts and later words see holes in the board.
- `return true` inside the loop, before the undo line: the same holes, only when the word is found.
- 8 directions instead of 4: corner steps are allowed by mistake.
- No mark: a trail may use a cell twice.
- Testing the letter before the bounds: reading `grid[-1]` (in Python that is the last row, a silent bug) or outside the array in C++ and Java.
- Testing the base case `k == len(word) − 1` before the letter test: the last cell is accepted whatever letter it holds.
- Trying only the first cell that holds the first letter: the right trail may start at another one.

### Edge cases our tests check

A 1 × 1 board; a word with a missing letter; a word longer than the board; one row of 6 and one column of 6; a word that needs a cell twice (`aba` on `aa / bb`); two letters that touch only at a corner; the board `aaab`, where the first start must be undone; a snake through all 9 cells of a 3 × 3 board; one-letter words, also repeated; a long trail of `a`s that starts or ends at a single `b`; 36 cells of `a` with words that end in a missing letter; and 50 words that are all `YES`.

### Interview follow-ups

- "Print the trail, not only YES." Keep a list of cells: push in the choose step, pop in the unchoose step, and copy it at the base case.
- "Count all trails of the word." Do not stop at the first success; add up the results of the 4 calls, and the base case returns 1.
- "Find all of 10000 words on one board." One search per word is too slow. Put the words in a trie and walk the board once, following the trie: a branch dies as soon as no word starts with the letters so far.
- "Allow 8 directions." Change the direction list. Nothing else changes.
- "Make it faster for long words of a common letter." Check the letter counts, and start from the end of the word whose letter is rarer on the board.

**Reflection: the grid search is the same choose, explore, unchoose template as before, with the board itself as the state; `#` makes "already used" fail the letter test for free, and writing the letter back is the step that keeps every later search honest.**
