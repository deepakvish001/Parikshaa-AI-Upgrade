## Problem

**Scores are written on a board (`1 x`) and wiped off again (`2 x`, one copy of `x`, always present). For every question `3`, print the sum of the `k` highest scores on the board, or of all of them if there are fewer than `k`. Up to `8 · 10^4` commands, scores up to `10^6`.**

```text
Input      Output
9 2        16
1 5        12
1 9        14
1 7
3
2 9
3
1 7
2 5
3
```

With `k = 2`: after `5`, `9`, `7` the two best are `9 + 7 = 16`. The `9` is wiped off, so the `5` moves into the best two: `7 + 5 = 12`. A second `7` comes and pushes the `5` out: `7 + 7 = 14`. Wiping the `5` off changes nothing, because it was not among the best two: still `14`.

## Understand The Problem

Let's not jump to code. This is a ladder problem, so the first job is to find out what kind of problem it is. The board changes all the time: scores come **and go**. After every change we need a summary of the **top part** of the board. A summary of the top `k` that must survive both insertions and deletions is the classic job of **two heaps**: one for the top part, one for the rest, with a border between them.

> **Note:** In an interview, for any "keep the best `k` while items come and go" question, ask first: "do removals name a value or a position?", "can values repeat?" and "what if there are fewer than `k` items?". Here: a value, yes, and then everything counts. Each answer changes the code.

Let's break the statement into its **key parts**:

- The board is a **multiset**: equal scores are separate entries.
- `1 x` **adds** one entry `x`.
- `2 x` **removes** one entry equal to `x`. It is always there, so we never have to handle a missing score.
- `3` asks for the **sum of the `k` largest entries**, or the sum of all entries if there are fewer than `k`.
- `k` is fixed for the whole input.
- The sum can reach `8 · 10^4 · 10^6 = 8 · 10^10`: **64 bits**.

Before any logic, let's write the shape of the class we will fill in:

```python
class TopBoard:
    def __init__(self, k):
        ...

    def add(self, x):
        # one more entry x on the board
        ...

    def remove(self, x):
        # one entry equal to x leaves the board (it is always there)
        ...

    def best_sum(self):
        # sum of the k largest entries (all of them if fewer than k)
        ...
```

We do not know what goes inside yet. But we know the operations, the output and the size.

### Questions about the input

- How many commands? **1 to `8 · 10^4`.**
- How big is `k`? **1 to `q`.** It can be 1, or larger than the board ever gets.
- How big is a score? **1 to `10^6`.**
- Can scores repeat? **Yes.** Two `7`s are two entries.
- Is a removed score always on the board? **Yes.**

### Questions about the method

- May we sort the board for every question? **It is correct, but slow.** With `4 · 10^4` scores on the board and `4 · 10^4` questions, that is about `4 · 10^4 · 4 · 10^4 · 16` steps.
- Can one max-heap answer "the sum of the top `k`"? **No.** A heap gives the single largest entry cheaply, not the sum of the `k` largest. We would have to pop `k` entries for each question.
- What if we keep the **sum of the top `k` up to date** as entries come and go? Then a question costs nothing. We only need to know, at every change, which entry crosses the border between "top `k`" and "the rest". The smallest of the top and the largest of the rest are exactly what two heaps give.

### Questions about the output

- When do we print? **Only on `3`.**
- What if the board is empty? **`0`.**
- How big? Up to about `8 · 10^10`. **64 bits.**

### Which tool and why

The clue was "items come and go, and we need the sum of the best `k` after each change". Split the board into two groups: **`top`**, the `k` largest entries, and **`rest`**, everything else. Keep `top` as a **min-heap**, because the entry that leaves `top` is its smallest; keep `rest` as a **max-heap**, because the entry that joins `top` is the largest of `rest`. Keep a running `top_sum`. Removals are by value and may hit an entry deep inside a heap, which a heap cannot remove directly; so we use **lazy deletion**: we only write down "one `x` is gone" and throw the entry away later, when it reaches the top of its heap. The tool is **two heaps with lazy deletion**.

