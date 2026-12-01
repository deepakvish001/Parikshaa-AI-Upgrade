## Problem

**Given a sorted list of ration card numbers `c[1..n]`, keep each card number at most 2 times, in the original order, by rewriting the list in place. Print `k`, the number of entries kept, and the first `k` entries.**

```
Input:
9
2041 2041 2041 2055 2055 2063 2063 2063 2063

Output:
6
2041 2041 2055 2055 2063 2063
```

Card 2041 has 3 entries, so 1 is struck off. Card 2055 has exactly 2 and keeps both. Card 2063 has 4, so 2 are struck off. `9 - 1 - 2 = 6` entries stay.

## Understand The Problem

Let's not jump to code. A short statement with the words "in place" in it deserves a slow read, so let's break it into its key parts.

- **The list is sorted.** All the entries of 1 card stand together in 1 block. This is what makes "count the copies so far" easy.
- **At most 2 per card.** A card with 1 entry keeps it. A card with 2 keeps both. A card with 5 keeps 2 and loses 3.
- **The order stays.** The kept entries appear in the same order as in the input. Since the input is sorted, the output is sorted too.
- **In place.** Sunita rewrites the same register from the top. In code: we overwrite the same array, and the answer is its first `k` cells. No second array is needed. **This is the important part**, because writing into the array we are still reading is where the classic bug hides.
- **We print `k` and the first `k` entries.** What is left in the array after position `k` does not matter.

> **Note:** In an interview, "in place" usually means O(1) extra memory, and the interviewer will check what you return: often the new length, with the first `k` cells of the array holding the answer. Ask what the cells after `k` should contain; usually "anything".

The shape of the solution, before we know it:

```
read n and c[1..n] -> compact c in place, keeping each value at most 2 times -> print k and c[1..k]
```

### Questions about the input

- How many entries? **From 1 to 4 · 10^5.** With 1 entry, nothing can be struck off.
- How big is a card number? **From 1 to 10^9.** It fits in an `int`; we use 64-bit variables in C++ and Java anyway, which costs nothing here.
- Sorted? **Yes, non-decreasing:** repeats are next to each other.
- Can a card appear many times? **Yes,** up to all `n` entries can be the same card.

### Questions about the output

- How many lines? **Exactly 2:** `k`, then the `k` numbers. The numbers on the second line are separated by single spaces, so build the line carefully: a space before every number except the first.
- Can `k` be 0? **No.** Every card keeps its first entry, so `k ≥ 1`.
- How big can `k` be? **Up to `n`,** when no card appears 3 times. Then the output is the whole input again, and both are large, so the output must be built in 1 string, not printed number by number.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few examples by hand.

**Example 1:** Sample 1, `2041 2041 2041 2055 2055 2063 2063 2063 2063` → `6`, `2041 2041 2055 2055 2063 2063`.

**Why this example?** It has a card with 3 entries (1 struck off), a card with exactly 2 (none struck off) and a card with 4 (2 struck off), so every kind of block shows up. And a block of exactly 2 right after a block of 3 is the trap for the classic in-place bug, as we will see.

**Example 2:** Sample 2, `15 16 17 18` → `4`, `15 16 17 18`.

**Why this example?** Nothing is struck off. A solution must not damage a list that is already fine.

**Example 3:** Sample 3, `7 7 7 7 7` → `2`, `7 7`.

**Why this example?** 1 card fills the whole list. Almost everything is struck off, and the answer is the smallest it can be for a long list.

**Example 4:** `1 1 1 2 2 3` → `5`, `1 1 2 2 3`.

**Why this example?** It is the smallest list that breaks the "compare with the input 2 places back" bug. A block of 3, then a block of exactly 2.

Let's start from index 0 and do Example 1 by hand, the way Sunita does it with a pencil: read each entry, and keep it unless the card already has 2 kept entries.

