## Problem

**A rack (a dynamic array) starts with 1 slot. A thali that finds it full doubles it; a thali that leaves it at most a quarter full halves it. Every resize moves all the thalis on the rack. Commands bring or take `k` thalis at once, with `k` up to `10^9`. Count all moves and give the final rack size.**

```text
Input              Output
3                  12 4
+ 5
- 4
+ 3
```

`+ 5` moves 1, 2 and 4 thalis while the rack grows to 8. `- 4` moves 2 and then 1 while it shrinks to 4 and then 2. `+ 3` moves 2 while it grows to 4. In all 12 moves; the final rack has 4 slots.

## Understand The Problem

Let's not jump to code. This problem is the lesson's dynamic array with **both** rules, growing and shrinking, and with commands that come in bulk. The rules are about single thalis; the input is about millions of them. The whole job is to apply single-thali rules without touching single thalis.

> **Note:** In an interview, a question about a growing and shrinking array always hides one more question: "why shrink at a quarter and not at a half?". Be ready to show, with a tiny example, how the half rule makes a push and a pop at the edge cost the whole array every time.

Let's break the statement into its **key parts**:

- The rack starts with **cap = 1** and **size = 0**.
- **Add one thali:** if `size == cap`, move all `size` thalis and double `cap`. Then `size` grows by 1.
- **Remove one thali:** `size` drops by 1. Then if `cap > 1` and `4 · size ≤ cap`, move all `size` thalis and halve `cap`.
- `+ k` and `- k` apply these rules **`k` times, one thali after another**.
- We print the **total moves** and the **final cap**.

Before any logic, let's write the shape of the functions we will fill in:

```python
def add_thalis(k):
    # apply the add rule k times, but without a loop of k rounds
    ...

def remove_thalis(k):
    # apply the remove rule k times, but without a loop of k rounds
    ...
```

### Questions about the input

- Can a `- k` take more thalis than there are? **No.** The input guarantees it.
- Can the rack become empty? **Yes**, and then it can grow again.
- How big are the numbers? **`k ≤ 10^9`**, up to `5 · 10^4` commands. The rack can hold about `5 · 10^13` thalis, so `cap` goes up to about `2^46`.

### Questions about the rules

- Is the shrink test done before or after the thali leaves? **After.** First `size` drops, then we compare `4 · size` with `cap`.
- Can the rack of 1 slot shrink? **No**: the test needs `cap > 1`.
- In one `+ k`, can the rack double more than once? **Yes**, many times: `+ 5` from an empty rack doubles three times.
- In one `- k`, can it halve more than once? **Yes**, `- 4` in the first sample halves twice.

### Questions about the output

- How big can the moves be? Each doubling moves at most the current size, and sizes reach `5 · 10^13`, so the total is around `10^14`: **64-bit**.
- Is `cap` always a power of two? **Yes**: it starts at 1 and is only doubled or halved.

### Questions about the method

- May we store the thalis? **No need.** Only `size`, `cap` and the count of moves matter; which thali is where never changes the answer.
- Is there one closed formula for a whole command? For `+ k` almost (a sum of powers of two), but the remove side and the mixing of commands make a short loop simpler and safer.
- How many resizes can one command cause? At most one per power of two between the old and the new size: about 47.

Let's restate the task in our own words: **simulate a doubling and quarter-shrinking array under bulk pushes and pops, but only spend time on the moments when it resizes.**

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first and follow the thalis one by one.

```text
+ 5 from an empty rack:
thali 1: size 0 < cap 1, put            size 1 cap 1
thali 2: full, move 1, cap 2, put       size 2 cap 2   moves 1
thali 3: full, move 2, cap 4, put       size 3 cap 4   moves 3
thali 4: put                            size 4 cap 4
thali 5: full, move 4, cap 8, put       size 5 cap 8   moves 7
```

**Why this example?** It shows that inside one command the rack can double several times, and that only 3 of the 5 thalis cause any move. Thalis 1 and 4 just fill a free slot.

```text
- 4 with size 5, cap 8:
leave -> size 4: 16 <= 8? no
leave -> size 3: 12 <= 8? no
leave -> size 2:  8 <= 8? yes: move 2, cap 4
leave -> size 1:  4 <= 4? yes: move 1, cap 2
```