## Coming Up With The Solution

Let's look at a few small examples first. Each one is chosen to break a wrong idea.

```text
k = 2: add 5, 9, 7; remove 9; ask      ->  12
```

**Why this example?** Removing `9` takes an entry out of the top group. The top group now has only one entry, `7`, but the board still has `5`. The sum of the best two is `7 + 5 = 12`. A solution that removes `9` and forgets to **move the best of the rest up** prints `7`.

```text
k = 2: add 5, 9, 7, 7; remove 5; ask   ->  16
```

**Why this example?** The `5` is not in the top group (the top two are `9` and a `7`). Removing it must **not** change the sum. A solution that always subtracts the removed score from `top_sum` prints `11`.

```text
k = 3: ask; add 4, 4; ask; remove 4; ask   ->  0 8 4
```

**Why this example?** It is the second sample. The board never reaches `k` entries, so every question prints the sum of everything, and an empty board prints `0`. The two `4`s are two entries: the sum is `8`, not `4`. Removing one `4` removes only one copy.

```text
k = 3000: 40000 scores near 10^6; ask   ->  about 3 · 10^9
```

**Why this example?** The sum is past `2^31 − 1`. An `int` sum wraps around to a negative number.

Let's write down what we notice:

- The answer is always `top_sum`, the sum of the `top` group, if we keep the two groups right.
- The groups are right when: `top` has `min(k, board size)` entries, and **every entry of `top` is `≥` every entry of `rest`**.
- So after any change we must restore two things: the **size** of `top`, and the **border** (`min(top) ≥ max(rest)`).
- Only one entry ever needs to cross the border per change. That is why each change costs `O(log n)`.

### Brute force

The first correct idea follows the statement: keep the board as a list, and for every question sort it.

```python
def best_sum(self):
    return sum(sorted(self.board, reverse=True)[:self.k])
```

It is clearly correct. But it costs `O(n log n)` per question. With half the commands filling the board and the other half asking, that is `4 · 10^4` sorts of `4 · 10^4` entries, about `6 · 10^9` steps. That is our **wrong turn**: the board changes by **one** entry between questions, but the brute force rebuilds the whole order every time. The lesson: when a summary changes by a little after each update, update the summary, not the whole data.

### A second wrong turn: one heap, popped `k` times

A common middle step is one max-heap of the whole board. For a question, pop the `k` largest entries, add them up, and push them back. That is `O(k log n)` per question instead of `O(n log n)`, which feels like progress. But `k` can be as large as the board: with `k = 4 · 10^4` it is just as slow as sorting. It also makes removal hard, because the removed value may be anywhere in the heap. The lesson: a single heap knows only its top, and we need to know the whole **top group**. Two heaps and a running sum give that for free.

### A third wrong turn: a sorted list with insert in the middle

Another idea is to keep the board in a sorted array and insert each new score at its place with binary search. Finding the place is `O(log n)`, but shifting the array to make room is `O(n)`. With `8 · 10^4` commands and a board of `4 · 10^4`, that is up to `3 · 10^9` element moves. In C++ the moves are fast `memmove` calls and it may pass on a quick machine, but in Java, Python and JavaScript it is too slow. The lesson: binary search finds a place quickly, but an array cannot open a gap quickly.

### Optimal

Keep:

- `top`: a min-heap of the entries in the top group;
- `rest`: a max-heap of the other entries (in Python, a min-heap of negated values);
- `top_n`, `rest_n`: how many **live** entries each group has;
- `top_sum`: the sum of the live entries of `top`;
- `gone_top[x]`, `gone_rest[x]`: how many copies of `x` in each heap are already removed but still physically inside.

A helper `clean()` pops dead entries from the top of each heap, so that `top[0]` and `rest[0]` are always live when we look at them.

