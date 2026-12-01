## Problem

**A grid of `-` cells and `+` walls has some slots: runs of 2 or more `-` cells across or down. We get exactly one word per slot. Put every word into a slot so that crossing slots agree on their shared letter, and print the filled grid. The tests promise exactly one way to do it. Write it as a recursive function `fillSlot(i)`.**

```text
Input                    Output
5 5                      ++M++
++-++                    KHEER
-----                    ++S+A
++-+-                    LASSI
-----                    ++++L
++++-
4
LASSI MESS KHEER RAIL
```

Two words have 5 letters and two have 4. The 5-letter words go across, the 4-letter words go down, and the crossings decide which across word goes on top.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, the first question for a puzzle like this is "what exactly is a slot?" Here it is a run of `-` cells that cannot be made longer, with **at least 2** cells. A single `-` cell between two walls in a row is not an across slot. It belongs to a down slot. Getting this definition right decides how many slots you find, and that must match the number of words.

Let's break the statement into its **key parts**:

- The grid has at most `8 × 8` cells. `-` is empty, `+` is a wall.
- A **slot** is a maximal run of `-` cells across or down, of length **2 or more**.
- There are exactly as many **words** as slots, at most 8, all different.
- Each word goes into **one** slot, read left to right or top to bottom.
- Where two slots **cross**, both words must have the **same letter** in the shared cell.
- There is **exactly one** way to fill the grid. We print it.

Before any logic, let's write the shape of the function we will fill in:

```cpp
bool fillSlot(int i) {
    // base case: every slot is filled: return true
    // for each unused word whose length equals the length of slot i:
    //     if a letter clashes with a letter already in the grid: skip the word
    //     write the word into the empty cells of the slot, remember those cells
    //     mark the word used; if fillSlot(i + 1) succeeds: return true
    //     mark the word unused, clear exactly the cells we wrote
    // no word worked: return false
}
```

We don't know every line yet. But we know its promise: "**slots `0` to `i - 1` hold their words; fill the rest, and return `true` if that is possible.**" The first call is `fillSlot(0)` on the empty grid.

### Questions about the input

- Can a word fit no slot at all? **No.** The tests promise one solution, so every word has a slot of its length.
- Can two words be the same? **No.** All words are different.
- Can a `-` cell belong to no slot? **No.** Every `-` cell is in at least one slot, across or down.
- Can two slots of the same direction touch? **No.** Two runs side by side in one row would be one longer run.
- Is there always at least one crossing? **No.** Some grids have slots that do not cross at all. Then only the lengths decide.
- How big is it? **At most** `8 × 8`, and at most `8` words.

### Questions about the output

- What do we print? The grid, with a letter in every `-` cell and every `+` unchanged.
- Can there be two correct grids? **No.** The tests promise exactly one way to fill it.
- Do we print the order of the words, or the slot of each word? **No.** Only the grid.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
3 5
+-+++          +P+++
-----    ->    MANGO
+-+++          +N+++
2
MANGO PAN
```

**Why this example?** It is the smallest real crossword: one across slot and one down slot crossing in the middle. The lengths alone already decide (5 and 3), and the shared cell must hold `A` in both words. It is the check we will do for every letter.

```text
5 5                      ++M++
++-++                    KHEER
-----                    ++S+A
++-+-                    LASSI
-----                    ++++L
++++-
4
LASSI MESS KHEER RAIL
```

**Why this example?** It is the first sample, and here the lengths do **not** decide. Both `LASSI` and `KHEER` fit both across slots. Only the crossings tell them apart: the down slot through the middle of the top row needs a word whose second letter is the middle letter of the top word. `KHEER` gives `E`, and `MESS` has `E` second. `LASSI` gives `S`, and no 4-letter word has `S` second.

```text
6 6
+++---         +++CBA
+++-+-         +++C+A
+++---   ->    +++CBC
++++-+         ++++C+
+++---         +++ACB
++++++         ++++++
6
BCC AAC CBC CCC ACB CBA
```

**Why this example?** Every word has 3 letters, so every word fits every slot by length. Only the letters can decide. The search will put words in, find a clash two or three slots later, and take words back out many times. This is where a careless undo breaks the grid, as we will see.

Some observations:

- The real choice is "**which word goes into which slot**". There are at most 8 slots and 8 words, so the choices form a tree of depth at most 8.
- A choice can be checked **at once**: as soon as a word is written, every crossing letter that is already there must match. There is no need to wait until the grid is full.
- Two crossing slots **share** a cell. When we take a word back out, the shared cell may still belong to the other word. So "undo" must be done carefully.

### Brute force

The most direct idea: try every order of the words, give the first word to the first slot, the second word to the second slot, and so on, and then check the whole grid.

```python
for order in permutations(words):
    cell = {}
    ok = True
    for cells, word in zip(slots, order):
        if len(cells) != len(word):
            ok = False
            break
        for pos, ch in zip(cells, word):
            if cell.setdefault(pos, ch) != ch:
                ok = False
                break
        if not ok:
            break
    if ok:
        print_grid(cell)
        break