- Entry 0, 2041: no entries kept yet. **Keep.** Kept: `2041`.
- Entry 1, 2041: 2041 has 1 kept entry. **Keep.** Kept: `2041 2041`.
- Entry 2, 2041: 2041 already has 2. **Strike off.**
- Entry 3, 2055: 0 kept. **Keep.** Kept: `2041 2041 2055`.
- Entry 4, 2055: 1 kept. **Keep.**
- Entry 5, 2063: 0 kept. **Keep.**
- Entry 6, 2063: 1 kept. **Keep.** Kept: `2041 2041 2055 2055 2063 2063`.
- Entry 7, 2063: 2 kept. **Strike off.**
- Entry 8, 2063: 2 kept. **Strike off.**

6 entries kept. How did we know "2041 already has 2"? Because the list is sorted, the kept copies of 2041 are the last kept entries. We only had to look at the end of the kept list.

Observations:

- **The kept list is also sorted.** It is a part of a sorted list, taken in order.
- **So the copies of a card in the kept list are at its end** while we are reading that card.
- **"The card already has 2 kept copies" means: the kept entry 2 places from the end is this card.** If the last-but-one kept entry equals `c[i]`, then the last one does too (they are in sorted order, between equal values), so there are 2.
- **We never need to look further back than 2 places.** That is why `O(1)` extra memory is enough.

### Brute force

The plain idea follows the words "strike off": walk the list, and when an entry is a third copy, remove it, closing the gap.

```
i = 2
while i < size:
    if c[i] == c[i - 2]: erase c[i], shifting everything after it 1 place left
    else: i += 1
```

Here `c[i - 2]` is safe to use, because nothing before `i` ever changes: erasing only shifts the part after `i`. It is correct: after the erase, `c[i]` is the next entry and is checked against the same 2 kept entries.

How slow is it? 1 erase shifts all later entries, up to `n` moves. If almost every entry is struck off, as in `7 7 7 ... 7`, there are about `n` erases near the front, each shifting about `n` entries: about `n^2 / 2` moves. For `n = 4 · 10^5` that is `8 · 10^10` moves. Even with the fast memory copy behind `vector::erase`, our C++ version takes about 20 seconds against a 1 second limit.

It is not only the all-equal list that hurts. On a random sorted list of 2 · 10^5 card numbers from 1 to 300, about 2 · 10^5 - 600 entries are struck off, most of them early, and each erase still shifts most of the list: the same quadratic cost. Only lists where almost nothing is struck off are fast for the erase loop, which is why a solution that "works on the samples" can still fail the hidden tests.

Where is the waste? Each kept entry is moved again and again, once for every erase before it. But each kept entry has exactly 1 final place. If we put it there directly, every entry moves at most once.

### Optimal

Use **2 pointers moving the same way**:

- the fast pointer `i` reads every entry, 1 by 1;
- the slow pointer `w` is the next free line of the rewritten register. The cells `c[0..w-1]` are the kept entries so far.

For each `i`:

```
if w < 2 or c[i] != c[w - 2]:
    c[w] = c[i]
    w += 1
```

The first 2 entries are always kept (`w < 2`). After that, `c[i]` is kept unless the kept entry 2 places back, `c[w - 2]`, is the same card. At the end, `k = w`.

**Why is it correct?** We keep an invariant: before each step, `c[0..w-1]` is exactly the answer for the entries `c[0..i-1]` read so far, that is, each of their cards kept at most 2 times, in order. Look at the new entry `x = c[i]`:

- If `w < 2`, fewer than 2 entries are kept in all, so `x` has fewer than 2 kept copies: keep it.
- If `c[w - 2] != x`: the kept list is sorted and ends with at most 1 copy of `x` (if `c[w - 2]` and `c[w - 1]` were both `x`, the first test would have been equal). Keep it.
- If `c[w - 2] == x`: then `c[w - 1]` is between `c[w - 2]` and `x` in sorted order, so it is `x` too. 2 copies are already kept: strike `x` off.

In each case the invariant holds after the step.

**Why is writing into the same array safe?** `w ≤ i` always, because `w` grows by at most 1 when `i` grows by 1. So `c[w] = c[i]` writes into a cell that was already read (or into `c[i]` itself). Nothing we still need to read is destroyed. And the comparison uses `c[w - 2]`, a cell of the **kept** part, which holds exactly what we want to compare with.

