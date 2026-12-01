## Problem

**A strip `s` of dots `R`, `G`, `Y`, `B`. Removing two neighbouring dots `RG` earns `x`, removing `GR` earns `y`; the strip closes up, and `Y` and `B` are never removed and keep their sides apart. Print the largest total of points. Up to `5 · 10^5` dots, points up to `10^9`.**

```text
Input          Output
5 3            18
GRGRRGBRG
```

`RG` pays 5 and `GR` pays 3, so we sweep `RG` pairs first. Left of the `B` the dots are `GRGRRG`: the `RG` at places 1 and 2 goes, then the `RG` at places 4 and 5, leaving `GR`. Right of the `B`, `RG` goes. That is three `RG` pairs, `15` points. The `GR` that is left pays 3 more: `18`.

## Understand The Problem

Let's not jump to code. This is a ladder problem, so first we find out what kind of problem it is. We remove **neighbouring pairs** and the strip **closes up**: that is the classic shape of a **stack** problem, like removing matching brackets. The new part is the choice: two kinds of pairs with different prices, and removing one kind can destroy or create chances for the other. A choice made in a fixed order, proved safe by comparing plans, is a **greedy with an exchange argument**.

> **Note:** In an interview, for any "remove adjacent pairs for points" question, ask first: "can the other letters be removed, or do they block?", "does the order of removals change what is possible later?" and "can the total be large?". Here: they block, yes, and yes (past `2^31`).

Let's break the statement into its **key parts**:

- A pair is two dots that are neighbours **in the current strip**.
- `RG` (red then green) earns `x`; `GR` (green then red) earns `y`. The order of the two letters matters.
- After a removal the strip **closes up**, so new neighbours appear.
- `Y` and `B` are never removed. A pair can never be made across them, so they cut the strip into **independent blocks**.
- We want the **largest total**. Stopping early is allowed, but since every pair earns a positive number of points, stopping early never helps.

Before any logic, let's write the shape of the functions we will fill in:

```python
def remove_pairs(s, a, b):
    # remove every "ab" pair you can in one left-to-right pass
    # return (dots left, number of pairs removed)
    ...

def best_points(s, x, y):
    # the largest total of points for the strip s
    ...
```

We do not know what goes inside yet. But we know the input, the output and the size.

### Questions about the input

- How long is the strip? **1 to `5 · 10^5` dots.**
- How big are `x` and `y`? **1 to `10^9`.** Both positive.
- Which letters? **Only `R`, `G`, `Y`, `B`.**
- Can `x` equal `y`? **Yes.** Then the order does not matter.

### Questions about the method

- May we try every order of removals? **No.** Even a strip of 40 dots has a huge number of orders.
- May we simulate "find the best pair, remove it, search again"? **It is correct for the right order, but slow**: each search and each removal from the middle of a string is `O(n)`, and there can be `n / 2` removals.
- Is there a fixed order that is always best? **Yes: remove all pairs of the better-paying kind first, then all pairs of the other kind.** We will prove it.
- How do we remove "all `RG` pairs" fast? **With a stack**, in one pass: push each dot; if the top is `R` and the new dot is `G`, pop instead. This is exactly how matching brackets are removed.

### Questions about the output

- How big can the total be? At most `2.5 · 10^5` pairs of `10^9` points: `2.5 · 10^14`. **64 bits.**
- What if no pair can be removed? Print **`0`**.

### Which tool and why

The clue was "neighbouring pairs vanish and the strip closes up". A **stack** handles closing-up for free: the top of the stack is always the dot just left of the current one in the cleaned strip. The other clue was "two kinds of pairs with different points": a **greedy** that takes all of the better kind first, with an **exchange argument** that shows no plan can do better. The tool is **stack plus greedy**, the same pair you meet in bracket problems with a twist of choice. No heap is needed, because the order of removals is decided by the kind of pair, not by any changing value.

## Coming Up With The Solution

Let's look at a few small examples first. Each one is chosen to break a wrong idea.

```text
x = 3, y = 7, strip RGRGRG             ->  17
```

