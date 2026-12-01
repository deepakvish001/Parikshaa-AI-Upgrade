## Problem

**The night is minutes `0` to `T − 1`. Shift `i` covers minutes `a[i]` to `b[i] − 1`, and shifts may overlap. One extra guard covers `D` minutes in a row, starting at a whole minute `x` with `0 ≤ x ≤ T − D`. Print the largest number of covered minutes. `T` up to `10^9`, up to `4 · 10^4` shifts.**

```text
Input      Output
4 20 5     18
0 4
5 6
8 12
14 20
```

The booked shifts cover `4 + 1 + 4 + 6 = 15` minutes. The gaps are minute 4, minutes 6 to 7, and minutes 12 to 13. A window of 5 minutes starting at minute 3 (minutes 3 to 7) or at minute 4 (minutes 4 to 8) catches minute 4 and minutes 6 and 7: 3 new minutes. No window catches more, so the answer is `15 + 3 = 18`.

## Understand The Problem

Let's not jump to code. This is a ladder problem, so first we find out what kind of problem it is. The input is a set of **intervals** on a line, possibly overlapping, and the question is about the **union** of those intervals plus one more interval that we may place. Overlaps mean the first step is a **sweep that merges** the intervals. The placement means we must find the **best window**, and with `T` up to `10^9` we cannot try every minute; we must find a small set of starts that is sure to contain the best one.

> **Note:** In an interview, for any "add one interval to cover the most" question, ask first: "are the intervals half-open or closed?", "must the new interval stay inside the range?" and "is the new interval's start a whole number?". Here: half-open (`b` is not covered), yes (`0 ≤ x ≤ T − D`), and yes. Each answer changes a `+1` or a boundary in the code.

Let's break the statement into its **key parts**:

- A shift `a b` covers minutes `a, ..., b − 1`: the **half-open** interval `[a, b)`, of length `b − a`.
- Shifts may **overlap** or **touch**; a minute is covered once even if several guards are there.
- The extra shift is `[x, x + D)` with `0 ≤ x ≤ T − D`: it always fits inside the night.
- We print the size of the **union** of all shifts after adding the extra one.

Before any logic, let's write the shape of the functions we will fill in:

```python
def merge_shifts(shifts):
    # return the covered minutes as sorted, disjoint blocks [s, e)
    ...

def best_cover(shifts, T, D):
    # the largest number of minutes in [0, T) covered after adding one window [x, x + D)
    ...
```

We do not know what goes inside yet. But we know the input, the output and the size.

### Questions about the input

- How many shifts? **1 to `4 · 10^4`.**
- How long is the night? **`T` from 1 to `10^9` minutes.** Far too long to keep an array of minutes.
- How long is the extra shift? **`D` from 1 to `T`.**
- Can shifts overlap, nest or touch? **Yes, all three.**
- Are the shifts sorted? **No.**

### Questions about the method

- May we try every start `x`? **It is correct, but slow**: up to `10^9` starts.
- What does adding the window gain? **`D` minus the minutes inside the window that are already covered.** So we want the window that holds the **fewest already-covered minutes**.
- How do we count covered minutes inside a window quickly? **Merge the shifts into disjoint blocks, keep prefix sums of their lengths, and use binary search**: then "covered minutes before `p`" takes `O(log n)`, and a window is the difference of two such values.
- Which starts can be the best? **Only a few**: `x = 0`, `x = T − D`, the end of a block, and a block's start minus `D`. We will see why.

### Questions about the output

- How big can the answer be? **At most `T`**, up to `10^9`. It fits in a 32-bit int, but the prefix sums and `x + D` are easier to keep in 64 bits.
- Can the extra guard add nothing? **Yes**, if every window lands on covered minutes only; then the answer is the booked coverage.

### Which tool and why

The clue words were "intervals that may overlap", "how much is covered" and "add one more interval". Overlapping intervals call for a **sort and merge sweep**: sort by start, glue each interval to the previous block if they meet. The "add one interval" part is a **sliding window over the merged blocks**, and the trick that makes it fast is that the covered part of the window changes **linearly** between a few special starts, so the best start is one of them. The tool is **intervals: merge sweep plus prefix sums, with candidate positions**. No heap or stack is needed, because the blocks never change once merged.

## Coming Up With The Solution

