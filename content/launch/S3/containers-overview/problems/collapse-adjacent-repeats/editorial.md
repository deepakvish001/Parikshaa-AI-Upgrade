## Problem

**A row of `n` colour codes is given. Collapse every block of equal neighbours into 1 colour, and print the block colours on 1 line and the block lengths on the next.**

```
Input:
10
4 4 4 7 7 1 4 4 9 9

Output:
4 7 1 4 9
3 2 1 2 2
```

The row starts with 3 stitches of colour 4, so the first block is colour 4 with length 3. Then 2 of colour 7, then 1 of colour 1. Then colour 4 comes back: it is not next to the first block, so it is a new block of length 2. Last come 2 stitches of colour 9.

## Understand The Problem

This way of writing a row is called **run-length encoding**. It is one of the oldest ways to make data shorter: instead of "4 4 4", write "4, 3 times". Fax machines and some image formats use it. The idea is simple, but 2 small details decide whether the answer is right.

> **Note:** In an interview, ask: "Do only neighbouring repeats merge, or every repeat?" Here only neighbours merge. A colour that comes back later starts a new block. Many wrong answers come from mixing these 2 up.

Break the statement into parts:

- **A block is a maximal stretch of equal neighbours.** It starts where the colour changes and ends just before the next change.
- **Every stitch is in exactly 1 block.** So the block lengths add up to `n`.
- **A colour can come back.** Each time it comes back after a different colour, it is a new block.
- **We print 2 lines.** First all the block colours, then all the block lengths, in the same order.

The shape of the solution, before we know it:

```
blocks = empty list of (colour, length)
for each stitch, left to right:
    grow the last block, or start a new one
print the colours, then the lengths
```

### Questions about the input

- How many stitches? **From 1 to 2 · 10^5.**
- Which colours? **From 1 to 99.** Small numbers, but that does not matter for the method.
- Can the whole row be 1 colour? **Yes.** Then there is 1 block of length `n`.

### Questions about the output

- How many numbers per line? **The number of blocks, the same on both lines.** It is at least 1 and at most `n`.
- Is the answer unique? **Yes.** The blocks are fixed by where the colour changes.
- How long can the output be? **Up to 2 · 10^5 numbers per line,** when no 2 neighbours share a colour. We build each line in 1 string.

Why do we need to keep the blocks at all? Because of the output format. All the colours come first, on line 1, and all the lengths come after, on line 2. We cannot print the first length until we have printed every colour. So we must hold every block until the walk is over, and only then print the 2 lines.

So the task is a single walk with a small list on the side. The question is how to keep that list so that every step is O(1) and no block is lost.

## Coming Up With The Solution

Let's encode a few rows by hand.

**Example 1:** `4 4 4 7 7 1 4 4 9 9` → colours `4 7 1 4 9`, lengths `3 2 1 2 2`.

**Why this example?** Colour 4 appears in 2 blocks with other colours between them. A solution that merges all the 4s into 1 block fails here. It also ends with a block of length 2, so a solution that loses the last block fails too.

**Example 2:** `6 6 6 6 6` → colours `6`, lengths `5`.

**Why this example?** The whole row is 1 block. The colour never changes, not even once. A solution that saves a block only when the colour changes saves nothing at all here.

**Example 3:** `1 2 1 2 1 2` → colours `1 2 1 2 1 2`, lengths `1 1 1 1 1 1`.

**Why this example?** Every stitch is its own block. The output is as long as it can be, and the first line is the row itself. It is also the case where "remove all repeats" gives `1 2` instead of 6 blocks.

What did we do by hand each time? We walked from left to right and kept our eye on 1 thing: the block we were building. For each new stitch we asked 1 question: **is it the same colour as that block?** If yes, the block got 1 longer. If no, we closed the block and started a new one with length 1.

Observations:

- Only the **last** block can still grow. Every block before it is finished for good.
- Each stitch does exactly 1 of 2 things: it grows the last block, or it starts a new one.
- So the list of blocks only ever changes at its end: the last item gets bigger, or a new item is added after it.

That last point picks the container: something that is fast at its end.

### Brute force

The most direct code stands at the start of each block and walks right until the colour changes:

```
i = 0
while i < n:
    j = i
    while j < n and row[j] == row[i]:
        j += 1
    write colour row[i] with length j - i
    i = j          # jump to the first stitch of the next block
```

This is correct. The inner loop finds where the block ends, `j − i` is its length, and `i = j` jumps to the next block. It is not even slow: `i` jumps over each block, and `j` only moves forward, so the total work is O(n).

So what is wrong with it? Nothing, but it has 2 loops and 2 places where a small slip breaks it. Write `i++` instead of `i = j` and the same block is reported again from its second stitch. Forget the `j < n` check and the inner loop reads past the end of the row on the last block. The 1-loop version below has only 1 index and 2 short cases. That is why we prefer it, and it is also the version that fits the container of this chapter.