**A picture with 2 fingers.** Put your right finger on the entry you are reading and your left finger on the first free line. Both start at the top. The right finger moves down 1 line every step, always. The left finger moves only when an entry is kept, and then the entry under the right finger is copied to the line under the left finger. So the gap between the fingers is exactly the number of entries struck off so far. Before the first strike-off the 2 fingers are on the same line and each entry is copied onto itself, which changes nothing; after it, every kept entry slides up by the number of strike-offs above it.

Let's walk Example 1, 0-based:

| i | c[i] | w before | c[w - 2] | action | w after |
|---|---|---|---|---|---|
| 0 | 2041 | 0 | - | keep (w < 2) | 1 |
| 1 | 2041 | 1 | - | keep (w < 2) | 2 |
| 2 | 2041 | 2 | 2041 | strike off | 2 |
| 3 | 2055 | 2 | 2041 | keep, c[2] = 2055 | 3 |
| 4 | 2055 | 3 | 2041 | keep, c[3] = 2055 | 4 |
| 5 | 2063 | 4 | 2055 | keep, c[4] = 2063 | 5 |
| 6 | 2063 | 5 | 2055 | keep, c[5] = 2063 | 6 |
| 7 | 2063 | 6 | 2063 | strike off | 6 |
| 8 | 2063 | 6 | 2063 | strike off | 6 |

`k = 6`, and `c[0..5] = 2041 2041 2055 2055 2063 2063`. At step 3 the 2055 is written over the third 2041, which is exactly the cell that was struck off.

Now Example 4, `1 1 1 2 2 3`, with the correct rule:

- `i = 0, 1`: keep, `w = 2`, kept `1 1`.
- `i = 2`: `c[w - 2] = c[0] = 1` equals 1: strike off, `w` stays 2.
- `i = 3`: `c[0] = 1`, not 2: keep, `c[2] = 2`, `w = 3`.
- `i = 4`: `c[w - 2] = c[1] = 1`, not 2: keep, `c[3] = 2`, `w = 4`.
- `i = 5`: `c[2] = 2`, not 3: keep, `c[4] = 3`, `w = 5`.

The answer is `5` and `1 1 2 2 3`. At `i = 4` the rule looked at `c[1]`, a kept 1, and correctly saw that the card 2 had only 1 kept copy so far.

And Example 3, `7 7 7 7 7`: the first 2 are kept for free (`w < 2`), and for `i = 2, 3, 4` the test `c[0] = 7` equals 7 every time, so all 3 are struck off and `w` stays at 2. The rule does not care how long a block is; once 2 copies are written, the rest of the block is skipped in 1 comparison each.

**A wrong turn first.** The brute force compared with `c[i - 2]`, so it is natural to keep that test and just add the write pointer: keep `c[i]` if `i < 2` or `c[i] != c[i - 2]`, then `c[w] = c[i]`. Let's run it on Example 4, `1 1 1 2 2 3`:

- `i = 0, 1`: keep, `w = 2`.
- `i = 2`: `c[2] = 1`, `c[0] = 1`: strike off.
- `i = 3`: `c[3] = 2`, `c[1] = 1`: keep, **`c[2] = 2`**, `w = 3`.
- `i = 4`: `c[4] = 2`, and `c[2]`... is now 2, not the original 1. Equal: strike off.
- `i = 5`: `c[5] = 3`, `c[3] = 2`: keep, `c[3] = 3`, `w = 4`.

It prints `4` and `1 1 2 3`. **But this gives the wrong answer!** The answer is `5` and `1 1 2 2 3`. The second 2 was struck off, because `c[2]` had been overwritten by the first 2 a moment before. In the erase version `c[i - 2]` was safe, because erasing never touched the part before `i`; in the 2-pointer version the part before `i` is exactly where we write. **Lesson: when you read and write the same array, decide which part each index means. Compare with the written part (`c[w - 2]`), never with an input cell that may already be overwritten.**

**A second wrong turn.** The plain "remove duplicates" from earlier stages compares with the last kept entry, `c[w - 1]`. Using it here keeps each card once: on Example 1 it prints `3` and `2041 2055 2063`. **But this gives the wrong answer!** And comparing with `c[w - 3]` keeps up to 3 copies: on Example 1 it keeps 3 of 2041 and 3 of 2063. **Lesson: the distance back is exactly the number of copies allowed. For "at most `m` copies", compare with `c[w - m]`, and keep the first `m` entries for free (`w < m`).**