Let's look at a few small examples first. Each one is chosen to break a wrong idea.

```text
T = 10, D = 3, shift 0 6                 ->  9
```

**Why this example?** It is the second sample. The gap is minutes 6 to 9, four minutes long. A window of 3 fits inside it, for example at `x = 6` or `x = 7`: 3 new minutes, `6 + 3 = 9`. The window must stay inside the night, so `x` can be at most `T − D = 7`.

```text
T = 12, D = 5, shifts 0 3, 5 6, 8 12     ->  12
```

**Why this example?** The gaps are minutes 3 to 4 and minutes 6 to 7, two gaps of 2 with one covered minute between them. No single gap is as long as the window, but the window `[3, 8)` catches **both** gaps: 4 new minutes, `8 + 4 = 12`, the whole night. A solution that only tries to fill the single biggest gap gets `8 + 2 = 10`.

```text
T = 10, D = 4, shifts 0 4, 4 6           ->  10
```

**Why this example?** The two shifts **touch** at minute 4: together they are one block `[0, 6)`, covering exactly 6 minutes, with no minute shared and no minute added. A solution that treats a shift as covering `b` too (closed intervals) counts 7 booked minutes. The window `[6, 10)` fills the rest: 10.

```text
T = 20, D = 4, shifts 0 10, 5 15         ->  19
```

**Why this example?** The shifts **overlap** on minutes 5 to 9. The union is `[0, 15)`, 15 minutes, not `10 + 10 = 20`. A solution that adds lengths without merging prints more than `T`. The window `[15, 19)` adds 4: 19.

Let's write down what we notice:

- Merge first. After merging, the covered minutes are disjoint blocks `[s_1, e_1), [s_2, e_2), ...`, sorted, with gaps between them. The booked coverage is `C = Σ (e_k − s_k)`.
- Adding the window `[x, x + D)` gains `D − inside(x)`, where `inside(x)` is the number of covered minutes in the window. So the answer is `C + D − min over x of inside(x)`.
- Let `F(p)` be the covered minutes in `[0, p)`. Then `inside(x) = F(x + D) − F(x)`.
- As `x` moves right by one minute, the window loses minute `x` and gains minute `x + D`. So `inside` changes by `(1 if minute x + D is covered) − (1 if minute x is covered)`: by `−1`, `0` or `+1`.

### Brute force

The first correct idea marks every minute and tries every start:

```python
def best_cover(shifts, T, D):
    cov = [False] * T
    for a, b in shifts:
        for t in range(a, b):
            cov[t] = True
    best = 0
    for x in range(0, T - D + 1):
        best = max(best, sum(1 for t in range(T) if cov[t] or x <= t < x + D))
    return best
```

It is clearly correct, but it needs an array of `T` minutes and `O(T^2)` time. With `T = 10^9` it cannot even store the array. It is useful only for tiny tests.

A second, much better but still slow idea: try only the few candidate starts (we will find them below), but for each one, add the window to the list of shifts and **merge everything again**. That is `O(n)` per candidate and about `2n` candidates: `O(n^2)`, about `3 · 10^9` steps for `n = 4 · 10^4`. That is our **wrong turn**: we found the right candidates but recomputed the whole union each time. The lesson: when many questions ask about the same fixed set of blocks, precompute prefix sums once, and answer each question with a binary search.

### Merging, step by step

The shifts come in any order, so the first job is to sort them by start. Take the shifts `8 12`, `0 3`, `2 4`, `5 6`, `14 20`, `15 18`. Sorted by start: `0 3`, `2 4`, `5 6`, `8 12`, `14 20`, `15 18`.

```text
shift     current block     action
0 3       [0, 3)            start the first block
2 4       [0, 4)            2 <= 3: overlap, extend the end to 4
5 6       [5, 6)            5 > 4: a gap, start a new block
8 12      [8, 12)           8 > 6: a gap, start a new block
14 20     [14, 20)          14 > 12: a gap, start a new block
15 18     [14, 20)          15 <= 20: inside, the end stays 20
```

The last row shows why the code takes the larger end: the shift `15 18` lies inside `[14, 20)`, and setting the end to 18 would cut the block short.

### Finding F(p) with a binary search