**Why this example?** It is the second sample. Here `GR` pays more. Removing `RG` pairs first takes all three of them: `9` points. Removing `GR` pairs first takes the two inside, `RGRGRG` becomes `RG` after the first and second `GR` go, and then that last `RG` pays 3: `7 + 7 + 3 = 17`. A solution that always removes `RG` first prints `9`.

```text
x = 5, y = 5, strip RGYGR              ->  10
```

**Why this example?** The `Y` splits the strip into `RG` and `GR`. Each half gives one pair: `10` points. The wall matters even when it does not change the answer here; the next example shows a strip where it does.

```text
x = 1, y = 1, strip RYG                ->  0
```

**Why this example?** The red and the green are not neighbours, and nothing can ever make them neighbours, because the `Y` stays. The answer is `0`. A solution that ignores other colours prints `1`.

```text
x = 10^9, y = 10^9, strip RG repeated 2.5 · 10^5 times   ->  2.5 · 10^14
```

**Why this example?** The total is far past `2^31`. In 32-bit arithmetic it wraps around.

Let's write down what we notice:

- **Blocks are independent.** `Y` and `B` never move and never vanish, so a block of `R` and `G` between them is a separate puzzle. The total is the sum over blocks.
- **In one block, the number of pairs is fixed.** Say the block has `r` reds and `g` greens. As long as both colours are left, some red and some green are neighbours somewhere (a run of reds must touch a run of greens), so a pair can be removed. So any plan that does not stop early removes exactly `min(r, g)` pairs, and every pair pays at least 1, so a best plan never stops early.
- **Only the mix of kinds can change.** If `k` of those `min(r, g)` pairs are of the better kind, the total is `k · high + (min(r, g) − k) · low`. Since `high ≥ low`, a bigger `k` is never worse. So we want the **largest possible number of better-kind pairs**.

### Brute force

The first correct idea tries every order of removals, remembering strips it has seen:

```python
from functools import lru_cache

def best_points(s, x, y):
    @lru_cache(maxsize=None)
    def best(t):
        res = 0
        for i in range(len(t) - 1):
            if t[i] == "R" and t[i + 1] == "G":
                res = max(res, x + best(t[:i] + t[i + 2:]))
            elif t[i] == "G" and t[i + 1] == "R":
                res = max(res, y + best(t[:i] + t[i + 2:]))
        return res
    return best(s)
```

It is correct, but the number of different strips it can reach grows very fast with the length. It works for 12 dots, not for `5 · 10^5`. It is useful only to check the fast method on small tests.

A second, much faster wrong turn is to follow the right order literally: find the first `RG` with a string search, erase it, and search again from the start. Each search and each erase can cost `O(n)`, and there can be `2.5 · 10^5` removals: about `10^11` steps on a strip like `RRR...GGG`. That is our **wrong turn**: the order is right, but every removal rebuilds the string. The lesson: when pairs vanish and the strip closes up, let a stack do the closing-up as you scan.

### Optimal

Say `RG` pays more (`x ≥ y`); the other case is the same with the letters swapped.

1. **First pass**: scan the strip with a stack. Push each dot; but if the top is `R` and the dot is `G`, pop the `R` instead and count one `RG` pair.
2. **Second pass**: scan the dots left on the stack (in order) the same way, now removing `GR` pairs.
3. The total is `(RG count) · x + (GR count) · y`.

```text
remove_pairs(s, a, b):
    stack = [], removed = 0
    for c in s:
        if stack not empty and top(stack) == a and c == b:
            pop(stack); removed += 1          # the pair "ab" vanishes, the strip closes up
        else:
            push(stack, c)
    return stack, removed

best_points(s, x, y):
    if x >= y: rest, k1 = remove_pairs(s, R, G); _, k2 = remove_pairs(rest, G, R); return k1*x + k2*y
    else:      rest, k1 = remove_pairs(s, G, R); _, k2 = remove_pairs(rest, R, G); return k1*y + k2*x
```