```text
add(x):
    clean()
    if top_n < k:            push x into top; top_n += 1; top_sum += x
    elif x > min(top):       low = pop min(top); push low into rest; rest_n += 1
                             push x into top; top_sum += x - low
    else:                    push x into rest; rest_n += 1

remove(x):
    clean()
    if top_n > 0 and x >= min(top):            # x is in the top group
        gone_top[x] += 1; top_n -= 1; top_sum -= x
        clean()
        if rest_n > 0:                         # refill the top group
            up = pop max(rest); rest_n -= 1
            push up into top; top_n += 1; top_sum += up
    else:                                      # x is in the rest
        gone_rest[x] += 1; rest_n -= 1

best_sum(): return top_sum
```

Why does `remove` know which group holds `x`? Because of the border: every entry of `top` is `≥` every entry of `rest`. If `x > min(top)`, then `x` cannot be in `rest`. If `x < min(top)`, it cannot be in `top`. If `x == min(top)`, then `x` is certainly in `top` (the minimum itself is a copy of `x`); there may also be copies in `rest`, but they are equal, so which copy we remove does not change any sum.

Why do we need `rest_n > 0` and not "`rest` is not empty"? Because `rest` may still hold dead entries. The counters `top_n` and `rest_n` count only live entries, while the heaps may be physically bigger. `clean()` before reading the top of a heap makes sure we never use a dead entry.

Let's run the first sample by hand, from index 0. `k = 2`. A dead entry is shown with a star.

| command | top (min-heap) | rest (max-heap) | top_sum | printed |
|---|---|---|---|---|
| `1 5` | 5 | | 5 | |
| `1 9` | 5 9 | | 14 | |
| `1 7` | 7 9 | 5 | 16 | |
| `3` | 7 9 | 5 | 16 | 16 |
| `2 9` | 5 7 9* | | 12 | |
| `3` | 5 7 9* | | 12 | 12 |
| `1 7` | 7 7 9* | 5 | 14 | |
| `2 5` | 7 7 9* | 5* | 14 | |
| `3` | 7 7 9* | 5* | 14 | 14 |

Look at `2 9`: `9 ≥ min(top) = 7`, so the `9` is in the top group. It is marked dead, `top_sum` drops to `7`, and the best of `rest`, the `5`, moves up: `12`. The dead `9` stays inside the heap; it is the largest entry of a min-heap, so it will reach the top only when everything else is gone, and `clean()` will throw it away then. Look at `2 5`: `5 < min(top) = 7`, so it is in `rest`; it is marked dead and `top_sum` does not change. The output is `16 12 14`.

### Why lazy deletion is safe

A heap can only remove its top. To remove an entry from the middle, we would need its position, and positions change on every push and pop. Lazy deletion avoids the question: the entry stays, and a counter says "this many copies of `x` are dead". A dead entry matters only when we **look at the top** of its heap, and `clean()` runs right before every look. So the live part of each heap always behaves like a correct heap of the live entries.

Every entry is pushed a constant number of times (once when added, plus once each time it crosses the border, and each crossing happens with a push of another entry), and it is popped at most once per push. So the total work over all commands is `O(q log q)`, even though one single `clean()` may pop many dead entries at once. This is an **amortized** bound: rare expensive cleans are paid for by the cheap pushes that created the dead entries.

### Why one move per change is enough

After `add`, at most one entry crosses the border: either `x` goes into `top` and the old minimum of `top` goes down, or `x` goes into `rest`. After `remove`, at most one entry moves up from `rest`. Let's check that the border holds after each case:

- `add`, `top` not full: then `rest` is empty (it only gets entries when `top` is full), so the border holds.
- `add`, `x > min(top)`: the old minimum goes to `rest`; it was `≤` every other `top` entry and `≥` every `rest` entry, so it becomes the new maximum of `rest`, and the new `min(top)` is `≥` it.
- `add`, `x ≤ min(top)`: `x` goes to `rest`, and `x ≤ min(top)` keeps the border.
- `remove` from `top`: the largest of `rest` moves up. It is `≤` every `top` entry, so it becomes the new minimum of `top`, and it is `≥` everything left in `rest`.