**Complexity boxes.** The brute force is `O(n^2)` moves. Could sorting help? The list is already sorted. Could a hash map help? A map from card to count works in `O(n)`, but it needs `O(n)` extra memory and ignores the sorted order. Could we do it in 1 pass with `O(1)` memory? Yes: that is the 2-pointer loop, each entry read once and written at most once.

**Why not just use a second array?** Copying the kept entries into a new list is just as correct, and in Python or JavaScript it is often the first thing people write. It costs `O(n)` extra memory, which is fine for this problem's limits. The in-place version matters when the data is huge, when an interviewer asks for `O(1)` extra memory, or when the array belongs to a caller who expects it to be changed. The good news is that the 2 versions are the same loop: with a second array `out`, the test is `len(out) < 2 or c[i] != out[-2]`, and `out` plays the role of `c[0..w-1]`. Write that version first if it helps, then notice that `out` can live inside `c`.

> **Note:** The slow/fast pointer pattern is always the same: `i` reads every element, `w` points to the next free slot, and a condition decides whether `c[i]` is copied to `c[w]`. Only the condition changes: "not zero" for moving zeros, "not equal to `c[w - 1]`" for removing duplicates, "not equal to `c[w - 2]`" here.

## Writing The Solution

Sanity checks first:

- Does `w` start at 0, and `i` run over every entry?
- Is the test `w < 2 || c[i] != c[w - 2]`, with `w < 2` first, so `c[w - 2]` is never read at a negative index?
- Is the comparison with `c[w - 2]` (written part), not `c[i - 2]` (input)?
- Is `c[w] = c[i]` done before `w` grows?
- Is `k = w` printed, followed by exactly `c[0..w-1]`?
- Is the output built in 1 string? It can be 7 · 10^4 numbers of 10 digits, about 770 KB.

**C++.**

```cpp
int w = 0;
for (int i = 0; i < n; i++) {
    if (w < 2 || c[i] != c[w - 2]) {
        c[w] = c[i];
        w++;
    }
}
string out = to_string(w) + "\n";
for (int i = 0; i < w; i++) {
    if (i) out += ' ';
    out += to_string(c[i]);
}
out += '\n';
cout << out;
```

The `||` stops at `w < 2` when it is true, so `c[w - 2]` with `w = 0` or `1` is never evaluated. If you swap the 2 tests, `c[-2]` is undefined behaviour in C++: it may crash, or quietly compare with garbage.

**Java.**

```java
int w = 0;
for (int i = 0; i < n; i++) {
    if (w < 2 || c[i] != c[w - 2]) {
        c[w] = c[i];
        w++;
    }
}
StringBuilder out = new StringBuilder();
out.append(w).append('\n');
for (int i = 0; i < w; i++) {
    if (i > 0) out.append(' ');
    out.append(c[i]);
}
out.append('\n');
System.out.print(out);
```

In Java, swapping the tests would throw `ArrayIndexOutOfBoundsException` at `c[-2]` instead of reading garbage. `c` is a `long[]`, so `!=` compares the values. Beware if you ever use `Long[]` or a `List<Long>`: `!=` on boxed `Long` objects compares references and is wrong for values above 127.

**About the input and output size.** The largest tests have 4 · 10^5 entries, about 800 KB of input. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java the `In` class, and both build the output in 1 string, because printing 7 · 10^4 numbers one by one with `System.out.print` is slow.

**Test it against the brute force.** A stress script that makes sorted lists of up to 10 entries from only 3 or 4 different card numbers, so that long blocks are common, and compares with a simple counting solution, finds the `c[i - 2]` bug almost at once: it only needs a block of 3 or more followed by a block of exactly 2. That is also why the hidden tests have many such patterns on purpose.

**A word on Python.** The Python reference also works in place on the list `c` and prints `c[:w]`. Slicing makes a copy, but only once, at the end. Building the output with `" ".join(map(str, ...))` and 1 `sys.stdout.write` is much faster than calling `print` in a loop.

[[code-tabs]]