```

It is correct: some order puts every word in its slot, and the check accepts only an order where every crossing agrees.

How slow is it? With 8 words there are `8! = 40320` orders. Each check looks at up to 8 words of up to 8 letters, so at most 64 letters. That is about 2.6 million letter checks in the worst case. **That is fast enough for these limits**, even in Python: our brute force passes every test it runs on. So in this problem no test can make the brute force get TLE, and we do not pretend otherwise. The tests that target the slow and wrong ideas are aimed at the wrong solutions instead.

So why learn the backtracking version? Two reasons.

First, the brute force wastes work in a way that grows fast. Say the first two slots of an order already clash. The brute force still builds that start again for every order of the other 6 words: `6! = 720` times. With 12 words there would be `12! = 479001600` orders, far too many. Backtracking checks the bad start **once** and drops all 720 continuations together.

Second, this is exactly the template of the chapter: choose, explore, unchoose, with a check at every step. The crossword adds one new detail, which is the heart of the problem: **what exactly to undo**.

### Optimal

We fill the slots one by one, in a fixed order. For slot `i`:

1. **Choose:** take an unused word with the right length. Check every letter: the cell must be `-`, or already hold the same letter. If any letter clashes, skip the word.
2. Write the word. Write only into the cells that are `-`, and **remember those cells** in a list `wrote`. Mark the word used.
3. **Explore:** call `fillSlot(i + 1)`. If it returns `true`, the grid is full: return `true` at once.
4. **Unchoose:** mark the word unused, and clear **only** the cells in `wrote`. Then try the next word.

If no word works, return `false`, and the caller will take its own word back out.

Here are the four parts of the function:

- **Promise.** `fillSlot(i)` fills slots `i` and later, given that slots before `i` are filled, and returns `true` if it can.
- **Base case.** `i` equals the number of slots: everything is filled, return `true`.
- **Trust.** For each word that fits, write it, trust `fillSlot(i + 1)` to say whether the rest can be filled, and stop at the first `true`.
- **Undo.** If the rest cannot be filled, take the word out exactly as it came in.

Why only the cells in `wrote`? Look at the first sample. Say `KHEER` is already in the top across slot, and we now put `MESS` into the down slot through its middle. The cells of that down slot are `(0, 2)`, `(1, 2)`, `(2, 2)` and `(3, 2)`. The cell `(1, 2)` already holds `E` from `KHEER`. `MESS` writes `M`, `S`, `S` into the other three cells, and its `wrote` list has 3 cells, not 4. If `MESS` is later taken back out, we clear those 3 cells. The `E` stays, because it belongs to `KHEER`, which is still in its slot.

Finding the slots is a small loop. For each direction, a `-` cell starts a run when the cell before it, in that direction, is outside the grid or not `-`. From there we walk while the cells are `-` and count. A run of length 2 or more is a slot:

```python
for dr, dc in ((0, 1), (1, 0)):
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != '-':
                continue
            pr, pc = r - dr, c - dc
            if 0 <= pr < rows and 0 <= pc < cols and grid[pr][pc] == '-':
                continue
            length = 0
            while r + dr * length < rows and c + dc * length < cols and grid[r + dr * length][c + dc * length] == '-':
                length += 1
            if length >= 2:
                found.append((r, c, dr, dc, length))