**Why this example?** The halving can also happen twice in one command, and each halving moves the thalis present **at that moment**: 2, then 1, not the final 1 twice.

```text
+ 8, then + 1, - 1, + 1, - 1, + 1
after + 8:  size 8,  cap 8,   moves 7
after + 1:  size 9,  cap 16,  moves 15
after - 1:  size 8,  32 <= 16? no
after + 1:  size 9,  room left, no move
... and so on: no more moves
```

**Why this example?** It is the second sample, the "edge" that breaks a careless shrink rule. With the quarter rule nothing happens after the first doubling: total 15. We will see that the half rule pays 8 or 16 moves on every single command here.

Some observations:

- Moves happen only at **resizes**. Between two resizes, thalis just come or go.
- A `+ k` command does at most one doubling for each power of two it passes. A `- k` does at most one halving for each power of two it passes on the way down. So one command has at most about 47 resizes, never `k`.
- After a doubling, the rack is just over half full. After a halving, it is exactly half full. The quarter rule never fires right after a resize.

### Brute force

The brute force applies the rules to every single thali:

```python
for _ in range(k):
    if op == "+":
        if size == cap:
            copies += size
            cap *= 2
        size += 1
    else:
        size -= 1
        if cap > 1 and 4 * size <= cap:
            copies += size
            cap //= 2
```

It is exactly the statement, so it is our checker. But the thalis of all commands add up to as much as `5 · 10^4 · 10^9 = 5 · 10^13`. Even C++ at a billion simple steps per second would need about 14 hours.

### Optimal

Spend time only on resizes. Between them, move many thalis in one arithmetic step.

**Adding `k` thalis.** At any moment there are `cap - size` free slots. The next `cap - size` thalis just fill them. The thali after that finds the rack full and doubles it.

```python
def add_thalis(k):
    global cap, size, copies
    while k > 0:
        if size == cap:          # the next thali finds the rack full
            copies += size
            cap *= 2
        take = min(cap - size, k)
        size += take             # these thalis only fill free slots
        k -= take
```

Each round of the loop either finishes the command or ends with a full rack, and the next round doubles it. So the rounds are at most the number of doublings plus one.

**Removing `k` thalis.** When does the next halving happen? After a thali leaves, the rack halves if `4 · size ≤ cap`, that is `size ≤ cap / 4`. Because `cap` is a power of two, `cap // 4` is exact for `cap ≥ 4`, and for `cap = 2` it is 0. So the next halving happens exactly when `size` reaches `low = cap // 4`. Until then, thalis just leave.

```python
def remove_thalis(k):
    global cap, size, copies
    while k > 0:
        if cap == 1:             # the smallest rack never shrinks
            size -= k
            break
        low = cap // 4
        need = size - low        # thalis that must leave before the next halving
        if k < need:
            size -= k
            k = 0
        else:
            size = low
            k -= need
            copies += size       # the thalis present at this moment move
            cap //= 2
```

Is `need` always at least 1? Yes, and this matters, or the loop could halve without removing any thali. The rule is: right after **any** command or resize, either `cap == 1` or `4 · size > cap`, that is `size > low`. Let's check every way the state can change:

- After a doubling and the add that follows, `size = old cap + 1` and `cap = 2 · old cap`, so `4 · size = 4 · old cap + 4 > 2 · old cap = cap`.
- After a halving at `size = cap / 4`, the new cap is `cap / 2`, and `4 · size = cap > cap / 2`.
- Removals that stop before `low` leave `size > low` by definition.
- Adds only make `size` bigger.

So `need = size - low ≥ 1` every time we compute it. It also means that one thali can never cause two halvings: after a halving the rack is half full, and at least `cap / 4` more thalis must leave before the next one. Our jump respects this, because every round of the remove loop takes away at least one thali before it halves.

Why is the move count of a halving `low` and not something else? At the moment of the halving, exactly `low` thalis are on the rack: the thali that just left made `size` equal to `low`. All of them move to the smaller rack. That is the same number the one-by-one brute force adds, at the same moment.

Let's run it by hand on the first sample, from the first command:

```text
+ 5:  not full (size 0, cap 1); take 1 -> size 1
      full: copies += 1 = 1, cap 2; take 1 -> size 2
      full: copies += 2 = 3, cap 4; take 2 -> size 4
      full: copies += 4 = 7, cap 8; take 1 -> size 5, k = 0
- 4:  low = 2, need = 3, k = 4 >= 3: size 2, k = 1, copies += 2 = 9, cap 4
      low = 1, need = 1, k = 1 >= 1: size 1, k = 0, copies += 1 = 10, cap 2
+ 3:  size 1 < cap 2: take 1 -> size 2, k = 2
      full: copies += 2 = 12, cap 4; take 2 -> size 4, k = 0
```

The answer is `12 4`, the same as the one-by-one trace in the examples above, event for event. The first round of `+ 5` shows a detail: the empty rack of 1 slot is not full, so the first thali just fills it, and the doubling waits for the second thali. Eight loop rounds replaced twelve single-thali steps here, and for `+ 1000000000` they replace a billion steps with 31 rounds.

And the second sample, where the code does almost nothing after the first command:

```text
+ 8:  4 rounds: copies 1 + 2 + 4 = 7, cap 8, size 8 (full, but nobody else came)
+ 1:  full: copies += 8 = 15, cap 16; take 1 -> size 9
- 1:  low = 4, need = 5, k = 1 < 5: size 8
+ 1:  not full: take 1 -> size 9
- 1:  size 8
+ 1:  size 9
answer: 15 16
```

After the doubling to 16, the size moves between 8 and 9. The next doubling needs 16 thalis and the next halving needs 4, so neither comes near. That distance is exactly what the quarter rule buys.

How many rounds does a single `+ k` take? One round per doubling, plus one. From an empty rack, `+ k` doubles until `cap ≥ k`, so it doubles about `log2 k` times: 30 times for `k = 10^9`. A `- k` takes one round per halving plus one, at most about 47 in total even for the largest racks. So the whole input of `5 · 10^4` commands needs at most a few million rounds.

A wrong turn worth seeing: "remove all `k` thalis first, then halve as long as the rack is a quarter full".

```python
size -= k
while cap > 1 and 4 * size <= cap:
    copies += size
    cap //= 2
```

The final size and the final cap are right. But every halving is charged the **final** number of thalis. In the first sample, `- 4` ends at 1 thali, so this code charges 1 + 1 instead of 2 + 1, and prints 11 instead of 12. One by one, the first halving happened when 2 thalis were still on the rack, and both had to move. **Lesson: when a rule acts on single items, a bulk version must reproduce the state at each event, not only the state at the end.**

> **Note:** The other bulk trap is on the add side: doubling straight to the final size and counting one move of the old thalis. That models a smarter rack that knows the order size in advance. Our Bablu does not: thalis come one by one, so every doubling on the way moves them again. Bulk input does not change the rules; it only changes how fast we must apply them.

A second wrong turn is about the rule itself: "shrink when half empty, that saves the most memory". Here is the second sample with that rule:

```text
command   size   cap   moves this command   why
+ 8       8      8     7                    doublings at 1, 2, 4
+ 1       9      16    8                    full rack of 8 doubles
- 1       8      8     8                    2 · 8 <= 16: halves at once
+ 1       9      16    8                    full rack of 8 doubles again
- 1       8      8     8
+ 1       9      16    8
total                  47
```

Every command after the first costs a whole rack. With 25000 such pairs on a rack of `2^20`, that is about `2.6 · 10^10` moves for `5 · 10^4` thalis that come and go. The quarter rule pays nothing at all for the same commands. **Lesson: a resize rule must leave room on both sides. After a resize, many cheap operations must come before the next one.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `add` check `size == cap` **before** placing thalis, so an exactly full rack at the end of a command is not doubled? Yes: `+ 8` ends with `cap 8`, not 16.
- Does `remove` use `low = cap // 4` and stop shrinking at `cap == 1`? Yes.
- Is the move count of a halving the size **at that moment** (`low`)? Yes.
- Are `cap`, `size` and `copies` 64-bit? Yes: `long long` / `long`. In JavaScript they stay below `2^53`, so plain `Number` is exact.
- Is the input read as two tokens per line, the sign and `k`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in finding the next moment of change and proving that the jump to it is always at least one thali. Both functions have the same shape: find how far away the next resize is, jump there if the command reaches it, otherwise jump to the end of the command. This shape, "jump to the next event", is the standard way to turn a simulation of single steps into a simulation of events, and you will use it again in many problems with huge counts.