> **Note:** "Brute force" here does not mean slow. It means the most direct way to say what the problem says. We use it to check the other solution on small tests, so any difference points to a bug.

### Optimal

We keep the blocks in a list of pairs `(colour, length)`. For each stitch we look only at the last pair.

**C++: a `vector` of `pair`s.**

```cpp
vector<pair<int, int>> runs;               // (colour, length)
for (int i = 0; i < n; i++) {
    int v = row[i];
    if (!runs.empty() && runs.back().first == v)
        runs.back().second++;              // same colour: the last block grows
    else
        runs.push_back({v, 1});            // new colour: a new block of length 1
}
```

`runs.back()` is a reference to the last pair, so `runs.back().second++` changes the pair inside the vector, not a copy. `push_back` adds a new pair at the end in amortised O(1). Both operations touch only the end of the vector, which is exactly where a vector is fast.

The `!runs.empty()` check comes first, and it matters. On the first stitch the vector is empty, and `back()` on an empty vector is undefined behaviour: it reads memory that is not a pair at all. Because `&&` stops at the first false part, `back()` is never called on an empty vector.

**Java: an `ArrayList` of `int[2]`.**

```java
ArrayList<int[]> runs = new ArrayList<>();
for (int i = 0; i < n; i++) {
    int v = row[i];
    if (!runs.isEmpty() && runs.get(runs.size() - 1)[0] == v)
        runs.get(runs.size() - 1)[1]++;
    else
        runs.add(new int[] {v, 1});
}
```

Java has no pair, and here a `record` is not the best fit. A record's fields are final: once you make `new Run(4, 1)`, its length stays 1 forever. To grow it, you would build a new record and put it in place with `runs.set(last, new Run(v, old.length() + 1))`, a new object for every stitch. A 2-slot `int[]` can be changed in place, so `[1]++` is all we need. `get(size() − 1)` is the last item in O(1), and `add` appends in amortised O(1), just like the C++ version.

Let's check Example 1 step by step. 4: the list is empty, so add (4, 1). 4: same, (4, 2). 4: same, (4, 3). 7: different, add (7, 1). 7: (7, 2). 1: add (1, 1). 4: the last pair is (1, 1), different, so add (4, 1). 4: (4, 2). 9: add (9, 1). 9: (9, 2). The list is (4, 3), (7, 2), (1, 1), (4, 2), (9, 2). The colours are `4 7 1 4 9`, and the lengths are `3 2 1 2 2`.

Notice the step at the seventh stitch. Colour 4 was seen before, but we only compared it with the **last** block, which had colour 1. That is exactly what "neighbours only" means.

Now the tempting wrong turn. Some people read "collapse the repeats" and think of removing duplicates, for example with a `set` or a "seen" array:

```
for each stitch v:
    if v not seen: remember v in order, seen[v] = true
    total[v] += 1
print the remembered colours and their totals
```

**But this gives the wrong answer!** In Example 1 it prints `4 7 1 9` with `5 2 1 2`. The 2 blocks of colour 4 have been merged into 1 block of length 5, even though a 7 and a 1 stand between them. The problem asked about neighbours. A "seen" array remembers every colour ever met, which is a different question. In Example 3 the mistake is even bigger: 6 blocks turn into 2.

The second trap is quieter. Many people keep the block being built in 2 variables, `cur` and `count`, and save it to the list only when a different colour arrives:

```cpp
if (v == cur) count++;
else {
    if (count > 0) runs.push_back({cur, count});   // save the finished block
    cur = v; count = 1;
}
```

Every block is saved when the next block starts. But the last block has no next block. When the loop ends, it is still sitting in `cur` and `count`, and it is never written. In Example 1 this prints `4 7 1 4` and `3 2 1 2`: the 9s are gone. In Example 2 it prints 2 empty lines. The usual fix is 1 extra `push_back` after the loop. Our version avoids the problem entirely: the block being built already lives in the list, as its last pair, from the moment it starts.

> **Note:** Whenever you save a group "when the next group begins", ask: who saves the last group? Either add the save after the loop, or keep the open group inside the container from the start, as we do here.

Why not a `deque` or a linked list? A deque is fast at both ends, but we only ever use 1 end, so it brings nothing extra and is a little slower than a vector. A linked list would make 1 node object per block and spread them around memory. A vector keeps all the pairs in 1 block, and printing them at the end is 1 fast walk from left to right.

**Memory.** A `vector<pair<int, int>>` stores each pair as 8 bytes, side by side in 1 block. An `ArrayList<int[]>` stores 1 reference per block, and each `int[2]` is a small object of about 24 bytes on the heap. With at most 2 · 10^5 blocks, both use only a few megabytes. If memory were tight, 2 plain `int` arrays, 1 for colours and 1 for lengths, would be the smallest choice, and that is what the C reference does.