So the two groups stay exactly "the `k` largest" and "the rest" after every command.

### How the board splits, with ties

Ties are where most bugs hide, so let's look at one more small case with `k = 2`: add `7`, `7`, `7`, then remove `7`, then ask.

- After the three adds: `top` holds `7 7`, `rest` holds `7`. The third `7` is not bigger than `min(top) = 7`, so it went to `rest`.
- `remove 7`: `7 ≥ min(top) = 7`, so we treat it as a `top` entry: one `7` in `top` is marked dead, `top_sum` becomes `7`, and the `7` from `rest` moves up. `top_sum` is `14` again.
- The question prints `14`, which is right: the board still has two `7`s.

If we had removed from `rest` instead, the answer would also be `14`. With equal values, the choice of copy never changes a sum. That is why the test `x >= min(top)` is safe even when copies of `x` sit on both sides.

### Reading the clue in a contest

How would you spot this tool without the story? Three signals in the statement point to it. First, **updates and questions are mixed**: the answer is needed many times, between changes, so any method that rebuilds from scratch is multiplied by the number of questions. Second, the question is about an **order statistic**, "the `k` largest", which is a border in the sorted order. Third, **removals by value** exist, which rules out a plain heap and points to lazy deletion or a balanced tree. When you see all three, write down "two heaps, a border, a running sum" before you write any code, and check the costs: `O(log q)` per command fits easily.

## Writing The Solution

The plan in code:

1. Read `q` and `k`. Make a `TopBoard(k)`.
2. For each command call `add(x)`, `remove(x)` or `best_sum()`, and collect the printed values.
3. Print them, one per line.

A few details matter in every language:

- **The max-heap.** C++ `priority_queue<int>` is a max-heap already; Java needs `Collections.reverseOrder()`; Python's `heapq` is a min-heap, so `rest` stores `-x`.
- **The dead counters.** Scores are at most `10^6`, so C++, Java, C and JavaScript use arrays of size `10^6 + 1`. Python uses dictionaries.
- **`top_sum` is 64-bit.** `long long` in C and C++, `long` in Java. Python and JavaScript are fine (the sum stays below `2^53`).
- **`clean()` before every look** at a heap top, and once more after marking a removal in `top`, before refilling from `rest`.
- In C++ and Java, `remove` is a fine method name inside a class; in C the functions are `board_add`, `board_remove`, `board_best_sum`, working on global heaps.

### The same idea, said in one line per method

- `add`: put the new entry on the correct side; if `top` got too big, push its smallest down.
- `remove`: mark the entry dead on its side; if `top` got too small, pull the largest of `rest` up.
- `best_sum`: return the running sum.

When you can say a design in three lines like this, the code is usually short and the bugs are few. If you cannot, the design is probably not finished yet, and it is cheaper to fix it on paper than in the debugger.

[[code-tabs]]

## Testing / Reflection

[[visual:quiz-dry-run]]

Let's check the answers we expect for a few small cases before trusting the code. These are **sanity checks**: quick cases where we know the answer without any method.

- `k = 1`: every question prints the current maximum of the board.
- `k` larger than the board ever gets: every question prints the sum of the whole board.
- Only equal scores: the answer is `min(k, count) · x`.
- Add a score and remove it again at once: the board is as before, and so is every answer.

### A second hand run: the second sample

`k = 3`, commands `3`, `1 4`, `1 4`, `3`, `2 4`, `3`.

| command | top | rest | top_sum | printed |
|---|---|---|---|---|
| `3` | | | 0 | 0 |
| `1 4` | 4 | | 4 | |
| `1 4` | 4 4 | | 8 | |
| `3` | 4 4 | | 8 | 8 |
| `2 4` | 4 4* | | 4 | |
| `3` | 4 4* | | 4 | 4 |

The board never fills `top` (it has room for 3), so `rest` stays empty and every question prints the sum of the whole board. The two `4`s are separate entries, and removing one marks only one dead. The output is `0 8 4`.

### Testing the code yourself