## Testing / Reflection

Let's watch the code on the first sample: only the resizes are frames, four doublings and two halvings, with the moves after each one.

[[visual:thali-rack-dry-run]]

In the picture, watch `cap` after each frame: 2, 4, 8 on the way up, then 4, 2 on the way down, then 4 again. Each frame is one round of a loop and one resize; the thalis that only filled or emptied slots never get a frame of their own.

### What is the time complexity?

Each loop round doubles or halves the rack, or finishes the command. `cap` stays between 1 and about `2^47`, so one command makes at most about 48 rounds. The time complexity is `O(q · log S)`, where `S ≤ 5 · 10^13` is the most thalis ever on the rack: a few million simple steps. The brute force is `O(sum of k)`, up to `5 · 10^13`.

### What is the space complexity?

`O(1)`: three numbers. We never store the thalis.

### The cost of `+ k` from an empty rack, as a formula

For a single command from an empty rack the loop gives a neat sum. Let `2^m` be the smallest power of two with `2^m ≥ k`. The rack doubles at sizes 1, 2, 4, ..., `2^(m-1)`, and those doublings move `1 + 2 + ... + 2^(m-1) = 2^m - 1` thalis. For `k = 5`: `2^3 = 8`, so 7 moves, as in the first sample. For `k = 10^9`: `2^30 = 1073741824`, so 1073741823 moves, which is one of our boundary tests. Since `2^m < 2k`, the moves are always fewer than `2k`: under 2 moves per thali, the aggregate bound of the lesson. Our loop computes exactly this sum, one term per round.

### Why the quarter rule: the bank of coins

The answer to "why a quarter?" is the lesson's bank argument. Right after any resize, the rack is **exactly or just over half full**. To reach the next doubling, the size must climb from about `cap / 2` to `cap`: at least `cap / 2` adds. To reach the next halving, it must fall from about `cap / 2` to `cap / 4`: at least `cap / 4` removes. Either way, about `cap / 4` cheap operations happen before the next resize, which moves at most `cap` thalis. If every add or remove pays a few coins into a bank, those `cap / 4` operations save enough to pay for the move. So each operation costs `O(1)` **amortized**, in any order.

With the half rule this breaks. Right after a doubling, the rack of 16 holds 9 thalis. One remove brings it to 8, which is half, so it halves at once and moves 8. One add brings it to 9 in a rack of 8: full, so it doubles and moves 8 again. No cheap operations happen in between, so no coins are saved, and every single command costs a whole rack. On the second sample the half rule pays 47 moves instead of 15, and on a long edge test the difference grows without limit.

### The same thing with a potential

The lesson's potential gives a formula for the bank. Let `Φ = |2 · size - cap|` (up to a constant factor). Right after a resize, `size` is about `cap / 2`, so `Φ` is about 0. An add or remove changes `Φ` by at most 2. A doubling happens at `size = cap`, where `Φ = cap`, and the move costs `size = cap`: the stored potential pays it. A halving happens at `size = cap / 4`, where `Φ = cap / 2`, and the move costs `cap / 4`: again paid. So the real cost of all operations is at most a constant times their number.

### How many coins per thali?

Let's put numbers on the bank. With the quarter rule, charge **3 coins** for every add and **2 coins** for every remove. An add spends 1 coin on itself and saves 2; a remove spends 1 and saves 1. After a resize the rack is half full and the bank may be empty. Before the next doubling at least `cap / 2` adds happen, saving at least `cap` coins: enough for the `cap` moves. Before the next halving at least `cap / 4` removes happen, saving at least `cap / 4` coins: enough for the `cap / 4` moves. So the moves of the whole input are at most 3 times the thalis added plus 2 times the thalis removed. Mixed adds and removes between two resizes only help, because both kinds save coins.

### What real libraries do