`F(p)` needs the last block that starts at or before `p`. The block starts are sorted, so a binary search finds how many blocks start at or before `p`; call it `j`. If `j = 0`, nothing before `p` is covered. Otherwise all of the first `j − 1` blocks lie fully before `p` (they end before block `j` starts), so they give `pre[j − 1]`, and block `j` gives the part of it before `p`, `min(e_j, p) − s_j`. For the first sample and `p = 9`: the blocks starting at or before 9 are `[0, 4)`, `[5, 6)` and `[8, 12)`, so `j = 3`; `F(9) = pre[2] + min(12, 9) − 8 = 5 + 1 = 6`.

### Where the best start can be

`inside(x)` changes by `−1`, `0` or `+1` per minute, so it is a broken line made of straight pieces. A straight piece is smallest at one of its two ends. So the smallest value of `inside` on `[0, T − D]` is at `x = 0`, at `x = T − D`, or at a point where the slope **changes**. The slope is `cover(x + D) − cover(x)`, and it can only change when `x` crosses a block boundary or `x + D` crosses one:

- `x` passes the **end** of a block (`x = e_k`): `cover(x)` drops from 1 to 0, so the slope goes **up**;
- `x + D` reaches the **start** of a block (`x = s_k − D`): `cover(x + D)` rises from 0 to 1, so the slope goes **up**;
- `x` reaches a block start, or `x + D` passes a block end: the slope goes **down**.

A minimum can only sit where the slope goes **up** (from falling to flat or rising), or at the two ends. So the candidates are `0`, `T − D`, every `e_k`, and every `s_k − D`, kept only if they lie in `[0, T − D]`. That is at most `2n + 2` starts, instead of up to `10^9`. The whole speed-up comes from this one observation about where a broken line can have its lowest point.

### Optimal

```text
blocks = merge(shifts)                  # sort by start, glue overlapping or touching shifts
pre[k] = total length of the first k blocks
F(p) = covered minutes in [0, p):       # binary search: the last block with start <= p
       j = number of blocks with s <= p
       F(p) = pre[j - 1] + min(e_j, p) - s_j     (0 if j == 0)
cand = {0, T - D} + {e_k <= T - D} + {s_k - D >= 0}
least = min over x in cand of F(x + D) - F(x)
answer = pre[last] + D - least
```

Merging: sort the shifts by start. Walk through them; if a shift starts at or before the end of the current block, extend the block's end to the larger end; otherwise start a new block. Touching shifts (`a == previous end`) are glued too, which is harmless: they cover different minutes, and gluing just makes one block.

Let's run the first sample by hand, from index 0. `T = 20`, `D = 5`. The blocks are `[0, 4)`, `[5, 6)`, `[8, 12)`, `[14, 20)`, and `pre = 0, 4, 5, 9, 15`: booked coverage 15. The candidates are `0` and `T − D = 15`, the block ends `4, 6, 12` (the end 20 is past 15), and the block starts minus 5: `0, 3, 9` (the start 0 gives `−5`, which is dropped). The window for start `x` is minutes `x` to `x + 4`.

| x | minutes | F(x + 5) | F(x) | inside | new minutes |
|---|---|---|---|---|---|
| 0 | 0 to 4 | 4 | 0 | 4 | 1 |
| 3 | 3 to 7 | 5 | 3 | 2 | 3 |
| 4 | 4 to 8 | 6 | 4 | 2 | 3 |
| 6 | 6 to 10 | 8 | 5 | 3 | 2 |
| 9 | 9 to 13 | 9 | 6 | 3 | 2 |
| 12 | 12 to 16 | 12 | 9 | 3 | 2 |
| 15 | 15 to 19 | 15 | 10 | 5 | 0 |

The least covered part of a window is 2, at `x = 3` and `x = 4`, so the answer is `15 + 5 − 2 = 18`. Let's check one row minute by minute, because hand counting is where mistakes hide. For `x = 3` the window holds minutes 3, 4, 5, 6 and 7. Minute 3 is in the block `[0, 4)`, minute 5 is in `[5, 6)`, and minutes 4, 6 and 7 are free: 2 covered, 3 new. The code never counts minutes like this; it uses `F`, and `F(8) − F(3) = 5 − 3 = 2` gives the same number with two binary searches.