Why does the stack remove **as many `RG` pairs as possible**? Read `R` as an opening bracket, `G` as a closing bracket, and `Y`, `B` as walls. Removing `RG` pairs is exactly removing matched brackets, and the stack pass matches every `G` with the nearest still-open `R` before it. Any set of `RG` pairs that some plan removes pairs reds with later greens, and the pairs never cross: if two pairs crossed, the inner dots of one would still sit between the dots of the other when it was removed. For such a non-crossing set, in every prefix of a block the number of closed greens is at most the number of reds opened so far. The bracket matching of the stack reaches exactly that bound, so no plan can remove more `RG` pairs than the first pass does.

Why can the second pass remove all the rest? After the first pass, no `RG` is left inside a block, so every block of what remains looks like `GG...GRR...R`: all greens first, then all reds. Every `GR` across that border can be removed, one after another, until one colour is used up. That is `min(r − k, g − k) = min(r, g) − k` pairs: all the pairs that are left. So the greedy reaches the best `k` and the full `min(r, g)` at the same time, and by the observations above that is the best total.

Let's run the first sample by hand, from index 0. `x = 5`, `y = 3`, strip `GRGRRGBRG`. First pass, removing `RG`:

| place | dot | stack before | action | stack after | RG count |
|---|---|---|---|---|---|
| 0 | G | | push | G | 0 |
| 1 | R | G | push | G R | 0 |
| 2 | G | G R | top R, dot G: pop | G | 1 |
| 3 | R | G | push | G R | 1 |
| 4 | R | G R | push | G R R | 1 |
| 5 | G | G R R | top R, dot G: pop | G R | 2 |
| 6 | B | G R | push | G R B | 2 |
| 7 | R | G R B | push | G R B R | 2 |
| 8 | G | G R B R | top R, dot G: pop | G R B | 3 |

Second pass on `G R B`, removing `GR`: `G` is pushed, then `R` meets top `G`: one `GR` pair. `B` is pushed. Total `3 · 5 + 1 · 3 = 18`.

Look at place 6: the `B` goes onto the stack like any dot, and it sits on top. The next `R` and `G` pair up above it. The `B` itself never matches anything, so nothing can pair across it: the wall is built into the stack for free.

### A third wrong turn: take whichever pair you see first

A natural plan is to scan once and remove **any** pair the moment it appears, `RG` or `GR`. That also uses a stack, and it removes the full `min(r, g)` pairs, but the mix of kinds is left to chance. Take `RRRGGGRRR` with `x = 2` for `RG` and `y = 1` for `GR`. The block has 6 reds and 3 greens, so 3 pairs are removed in any full plan. Removing `RG` first matches all three greens with the reds before them: `3 · 2 = 6`. Removing whichever pair comes first also happens to work there. But take `GRG` with the same prices. The scan meets `GR` first and removes it for 1 point, and the last `G` has nobody left: total 1. Removing `RG` first takes the `R` with the last `G` for 2 points, and the first `G` is left alone: total 2. The lesson: when two kinds pay differently, the order of the kinds must be a decision, not an accident of the scan.

### The order of the passes, on one block

Let's see how much the first choice matters on `RRRGGGRRR`:

```text
x = 2 (RG), y = 1 (GR):  RG first -> 3 RG pairs = 6, nothing left that pairs      total 6
x = 1 (RG), y = 2 (GR):  GR first -> 3 GR pairs = 6, then 0 RG pairs              total 6
x = 1 (RG), y = 2 (GR):  RG first by mistake -> 3 RG pairs = 3                   total 3
```

The block is symmetric: three greens with reds on both sides. Whichever kind pays more, the greedy can make all three pairs of that kind, because each green has a red on its left (for `RG`) and a red on its right (for `GR`). The wrong order gives up half the points. On strips without such symmetry the gap can be smaller, but it is never in the greedy's disfavour.

### What the second pass sees

After the first pass removes every `RG`, each block of what is left has no red directly before a green, so it has the shape `GG...GRR...R`: some greens, then some reds. The second pass then removes `GR` pairs at the border, one after another: the last green with the first red, then the next ones, until one colour runs out. In the first sample, the block left of the `B` ends as `GR` and gives one `GR` pair; the block right of the `B` ends empty. The second pass is short and simple because the first pass has already shaped every block.