Python's `list`, Java's `ArrayList` and C++'s `std::vector` all grow by a **factor** when full (between about 1.125 and 2, depending on the library), so a push is `O(1)` amortized, exactly as in our rack. None of them shrinks on every pop: `vector` and `ArrayList` never shrink by themselves, and Python's list, when it falls below half full, shrinks to a size with some spare room, so the very next push does not have to grow it again. They follow the same lesson as our quarter rule: never shrink at the same level where you grow, or a push and a pop at the edge become expensive.

### Which test catches which mistake

- **One by one**: only big tests catch it; the anti tests have `5 · 10^4` commands with `k` near `10^9`.
- **Half rule**: tests that hover at the edge of a power of two, like the second sample and the edge anti test with `k ≤ 1000`.
- **Halving charged with the final size**: any removal that halves twice, like the first sample.
- **One move per bulk add**: any `+ k` that doubles more than once, again the first sample.
- **32-bit counters**: the boundary tests, where the moves pass `2^31`.

### Interesting observations

- `+ 2^m` from an empty rack costs `2^m - 1` moves and ends with `cap = 2^m`; one thali more costs `2^m` extra moves. The output edge test is `+ 1000000`: 1048575 moves and a rack of `2^20`.
- A full cycle `+ k`, `- k` from empty costs between `k` and `3k` moves: almost `2k` at most on the way up, and about half of the top rack on the way down. For `k = 10^9` it is 1610612734.
- The final `cap` depends only on the history of sizes, not on the order inside one command.
- After a halving, the rack is exactly half full: the cheapest possible state for both directions.
- Between two resizes the moves stay the same however the adds and removes are mixed: only the sizes at which resizes happen matter, never the path between them.

### Common mistakes

- Checking the shrink before the thali leaves instead of after.
- Shrinking the rack of 1 slot to 0 slots.
- `cap // 4` with `cap = 2`: it is 0, which is right (an empty rack of 2 halves to 1), but some code divides by it or treats 0 as "no limit".
- Removing all `k` first and halving afterwards with the final size.
- Doubling straight to the final size in one move.
- `int` counters: the boundary test with two `+ 10^9` already passes `2^31` moves.
- A loop that halves while `size <= cap / 4` without removing a thali in between: it can halve twice for one thali, which the one-by-one rules never do.

### How to test your own code

Write the one-by-one brute force and compare on a few thousand random short command lists with small `k` (1 to 70). Include lists that empty the rack, lists that hover at a power of two, and lists of single `+ 1` and `- 1`. Then time `5 · 10^4` commands of `+ 10^9` and `- 10^9` mixed: it must finish at once. Finally, print the number of loop rounds your code makes on the biggest test; it should be a few million at most. If it is close to the number of thalis, a jump is missing somewhere.

### Edge cases our tests check

One thali, a rack of 1 that never shrinks, a rack of 2 that halves when emptied, `+ 8` (exactly full, no doubling) and `+ 9`, halving twice inside one command, hovering at the quarter line, emptying and refilling, five `+ 1` equal to one `+ 5`, the largest `k`, totals above `2^31`, and long tests of growing, waves, draining and hovering at an edge.

### Interview follow-ups

- "Why not shrink at a third?" Any constant below one half works: after a halving the rack must be strictly more than the shrink level, with some room. A quarter is the usual choice because the numbers are powers of two.
- "What does `std::vector` do?" It grows by a factor (2 in libstdc++, 1.5 in some others) and **never** shrinks by itself; `shrink_to_fit` is a request you make by hand.
- "Can you avoid copying at all?" Keep a list of blocks of sizes 1, 2, 4, ...; growing adds a block and never moves old items. Indexing then needs a little arithmetic to find the block.
- "Count the resizes instead of the moves." The same loop, with a counter incremented at each doubling and halving.
- "What if the rack grows by 1.5 instead of 2?" The same loop works with `cap = cap * 3 / 2` (rounded), and the shrink level must be chosen so that a resize still leaves room on both sides; the amortized cost stays `O(1)` with a slightly bigger constant.

**Reflection: the rules talk about one thali at a time, but the cost lives only at the resizes, and there are only a few dozen of those per command. Jumping from one resize to the next, while keeping the exact state at each one, turns `10^13` steps into a few million; and the quarter rule is what guarantees that resizes stay rare, whatever the waiters do.**