Look at the row `x = 3`: it is a candidate only because the next block starts at 8, and `8 − 5 = 3`. That start is the moment the window's right end stops gaining free minutes. Here `x = 3` ties with `x = 4`, a block end. That is no accident: to the left of a start `s − D` the covered part stays flat until it reaches a block end or minute 0, so these extra candidates always tie with another one. They cost nothing and make the rule easy to state. The candidate that is really easy to forget is `x = T − D`: when the last gap is shorter than `D`, the best window is the one that ends at the end of the night, and no block end or `x = 0` finds it.

### The covered part of the window, drawn

Here is `inside(x)` for every start from 0 to 15 in the first sample. The stars mark the candidates.

```text
x        0  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15
inside   4  4  3  2  2  3  3  4  4  3  3  3  3  4  5  5
cand     *        *  *     *        *        *        *
```

The values move by at most 1 per step, as promised. The lowest value, 2, sits at `x = 3` and `x = 4`, and both are candidates. Between two neighbouring candidates the line may rise and fall again (from 6 to 9 it climbs to 4 and comes back to 3), but every place where it stops falling and starts rising is a candidate, so no value lower than the candidates' can hide in between. The picture is the whole proof in one line of numbers, and drawing it for a small night is a good way to convince yourself before you code.

### A third wrong turn: fill the biggest gap

A tempting shortcut is to find the longest gap and put the window there. In the first sample the gaps have lengths 1, 2 and 2; putting the window in a gap of 2 gains only 2 minutes, while the window `[3, 8)` spans two gaps and gains 3. The example `T = 12`, `D = 5`, shifts `0 3`, `5 6`, `8 12` shows a bigger difference: the biggest gap gives 10, the right window gives 12. The lesson: the window is longer than a gap, so it can collect several gaps at once, and only the full function `inside(x)` sees that.

## Writing The Solution

The plan in code:

1. Read `n`, `T`, `D` and the shifts.
2. Sort the shifts by start and merge them into blocks. Build the prefix sums `pre`.
3. Build the candidate starts, dropping the ones outside `[0, T − D]`.
4. For each candidate, compute `F(x + D) − F(x)` with two binary searches; keep the smallest.
5. Print `pre[last] + D − least`.

A few details matter in every language:

- **Half-open shifts**: a shift `a b` has length `b − a`. A minute-by-minute mental picture is fine, but never add 1.
- **`F(p)` at a block boundary**: the binary search counts blocks with start `≤ p`; for the last such block, only the part before `p` counts, `min(e, p) − s`, which is 0 when `p == s`.
- **64-bit values**: `x + D` and the prefix sums fit in 32 bits here (`T ≤ 10^9`), but the references use 64-bit types so that `s − D` and `x + D` never overflow in any language.
- **Candidates outside the range** must be dropped: `s − D` can be negative, and `e` can be past `T − D`.
- **Duplicates** among the candidates are harmless; Python uses a set, the others simply evaluate some starts twice.

### Why gluing touching shifts is safe

Two shifts `[0, 4)` and `[4, 6)` cover minutes 0 to 3 and 4 to 5: no minute is shared, and together they are exactly `[0, 6)`. Gluing them gives the same covered minutes and one block fewer. Not gluing them is also correct for the total, but then a candidate `x = 4` (the end of the first block) would look like the start of a gap that does not exist. It would still be evaluated correctly by `F`, so the answer would not change; gluing only makes the candidate list shorter and the picture cleaner.

[[code-tabs]]

## Testing / Reflection

[[visual:guard-dry-run]]

Let's check the answers we expect for a few small cases before trusting the code. These are **sanity checks**: quick cases where we know the answer without any method.

- `D = T`: the extra guard covers the whole night. The answer is `T`.
- One shift that covers the whole night: `T`, whatever `D` is.
- No overlap between gaps and a single gap longer than `D`: the answer is `C + D`.
- All gaps together shorter than `D` and close together: the answer can be `T`.

### A second hand run: the second sample

`T = 10`, `D = 3`, one shift `0 6`. One block `[0, 6)`, booked coverage 6. Candidates: `0`, `T − D = 7`, the block end `6` (it is `≤ 7`); the block start minus 3 is `−3`, dropped.

| x | minutes | F(x + 3) | F(x) | inside |
|---|---|---|---|---|
| 0 | 0 to 2 | 3 | 0 | 3 |
| 6 | 6 to 8 | 6 | 6 | 0 |
| 7 | 7 to 9 | 6 | 6 | 0 |