### A picture of the first sample

The `B` at place 6 cuts the strip into two blocks. Each block is solved alone, and the totals add up.

```text
place      0 1 2 3 4 5 6 7 8
dot        G R G R R G B R G
block      [--- first ---] | [2nd]
RG pass    . x x . x x   | x x      (x = swept as RG)
left       G       R       |          the first block leaves "G R", the second nothing
GR pass    x       x                (one GR pair from the first block)
```

The first block has 3 reds and 3 greens: 3 pairs, two of them `RG` and one `GR`. The second block has one red and one green: 1 pair, `RG`. In total 3 `RG` and 1 `GR`, as the hand run found.

### The exchange argument, in words

Take any best plan. Suppose it removes fewer better-kind pairs than the greedy. Both plans remove exactly `min(r, g)` pairs in each block, so the best plan removes **more** worse-kind pairs. Then its total is `k' · high + (m − k') · low` with `k' < k`, which is at most the greedy's `k · high + (m − k) · low`, because each pair moved from the worse kind to the better kind gains `high − low ≥ 0`. So the greedy is never worse than a best plan, which means it is a best plan. This is the same shape as every exchange argument: compare a best plan with the greedy, and show that changing the best plan towards the greedy never loses.

## Writing The Solution

The plan in code:

1. Read `x`, `y` and the strip.
2. Decide which pair pays more. Run `remove_pairs` for that pair on the strip, then for the other pair on what is left.
3. Print `k1 · high + k2 · low` in 64 bits.

A few details matter in every language:

- **The stack can be the string itself.** C writes the kept dots back into the same array with an index `top`; C++ uses a `string` as the stack; Java a `StringBuilder`; Python and JavaScript a list.
- **The other colours are pushed, not skipped.** Pushing `Y` and `B` keeps them as walls. Skipping them would join dots that are not neighbours.
- **64-bit totals**: `long long` in C and C++, `long` in Java. JavaScript Numbers are exact up to `2^53`, and the largest total here is `2.5 · 10^14`.
- **Ties `x == y`**: either order works; the code takes `RG` first.
- **Reading the strip**: it is one token of up to `5 · 10^5` letters. C reads it with a width limit in `scanf`; Java reads the whole line with a `BufferedReader`.

### Why the strip as a stack is the cleaned strip

At every moment of the pass, the stack holds exactly the strip we would get by removing pairs one by one from the dots read so far, always removing a pair the moment it appears. When the next dot arrives, it lands next to the top of the stack, because everything between them has been swept away. So "top of the stack" means "the dot to my left in the current strip", and that is why one comparison per dot is enough.

[[code-tabs]]

## Testing / Reflection

[[visual:rangoli-dry-run]]

Let's check the answers we expect for a few small cases before trusting the code. These are **sanity checks**: quick cases where we know the answer without any method.

- A strip with only one colour: `0`.
- `RG` with any `x`, `y`: `x`. `GR`: `y`.
- `RGR`: one pair; the better of `x` and `y`.
- A strip with `r` reds and `g` greens and no other colour: exactly `min(r, g)` pairs, so the answer is between `min(r, g) · low` and `min(r, g) · high`.

### A second hand run: the second sample

`x = 3`, `y = 7`, strip `RGRGRG`. Now `GR` pays more, so the first pass removes `GR`:

| place | dot | stack before | action | stack after | GR count |
|---|---|---|---|---|---|
| 0 | R | | push | R | 0 |
| 1 | G | R | push | R G | 0 |
| 2 | R | R G | top G, dot R: pop | R | 1 |
| 3 | G | R | push | R G | 1 |
| 4 | R | R G | top G, dot R: pop | R | 2 |
| 5 | G | R | push | R G | 2 |

The second pass on `R G` removes one `RG`. Total `2 · 7 + 1 · 3 = 17`. The strip has 3 reds and 3 greens, so 3 pairs are removed in any full plan; the greedy makes two of them the expensive kind, and no plan can make all three expensive: the last `G` has no red after it, so it can only ever be part of an `RG` pair.