```

And the search itself:

```python
def fill_slot(i):
    if i == len(slots):
        return True
    r, c, dr, dc, length = slots[i]
    for w in range(len(words)):
        word = words[w]
        if used[w] or len(word) != length:
            continue
        if not fits(word, r, c, dr, dc):
            continue
        wrote = []
        for j in range(length):
            rr, cc = r + dr * j, c + dc * j
            if grid[rr][cc] == '-':
                grid[rr][cc] = word[j]
                wrote.append((rr, cc))
        used[w] = True
        if fill_slot(i + 1):
            return True
        used[w] = False
        for rr, cc in wrote:
            grid[rr][cc] = '-'
    return False
```

Here `fits` walks the slot and returns `false` at the first cell that is neither `-` nor the word's letter.

**Which slot first?** The order of the slots does not change the answer, because there is only one. But it changes the amount of work a lot. The lesson's rule is "**fewest choices first**". A slot whose crossing letters are already written has few words that fit, so a wrong choice before it is caught at once. A slot that crosses nothing yet accepts every word of its length.

We use a simple fixed order, computed once before the search:

1. Start with the **longest** slot. Long words are few, and a long slot crosses many others.
2. Then, again and again, take the slot that **crosses the most slots already taken**. Ties go to the longer slot, then to the one found first.

Each crossing with a slot taken earlier means one letter will already be fixed when we reach this slot. So the next slot is always the most constrained one we can know of in advance.

Let's run it by hand on the first sample. The four slots, as the loop finds them:

```text
A1: across from (1, 0), 5 cells
A2: across from (3, 0), 5 cells
D1: down from (0, 2), 4 cells
D2: down from (1, 4), 4 cells
```

The order: `A1` first (the longest, found first). Then `D1` and `D2` each cross `A1`, while `A2` crosses nothing taken yet. `D1` was found first, so it is slot 1. Now `A2` crosses `D1`, and `D2` crosses `A1`: one crossing each, and `A2` is longer, so it is slot 2. `D2` is slot 3. So the order is `A1`, `D1`, `A2`, `D2`.

Here is the search tree. Each line is one choice of a word for a slot:

```text
fillSlot(0)  slot A1
├── LASSI
│   └── fillSlot(1)  slot D1: cell (1, 2) holds S
│       ├── MESS   clash: second letter E, grid has S
│       └── RAIL   clash: second letter A, grid has S
│       return false: take LASSI out
└── KHEER
    └── fillSlot(1)  slot D1: cell (1, 2) holds E
        └── MESS   fits, writes 3 cells
            └── fillSlot(2)  slot A2: cell (3, 2) holds S
                └── LASSI   fits, writes 4 cells
                    └── fillSlot(3)  slot D2: (1, 4) holds R, (3, 4) holds I
                        └── RAIL   fits, writes 2 cells
                            └── fillSlot(4): all filled, true