**Printing.** At the end we walk the list once for each line. In C++ a for-each loop with a structured binding names both fields: `for (const auto& [value, count] : runs)`. The `&` means no pair is copied. In Java, `for (int[] run : runs)` gives each `int[2]` in turn, and `run[0]` and `run[1]` are its colour and length. Each loop adds to a string, and the 2 strings are printed once.

## Writing The Solution

Check these points before you write the code:

- Is the list checked for **empty** before you read its last item?
- Do you compare the new colour with the **last block only**, never with older blocks?
- Does a new colour start a block of length **1**, not 0?
- After the loop, is the last block in the list? With the list-of-pairs method it always is.
- Do you print 2 lines, colours first, lengths second, with the same number of numbers?

[[code-tabs]]

The C++ and Java code match line by line: 1 loop, 1 check of the last block, grow or add. Both read the input by hand, because up to 2 · 10^5 numbers come in, and both build each output line in 1 string. C keeps 2 parallel arrays, `val` and `cnt`, and a block counter `r`; the last block is `val[r − 1]`. JavaScript and Python keep a list of 2-item lists, so the last block's length can be changed in place with `runs[runs.length − 1][1]++` or `runs[-1][1] += 1`.

## Testing / Reflection

Let's run the Python reference on the row `2 2 5 5 5 2`. Watch the list of blocks: either its last pair grows, or a new pair appears.

[[visual:knitting-dry-run]]

The first 2 starts block 1. The second 2 grows it to length 2. The 5 starts block 2, and the next 2 fives grow it to length 3. The last 2 is compared only with the last block, colour 5, so it starts block 3 with length 1, even though colour 2 was already used in block 1. The output is `2 5 2` and `2 3 1`.

Compare this with the 2-variable version on the same row. It would save (2, 2) when the first 5 arrives and (5, 3) when the last 2 arrives. Then the loop ends with (2, 1) still in `cur` and `count`, and the output would be `2 5` and `2 3`. The lengths add up to 5, not 6, and that missing 1 is the lost block.

**Time complexity:** O(n). Each stitch does 1 comparison and 1 change at the end of the list, both O(1).

**Space complexity:** O(r) for the `r` blocks, at most O(n), plus the output.

Interesting observations:

- **The open block lives in the list.** That 1 choice removes the "lost last block" bug for good.
- **A vector used only at its end is the right tool.** We never insert in the middle or look at old blocks.
- **The lengths add up to n.** That is a free check: if they do not, a block was lost or counted twice.

How we tested it:

- The brute force, which walks each block with a second loop, checked every small test. With only 3 colours, colours come back often.
- Edge tests where the first block or the last block has length 1, where a colour comes back at the end, and where the whole row is 1 block.
- A large test of 2 · 10^5 stitches with alternating colours, the longest possible output. Another has 1 long block filling the second half, so losing the last block loses half the row.

Common mistakes:

- Merging all equal colours instead of only neighbours.
- Losing the last block.
- Calling `back()` or `get(size() − 1)` on an empty list.
- Starting a new block with length 0.

Related problems in this chapter: `drop-the-negatives` (another single walk that builds a new list at its end) and `erase-while-walking` (where changing a container during a walk needs care with iterators).

Interview follow-ups:

- **What if only the first line is needed?** C++ has a library call for that: `std::unique(row.begin(), row.end())` moves the first item of each block of equal neighbours to the front and returns an iterator to the new end. Then `row.erase(newEnd, row.end())` removes the rest. It does not give the lengths, which is why we wrote our own loop.
- **What if we must turn the 2 lines back into the row?** For each block, append its colour `length` times. The total work is the size of the row, O(n).
- **What if the format were 1 block per line, `colour length`?** Then we would not need the list at all. Keep only the open block in 2 variables, print it when the colour changes, and print the last one after the loop. That is O(1) extra memory, but now the "who saves the last block?" question is back, and the answer must be written by hand.
- **What if we want the longest block?** After building the list, 1 pass over the lengths finds the largest. Or keep the best length while building, and skip the extra pass.
- **What if the row is a word, like "aaabcc"?** The same loop works on characters and gives `a3b1c2`. That short form is only shorter when blocks are long, which is why run-length encoding suits pictures with big areas of 1 colour.

**Revision card:** vector of pairs (colour, length); per item: same as `back().first` → `back().second++`, else `push_back({v, 1})`; check empty first; O(n). Neighbours only, and keep the open block in the list so the last one is never lost.

**Let the container hold the block you are still building. Then every block, including the last, is already in the list when the walk ends.**