All 5 programs run the same loop. The C version builds the output with `sprintf` into 1 buffer and writes it with `fwrite`. The JavaScript version works on the array of numbers in place and prints `c.slice(0, w).join(" ")`.

## Testing / Reflection

Let's run the code on Sample 1. We watch the fast pointer `i` read each entry and the slow pointer `w` write the kept ones from the top.

[[visual:at-most-twice-dry-run]]

6 keeps and 3 strike-offs; `w` ends at 6 and the first 6 cells are the rewritten register.

**Time complexity:** each entry is read once and written at most once, so `O(n)`. For `n = 4 · 10^5` that is under 10^6 simple steps, against about `8 · 10^10` moves for the erase loop.

**Space complexity:** `O(1)` extra: 2 indexes. The list itself is `O(n)` and is reused for the answer.

Interesting observations:

- **In-place compaction is a read pointer and a write pointer.** The write pointer never passes the read pointer, so nothing unread is overwritten.
- **Sorted order turns "how many copies so far?" into "look 2 back".** On an unsorted list you would need a map of counts.
- **The number of copies is the look-back distance.** At most 1: `c[w - 1]`. At most 2: `c[w - 2]`. At most `m`: `c[w - m]`.
- **Erasing in a loop is quadratic.** Every erase shifts the tail; building the answer directly avoids all those moves.
- **The first `m` entries are always safe.** A card cannot have `m` kept copies before `m` entries are kept at all, which is why the test starts with `w < m`.
- **The struck-off cells are recycled.** The next kept entry lands in the first cell freed, so the kept part stays contiguous.

How we tested it:

- A counting brute force checked every small test.
- Blocks of 3 or more followed by blocks of exactly 2 catch comparing with the input `c[i - 2]`.
- Samples and random tests with blocks of 2 catch keeping only 1 copy; blocks of 3 and 4 catch keeping 3.
- Lists where nothing is struck off (all distinct, every card exactly twice) check that a good list is left alone, and give the largest output.
- 4 · 10^5 entries of 1 card catch the erase loop.
- Card numbers up to 10^9 check the range.

Common mistakes:

- Comparing with `c[i - 2]` after the front of the array has been overwritten.
- Comparing with `c[w - 1]` (keeps 1) or `c[w - 3]` (keeps 3).
- Testing `c[i] != c[w - 2]` before `w < 2`.
- Printing the whole array instead of the first `w` cells.
- Erasing from a vector or list in a loop.
- Forgetting that `k` can be `n`: the output buffer must have room for the whole list.

Related problems in this chapter: `remove-repeat-tokens` (the same pattern with at most 1 copy), `move-zeros-keep-order` (the same read and write pointers with the condition "not zero") and `pair-difference-count` (another use of runs of equal values in a sorted list).

Interview follow-ups:

- **What if each card may appear at most `m` times?** Keep `c[i]` if `w < m` or `c[i] != c[w - m]`. The proof is the same: if the kept entry `m` places back is `x`, so are all `m` after it.
- **What if the list is not sorted, and the order must stay?** The "look back" trick fails, because copies are not together. Use a hash map of counts: keep `c[i]` while its count is below 2. `O(n)` time, `O(n)` memory.
- **What if you must also report which entries were struck off?** Write them to a second list as you skip them, or note `i` each time the `else` branch runs.
- **What if the list is a linked list?** The same rule works with a "last kept" pointer: keep 2 references to the last 2 kept nodes, and unlink a node when the older one equals it.
- **What if the entries arrive as a stream and you cannot store them?** Print each kept entry at once and remember only the last 2 printed values. The test is the same, `printed < 2 or x != secondLast`, and the memory is `O(1)`.
- **What if the rule changes per card, for example 3 collections for large families?** Then the look-back distance depends on the card; use a run counter instead: count the current run length and keep while it is below that card's limit.

**Revision card:** fast `i` reads, slow `w` writes; keep `c[i]` if `w < 2` or `c[i] != c[w - 2]`; `c[w++] = c[i]`; `k = w`; `O(n)` time, `O(1)` extra; compare with the written part, never the input `c[i - 2]`.

**When you read and write the same array, compare with what you have written, not with what was there before.**