```

Now the frames, step by step:

1. `fillSlot(0)`, slot `A1`. The words in order are `LASSI`, `MESS`, `KHEER`, `RAIL`. `LASSI` has 5 letters and the slot is empty: it fits. Write all 5 cells. Now `(1, 2)` holds `S`.
2. `fillSlot(1)`, slot `D1`, 4 cells. `MESS`: its second letter `E` meets the `S` at `(1, 2)`. Clash, skip. `KHEER` has 5 letters, skip. `RAIL`: second letter `A` against `S`. Clash, skip. `LASSI` is used. Return `false`.
3. Back in frame 1: mark `LASSI` unused and clear the 5 cells it wrote. Try `MESS`: 4 letters, skip. Try `KHEER`: fits. Write it. Now `(1, 2)` holds `E`.
4. `fillSlot(1)` again. `MESS`: `M` into `(0, 2)`, `E` matches `(1, 2)`, `S` into `(2, 2)`, `S` into `(3, 2)`. It fits, and it writes 3 cells.
5. `fillSlot(2)`, slot `A2`. `LASSI` is unused again. Its middle letter is `S`, and `(3, 2)` holds `S`. It fits and writes the other 4 cells.
6. `fillSlot(3)`, slot `D2`. Its cells hold `R`, `-`, `I`, `-`. `RAIL` matches `R` and `I`, and writes `A` and `L`.
7. `fillSlot(4)`: `i` equals the number of slots. Return `true`, and every frame above returns `true` at once.

That is 6 calls in all, and one wrong choice, found one level down.

Notice step 3. If `LASSI` had not been marked unused, it could not be used again in step 5, and the search would fail. **Unmarking the word is as important as clearing its cells.**

The second sample is calmer. The order starts with the 6-cell across slot, then the two 6-cell down slots that cross it. The search tries `SAMOSA` across first. The first down slot then takes `LADDOO`, whose second letter is `A`. But the second down slot also needs a word with `A` second, and the only word left, `HOSTEL`, has `O`. Putting `HOSTEL` in the first down slot clashes the same way. So `SAMOSA` comes out, `LADDOO` goes across, and then `SAMOSA`, `HOSTEL`, `DESK` and `DAL` all fit on the first try. That is 8 calls, and two wrong choices, each found at once.

Why is it safe to share one grid between all calls? Because of one invariant: **when `fillSlot(i)` returns `false`, the grid and the `used` marks are exactly as they were when it started.** It holds when no word fits, since nothing was changed. It holds when words were tried, if it holds for the deeper calls: each word writes some cells, the deeper call leaves the grid as it found it, and then we clear exactly the same cells and unmark exactly the same word. So, by the leap of faith, it holds for every call. When the call returns `true`, we do not undo anything, on purpose: the filled grid is the answer.

Now let's count the work, and see what the slot order buys. We counted the calls of `fillSlot` on some of our tests for three orders: ours, plain reading order (across slots first, then down slots, each from the top), and "longest first" alone:

```text
puzzle                          our order   reading order   longest only
first sample                    6           7               7
second sample                   8           8               8
8 x 8 grid, 8 words             9           49              27
all words 3 letters, 8 x 8      87          1418            1418
all words 4 letters, 8 x 8      47          2277            2277
all words 5 letters, 8 x 8      115         3988            3988
made-up words of A and B        12          18              14
```

When all the words have the same length, "longest first" does not help at all: every slot is equally long, so it falls back to reading order. Then all the across slots come first. They do not cross each other, so for the first four or five slots there is nothing to check, and the search tries almost every arrangement of those words before the down slots find the clashes. Our order goes across, then down through it, then across again, so a clash shows up one level after the bad choice.

Every one of these counts is tiny next to a time limit. But the lesson is the one the sudoku example taught: **the same search with a better order can do 30 times less work**, and on bigger puzzles that is the difference between fast and hopeless.

> **Note:** The list `wrote` is the whole trick of the undo. A slot's cells are not all "its own": the crossing cells were written by other words. Remember what **this** word wrote, and clear only that. Clearing the whole slot looks simpler and is wrong.

Now some wrong turns worth seeing.

**Wrong turn 1: checking only the length.** Someone writes a word into a slot whenever the length fits, overwriting whatever is there. On the first sample the search never fails, so it never goes back: `LASSI` goes in on top, `MESS` overwrites the `S` at `(1, 2)` with `E`, `KHEER` goes below, and `RAIL` overwrites two more letters. It prints this grid:

```text
++M++
LAESR
++S+A
KHEEI
++++L
```

The top row reads `LAESR`, which is not even a word from the list. **Lesson: the check is the pruning. Without it, the search accepts the first arrangement of lengths and never backtracks.**

**Wrong turn 2: clearing the whole slot on undo.**

```cpp
used[w] = false;
for (int j = 0; j < s.len; j++) grid[s.r + s.dr * j][s.c + s.dc * j] = '-';
```

This clears the crossing cells too. Those letters belong to words that are still in their slots, but now the grid has `-` there. The next word tried in a crossing slot sees an empty cell and happily writes a different letter. On the third example above, with all words of 3 letters, this version prints a grid whose top row is `AAC` instead of `CBA`, with crossings that do not agree. It only shows up after a real backtrack over a crossing, so the tests include grids where every word has the same length and the search backtracks many times. **Lesson: undo exactly what you did, no more and no less.**

**Wrong turn 3: single cells as slots.** Someone finds the runs correctly but keeps runs of length 1 too. In the first sample the cell `(0, 2)` is a run of one cell across, so it becomes an "across slot". Now there are many more slots than words. No word has 1 letter, so those slots can never be filled, the search fails everywhere, and the program prints the empty grid. **Lesson: read the definition. A slot has at least 2 cells.**

**Wrong turn 4: taking the first word that fits and never going back.** A greedy version puts the first fitting word in each slot and moves on. On the first sample it puts `LASSI` on top, then finds no word for the down slot, and has nowhere to go. **Lesson: a fitting word now does not mean a fitting grid later. That is why we need the backtrack.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the slot finder start a run only where the cell before it is outside the grid or not `-`? Yes.
- Does it keep only runs of length 2 or more? Yes.
- Does the check compare every letter against cells that are not `-`? Yes.
- Do we write only into `-` cells, and remember exactly those? Yes.
- After a failed deeper call, do we unmark the word **and** clear the remembered cells? Yes, both.
- When the deeper call returns `true`, do we return `true` at once, without undoing? Yes.
- Is the base case `i` equal to the number of slots? Yes.

A few language notes. In C++, a `Slot` struct holds `r`, `c`, `dr`, `dc` and `len`, and `wrote` is a small vector of pairs. In Java, a slot is an `int[5]` and `wrote` is an `int` array of cell numbers `r * cols + c`, with a counter. In C, the slots live in a fixed array of `int[5]`, and the order is built by moving the chosen slot to the front of the remaining ones. Python and JavaScript use tuples or arrays and a list for `wrote`. In every language the recursion is at most 9 calls deep, so the stack is never a problem.

[[code-tabs]]

Notice how short the search is. The real work was in deciding what to undo and which slot to fill next.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each word that is written, each word that clashes, and the one word that is taken back out.

[[visual:crossword-dry-run]]

### What is the time complexity?

The time complexity is `O(calls · k · L)`, where `k` is the number of words and `L` the length of a slot: each call tries up to `k` words and checks up to `L` letters for each. In the worst case the number of calls can be large, up to the number of ways to place the words, which is at most `k!`. With the checks and the order, our tests need at most 115 calls. Finding and ordering the slots costs `O(rows · cols)` and `O(k^3 · L^2)` once, which is tiny for `k ≤ 8`.

### What is the space complexity?

`O(rows · cols + k)`: the grid, the `used` marks and the slots. The stack holds at most 9 frames, each with a `wrote` list of at most 8 cells.

### Interesting observations

- The answer does not depend on the slot order, but the work does: up to 30 times fewer calls on our same-length tests.
- When the words all have different lengths, there is no search at all: each slot has exactly one word of its length.
- A puzzle with two slots of the same length that cross nothing at all can never have a unique answer, because the two words can swap. So in our tests, two slots of the same length never both stand alone.
- A grid with no walls at all, like `2 × 3`, still works: every row and every column is a slot.
- The base case does not print anything. The caller prints the grid after `fillSlot(0)` returns, because the filled grid stays in place.

### Common mistakes

- Writing a word without checking the letters already in its cells.
- Clearing every cell of the slot on undo, instead of only the cells this word wrote.
- Forgetting to mark the word unused after a failure, so it can never be tried again.
- Treating a single `-` cell as a slot.
- Undoing even after a `true` from the deeper call, which empties the finished grid.
- Starting a run in the middle of another run, which finds the same slot twice.

### Edge cases our tests check

A grid with one slot, across and down; words of the largest length 8; two words that cross at their first letters, their last letters, or their middles; two slots that do not cross; three words hanging from one across word; an `8 × 8` grid with 8 words; a `2 × 3` grid with no walls; grids where every word has the same length, which force many backtracks over crossings; and made-up words over only 2 or 3 letters, where many words almost fit.

### Interview follow-ups

- "Some puzzles have **no** way to fill the grid. Print `NO`." When `fillSlot(0)` returns `false`, print `NO` instead of the grid.
- "**Count** the ways to fill the grid." Do not stop at the first `true`: add 1 at the base case, and always undo. This is exactly what our generator and validator do to make sure the answer is unique.
- "Choose the next slot **during** the search, by the fewest words that fit right now." That is the dynamic form of our order. It costs a scan per call, and often saves more than it costs on large puzzles.
- "The word list is a whole dictionary, not exactly one word per slot." Then each slot may use any word, and a word may be reused. The template is the same; what changes is the `used` rule and the size of the candidate lists, so an index by length and by letter becomes important.

**Reflection links a new idea to an old one: the crossword is the choose–explore–unchoose template with a check at every step, and the one new idea is that crossing slots share cells, so the undo must clear only the cells this word wrote, and a good slot order puts each crossing check right after the choice it tests.**