### Testing the code yourself

1. Run the two samples. They test a wall in the middle of the strip and the case where `GR` pays more.
2. Write the memoised brute force and compare it with your stack code on a few hundred random strips of up to 12 dots, with all four colours, and with `x < y`, `x > y` and `x == y`.
3. Use strips like `RRRGGGRRR`, where the choice of the first kind matters most.
4. Make one large strip of `5 · 10^5` dots with points of `10^9`: it checks speed and the 64-bit total together.

### How fast is fast enough?

| Method | Work for `5 · 10^5` dots | Time |
|---|---|---|
| every order of removals | astronomical | never |
| find and erase, again and again | about `10^11` | minutes |
| two stack passes | `10^6` steps | a few ms |

### Reading the clue in a contest

The story may be about letters, beads, brackets or train coaches. The signs that stay the same: **adjacent pairs vanish**, **the sequence closes up**, and there are **two kinds of pairs with different values**. When you see them, think "stack for the closing-up, better kind first for the choice", and then check the exchange argument: are both kinds always positive, and does the total number of pairs stay fixed? If the values could be negative, stopping early might pay, and the problem would change.

### Time and space

The time complexity is **`O(n)`**: two passes, each pushing and popping every dot at most once. The extra space is **`O(n)`** for the stack.

The find-and-erase simulation is `O(n^2)`.

### Observations

- **Closing-up is a stack.** When neighbours vanish and the sides join, the top of a stack is always the current left neighbour.
- **Walls split the problem.** Letters that never vanish cut the strip into independent blocks, and the stack respects them by just keeping them.
- **Fix what cannot change, optimise what can.** The number of pairs per block is fixed at `min(r, g)`; only the split between the two kinds can change, so the greedy maximises the better kind.
- **Bracket matching counts the most pairs of one kind.** The stack pass is the standard maximum matching for "this letter, then that letter".
- **Test the greedy on the smallest strips.** `GRG` and `RGR` are three letters long and already show whether the order of the kinds is right. A brute force over all strips of up to 6 letters finds such cases in a second.

### Common mistakes

- **Always removing `RG` first**, even when `GR` pays more.
- **Skipping the other colours** instead of keeping them on the stack as walls.
- **`int` totals**: `2.5 · 10^5` pairs of `10^9` points pass `2^31` many times over.
- **Removing pairs by searching the string again** after each removal: `O(n^2)`.
- **Mixing up the order of the two letters**: `RG` is red then green, not "a red and a green in any order".
- **Removing whichever pair comes first** in one pass: it removes the right number of pairs, but not the right mix.

### Edge cases tested

- One dot; one colour only; strips with no pair at all.
- `x < y`, `x > y` and `x == y`.
- Blocks cut by `Y` and `B`, and strips like `RYG` where the wall decides.
- Long runs like `RRR...GGG...RRR`, where the order of the two passes changes the total a lot.
- `5 · 10^5` dots with `10^9` points, where the total passes `2^31`.

### Interview follow-ups

- **"Print the strip that is left at the end."** It is the stack after the second pass: every block ends as one colour or as nothing.
- **"Three kinds of pairs, `RG`, `GR` and `RB`, each with its own price."** The fixed-count argument breaks, because removing one kind can block another in more ways; the greedy needs a fresh proof, and may fail, so a good answer tests it against a brute force first.
- **"Points can be negative."** Then stopping early can pay, and the order question changes: with one kind negative, remove only the positive kind.
- **"The strip is a circle."** Then the first and the last dot are neighbours too. Cut the circle at a wall if there is one; with no wall at all, the counting argument still holds (`min(r, g)` pairs), and the stack pass needs one more round around the join.
- **"Answer for many `(x, y)` pairs on the same strip."** The counts depend only on which kind goes first, so compute both orders once; each query is then `O(1)`.

**Reflection: when neighbouring pairs vanish and the strip closes up, let a stack do the closing-up; when two kinds of pairs pay differently, take all of the better kind first, because the number of pairs is fixed and only their mix can change.**