1. Run the two samples.
2. Write the brute force (a list, sorted at every question) and compare it with your heap code on a few hundred random command lists of up to 40 commands, with `k` from 1 to 4 and scores up to 20, so that ties are common.
3. Include a mode where removals always hit the top `k`, so the refill is used often.
4. Make one large test: `4 · 10^4` adds and then `4 · 10^4` questions with a large `k`. It checks the speed and the 64-bit sum together.

### How fast is fast enough?

| Method | Work for `q = 8 · 10^4` | Time |
|---|---|---|
| sort at every question | about `6 · 10^9` | many seconds |
| two heaps with lazy deletion | about `8 · 10^4 · 2 · 17` heap steps | a few ms |

### What the dead entries cost

Dead entries stay in memory until they reach the top of their heap. In the worst case, a big score is added and removed again and again: each time a new dead copy stays deep inside `top`. Over `q` commands there can be up to `q` dead entries, so the heaps can be about twice the size of the board. That is still `O(q)` memory, a few hundred kilobytes here. If memory were tight, we could rebuild a heap from its live entries whenever the dead ones become more than half of it; the rebuild costs `O(size)` and happens rarely, so the amortized cost stays `O(log q)` per command.

### Time and space

The time complexity is **`O(log q)` amortized per command**: a constant number of pushes and pops, plus the cleaning of dead entries, which is paid once per entry. In total `O(q log q)`. The extra space is **`O(q)`** for the two heaps (dead entries stay until they surface) and `O(V)` for the dead counters, with `V = 10^6`.

The brute force is `O(n log n)` per question.

### Observations

- **Split at a border.** "The best `k`" is a group with a border. Two heaps keep the two sides of the border and show the entries next to it.
- **Keep the summary running.** The sum changes by one or two entries per command, so update it instead of recomputing it.
- **Lazy deletion turns "remove by value" into "remove the top".** The cost is memory for dead entries, and a cleaning step before every look.
- **Counters must count live entries.** The physical heap size includes dead entries and must never be used as the group size.
- **Ties are harmless when only sums are asked.** Any copy of an equal value gives the same total, so the border test can pick either side.

### Common mistakes

- **Not refilling `top`** after removing from it. The best of the rest must move up.
- **Subtracting every removed score from `top_sum`**, even when it was in `rest`.
- **Using the heap's physical size** instead of the live counters. A heap full of dead entries looks big but is empty.
- **Reading a heap top without `clean()`.** A dead entry at the top breaks the border test.
- **`int` sums.** The sum passes `2^31` with a large `k`.
- **Sorting the board for every question.** Correct, but about `6 · 10^9` steps on the large tests.

### Edge cases tested

- `k = 1`, and `k` larger than the board.
- Questions on an empty board.
- Many equal scores, where a removed copy may sit in `top` or in `rest`.
- Removals that always hit the top `k`, so the refill runs on almost every command.
- `4 · 10^4` adds followed by `4 · 10^4` questions, with a sum past `2^31`.

### Interview follow-ups

- **"Answer the `k`-th largest score instead of the sum."** It is `min(top)` after `clean()`, if `top_n == k`.
- **"`k` changes between questions."** Then the border moves; move entries between the heaps one by one until `top_n` matches the new `k`. Each move is `O(log q)`.
- **"Removals name a position on the board, not a value."** Store each entry's value by its id, and the same lazy deletion works with dead counters per id.
- **"A median instead of a top-`k` sum."** The same two heaps, with the border kept at half the board: this is the running median, and the sliding median is the same with lazy deletion.
- **"Many boards, one per class, and questions about any board."** Keep one `TopBoard` per class in a map from class to board; each command touches one board, so the cost per command does not change.
- **"Can you do it with one balanced tree?"** Yes: a `multiset` in C++ with an iterator at the border, moved by one step per change. Two heaps are the version that works in every language.

**Reflection: when items come and go and you need a summary of the best `k`, keep two heaps split at the border, move at most one item across per change, and remove by value lazily.**