The least is 0: a window placed fully in the gap. The answer is `6 + 3 − 0 = 9`.

### Testing the code yourself

1. Run the two samples.
2. Write the minute-array brute force and compare it with your code on a few hundred random nights with `T` up to 30, five shifts, and every `D` from 1 to `T`.
3. Include touching shifts, nested shifts and heavily overlapping shifts, and nights where the big gaps are at the very start or the very end.
4. Make one large test with `4 · 10^4` shifts and `T = 10^9`: it checks the speed and that no array of minutes is used.

### How fast is fast enough?

| Method | Work for `n = 4 · 10^4`, `T = 10^9` | Time |
|---|---|---|
| mark minutes, try every start | `T` memory, `T^2` time | never |
| right candidates, merge again each time | about `3 · 10^9` | seconds |
| merge once, prefix sums, binary search | about `8 · 10^4 · 2 · 16` | a few ms |

### Reading the clue in a contest

The story may be about guards, a parking light, a lifeguard's watch or a phone's battery saver. The signs that stay the same: **intervals with overlaps**, a question about the **total covered length**, and **one extra interval** to place. When you see them: merge first, then think about the cost of the extra interval as a function of its start, find where that function can turn, and evaluate only there. The same reasoning answers "place a window of length `D` to cover the most points" and "the best time to open a shop for `D` hours".

### Time and space

The time complexity is **`O(n log n)`**: the sort and merge, then about `2n + 2` candidates, each with two binary searches. The extra space is **`O(n)`** for the blocks and the prefix sums. Nothing depends on `T`.

The re-merging solution is `O(n^2)`, and the minute array is `O(T)` space and worse in time.

### Observations

- **Merge before you measure.** Every question about "how much is covered" is easy on disjoint sorted blocks and painful on raw overlapping intervals.
- **Gain equals length minus overlap.** The extra interval helps by `D − inside(x)`, so we minimise what it overlaps.
- **Piecewise linear functions turn at a few points.** The covered part of a sliding window changes by `−1`, `0` or `+1` per step, and its minimum is at a range end or where the slope rises.
- **Prefix sums plus binary search answer "covered before `p`" in `O(log n)`.** Two of them answer any window.
- **Check the boundaries of the range.** The candidates `0` and `T − D` are easy to forget, and the window must never leave the night.

### Common mistakes

- **Adding lengths without merging**: overlapping minutes are counted twice, and the answer can exceed `T`.
- **Closed intervals**: a shift `a b` covers `b − a` minutes, not `b − a + 1`.
- **Missing candidates**: forgetting `x = T − D` misses the window at the very end of the night, for example `T = 10`, `D = 4` with one shift `0 8`.
- **Letting the window leave the night**: `x` must be in `[0, T − D]`.
- **An array of `T` minutes**: `T` can be `10^9`.
- **Merging again for every candidate**: correct, but `O(n^2)`.

### Edge cases tested

- `D = T`; a single shift covering everything; a single tiny shift.
- Touching shifts, nested shifts, and shifts that overlap a lot.
- Gaps only at the start and the end of the night.
- Many short shifts with small gaps, where the best window spans several gaps.
- `4 · 10^4` shifts with `T = 10^9`.

### Interview follow-ups

- **"Two extra guards instead of one."** The two windows can be placed with a sweep that keeps the best single window to the left of each position; with prefix sums, every candidate pair is `O(1)` after an `O(n)` precomputation.
- **"The extra guard can only start on the hour."** Then the candidates are rounded to the allowed starts, and each candidate becomes the two allowed starts around it.
- **"Each minute has a weight (some hours are more dangerous)."** Then `F` becomes a weighted prefix sum over blocks and gaps, and the same candidates still work as long as the weights are constant between boundaries.
- **"The guard can be split: `D` minutes in total, in up to `g` pieces."** Then every piece should sit inside a gap, so the best plan uses the `g` largest gaps, and the gain is `min(D, sum of the g largest gap lengths)`; a sort of the gaps answers it.
- **"Print the best start, smallest first."** Evaluate the candidates in increasing order and keep the first one with the least `inside`; note that a whole range of starts may tie.

**Reflection: to place one more interval for the largest union, merge the old intervals once, measure any window with prefix sums and binary search, and try only the starts where the covered part of the window can turn.**
