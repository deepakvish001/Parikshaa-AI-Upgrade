## Problem

**Each of `n` children wrote a note: their height `h[i]` and `k[i]`, how many children in front of them in the line were at least as tall. Rebuild the line and print the child numbers from front to back.**

```
Input:
6
1520 1
1380 4
1610 0
1450 2
1610 1
1450 0

Output:
6 3 4 1 2 5
```

The line is `1450, 1610, 1450, 1520, 1380, 1610` from the front. Check child 4 (1450, count 2): in front stand child 6 (1450, the same height, so it counts) and child 3 (1610). Check child 2 (1380, count 4): it is the shortest, so all 4 children in front count. Check child 5 (1610, count 1): only child 3 in front is at least as tall.

## Understand The Problem

Let's not jump to code. The notes are a clever kind of clue, so let's be exact about what each one says.

- **The note of child `i`** is a pair `(h[i], k[i])`.
- **`k[i]` counts the children in front who are taller or equally tall.** Shorter children in front are **not** counted. Children behind are never counted.
- **The same height counts.** 2 children of height 1500, one behind the other: the one behind counts the one in front.
- **The notes are true.** They come from a real line, so we never have to say "impossible".
- **The output** is the child numbers, 1-based, from front to back.

Here is Sample 1 as the real line, with each child's note:

| place | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| child | 6 | 3 | 4 | 1 | 2 | 5 |
| height | 1450 | 1610 | 1450 | 1520 | 1380 | 1610 |
| count | 0 | 0 | 2 | 1 | 4 | 1 |

Read the counts again: child 1 (1520) has 4 children in front, but only child 3 (1610) is at least as tall, so its count is 1. A count is not a position.

> **Note:** In an interview, ask "does the same height count?" first. If only strictly taller children counted, equal heights would have to be handled in the opposite order, and code written for one rule fails the other.

The shape of the solution, before we know it:

```
read the n notes -> put the children in a clever order -> place each one -> print the line
```

### Questions about the input

- How many children? **From 1 to 2000.** Small: O(n^2) is fine, O(n^3) is borderline, n! is hopeless.
- How tall? **From 1 to 3000 millimetres.** Many children can share a height.
- How big is a count? **From 0 to `n - 1`.** The child at the front always has count 0, but other children can have count 0 too.
- Can 2 children write the same note? **No.** And this is automatic: of 2 children with the same height, the one behind counts the one in front, so their counts differ.
- Are the notes in line order? **No.** Child numbers are given in any order.

### Questions about the output

- Is there always an answer? **Yes,** the notes come from a real line.
- Can 2 different lines match the notes? **No.** We will prove the line is unique, which is why the checker compares exactly.
- Any overflow? **No.** All numbers are small.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's play with a few small sets of notes.

**Example 1:** Sample 1 → `6 3 4 1 2 5`.

**Why this example?** It has 2 pairs of equal heights (1610 twice and 1450 twice), a child with count 0 who is not at the front (child 3), and the shortest child, whose count counts everyone in front.

**Example 2:** 3 children, all 1500 tall, counts `2, 0, 1` → `2 3 1`.

**Why this example?** With equal heights only, every count is just "how many stand in front", so the counts are the positions. It shows that equal heights count each other.

**Example 3:** child 1 `(1610, 0)`, child 2 `(1380, 2)`, child 3 `(1450, 0)` → `3 1 2`.

**Why this example?** 2 children have count 0. Which one stands first? The shorter one, child 3: if child 1 (1610) stood in front of child 3, child 3 would count them.

**Example 4:** child 1 `(1800, 1)`, child 2 `(1600, 1)`, child 3 `(1900, 0)`, child 4 `(1600, 0)` → `4 2 3 1`.

**Why this example?** 2 children of height 1600 stand **in front of** taller children. Their order among themselves is fixed by their counts, and a greedy that handles equal heights in the wrong order breaks here.

Let's think about Example 1 from the tallest child down. Who is easy to place? The tallest children, 1610. Their counts only see each other, because nobody else is at least 1610 tall. Child 3 has count 0 and child 5 has count 1, so among the tall ones: `3, 5`.

Now child 1, 1520 tall, count 1. The children already placed (3 and 5) are taller, so all of them count for child 1. Child 1 must have exactly 1 of them in front: it goes between them, `3, 1, 5`. And here is the key point: **everyone we place later is shorter than 1520** (or the same height with a larger count), so wherever they stand, **child 1 will never count them.** Its note stays true.

Then child 6 (1450, count 0): the placed children are all taller, so it goes to the front: `6, 3, 1, 5`. Then child 4 (1450, count 2): the placed children are all at least 1450 tall (child 6 has the same height and counts), so it goes after 2 of them: `6, 3, 4, 1, 5`. Last, child 2 (1380, count 4): after 4 of the 5 placed children: `6, 3, 4, 1, 2, 5`. That is the answer.

Observations:

- **A child's count only depends on the taller or equal children.** Shorter children are invisible to it.
- **So placing the tall ones first is safe.** Later, shorter arrivals can stand anywhere, even in front, without changing the counts of the tall ones.
- **When a child is placed, everyone already in the line counts for it.** So its count is exactly its index among the children placed so far.
- **Among equal heights, the smaller count goes first.** A child with the same height but a larger count must stand behind.

### Tempting wrong greedies

The lesson says: always try to break a greedy before you trust it. Here are 3 natural ones.

**Wrong greedy 1: shortest first, insert at index `k`.** It is the same idea mirrored, and it feels just as reasonable. On Example 3: the shortest is child 2 `(1380, 2)`, inserted into an empty line: `2`. Next child 3 `(1450, 0)` at index 0: `3, 2`. Next child 1 `(1610, 0)` at index 0: `1, 3, 2`. **But this gives the wrong answer!** Child 3 now has child 1 (1610) in front, so its count would be 1, not 0. The answer is `3 1 2`. The problem: a taller child inserted later **changes the counts** of the shorter children already placed. **Lesson: place first the people whose notes cannot be disturbed by those who come later.**

**Wrong greedy 2: sort by the count.** "Fewer people in front means nearer the front": sort by count, then by height, and print. Take the line `1610, 1380, 1700`. The counts are `0, 1, 0`. Sorting by count gives `1610, 1700, 1380`. **But this gives the wrong answer!** The child of 1380 has count 1 and really stands in the middle, in front of the child of 1700 with count 0. A count says nothing about the people who are shorter. **Lesson: a count is relative to a group (here, the tall ones), so compare it only inside that group.**

**Wrong greedy 3: tallest first, but equal heights with the larger count first.** On Example 4: place child 3 (1900): `3`. Child 1 (1800, count 1): `3, 1`. Now the 2 children of 1600: if child 2 (count 1) goes first, it goes to index 1: `3, 2, 1`. Then child 4 (count 0) to index 0: `4, 3, 2, 1`. **But this gives the wrong answer!** Child 2 now has child 4 and child 3 in front, both at least 1600 tall: count 2, not 1. The count of child 2 includes child 4, who was not in the line yet when child 2 was placed. **Lesson: when you place someone at index `k`, every person they count must already be in the line.**

### Brute force

The plain idea: try every order of the `n` children, and for each order check every note by counting the taller or equal children in front.

```
for each order of the n children:
    ok = true
    for each place j:
        front = number of places t < j with height[t] >= height[j]
        if front != count of child at j: ok = false
    if ok: print the order, stop
```

It is correct, because it checks exactly what the notes say, and the right line is one of the orders. It is also hopeless: there are `n!` orders. For 13 children that is already about `6 · 10^9` orders, each checked in O(n^2). For 2000 children the number of orders has thousands of digits. Our C++ version with `next_permutation` gives up on any test with more than about 12 children.

Where is the waste? Almost every order fails at an early place. We need to **build** the line, not search for it, and the observations tell us how.

### Optimal

**Step 1: sort.** Sort the children by height from tallest to shortest. Among equal heights, put the smaller count first.

**Step 2: insert.** Go through the sorted children. Insert each child at index `k[i]` of the line built so far.

Let's run Example 1. Sorted: child 3 `(1610, 0)`, child 5 `(1610, 1)`, child 1 `(1520, 1)`, child 6 `(1450, 0)`, child 4 `(1450, 2)`, child 2 `(1380, 4)`.

| step | child | note | insert at | line |
|---|---|---|---|---|
| 1 | 3 | (1610, 0) | 0 | 3 |
| 2 | 5 | (1610, 1) | 1 | 3 5 |
| 3 | 1 | (1520, 1) | 1 | 3 1 5 |
| 4 | 6 | (1450, 0) | 0 | 6 3 1 5 |
| 5 | 4 | (1450, 2) | 2 | 6 3 4 1 5 |
| 6 | 2 | (1380, 4) | 4 | 6 3 4 1 2 5 |

The final line is `6 3 4 1 2 5`, as in the hand run. Example 4 sorted: child 3 `(1900, 0)`, child 1 `(1800, 1)`, child 4 `(1600, 0)`, child 2 `(1600, 1)`. The line grows `3`, then `3 1`, then `4 3 1`, then `4 2 3 1`. Child 2 is inserted after child 4 is already there, so its count of 1 sees child 4. That is exactly what wrong greedy 3 got wrong.

**C++.**

```cpp
vector<int> order(n);
iota(order.begin(), order.end(), 0);
sort(order.begin(), order.end(), [&](int a, int b) {
    if (h[a] != h[b]) return h[a] > h[b];
    return k[a] < k[b];
});
vector<int> line;
for (int p : order) line.insert(line.begin() + k[p], p + 1);
```

We sort the child indexes, not the notes, so we still know each child's number. `line.insert(line.begin() + k[p], p + 1)` shifts the children from index `k[p]` 1 place back and puts child `p + 1` there.

**Java.**

```java
Integer[] order = new Integer[n];
for (int p = 0; p < n; p++) order[p] = p;
Arrays.sort(order, (a, b) -> h[a] != h[b] ? Integer.compare(h[b], h[a]) : Integer.compare(k[a], k[b]));
ArrayList<Integer> line = new ArrayList<>();
for (int p : order) line.add(k[p], p + 1);
```

A comparator needs objects, so `order` is an `Integer[]`, not an `int[]`. `Integer.compare(h[b], h[a])` puts the taller first. `line.add(index, value)` is the Java insert: it shifts the rest back.

### Why the greedy is right: an exchange argument

We need 2 things: the line we build matches every note, and no other line does.

**Part 1: every note holds.** Look at child `p` at the moment it is inserted. Every child already in the line came earlier in the sorted order, so each is taller, or the same height with a smaller count. Either way, each one is at least as tall as `p` and counts for `p`. Inserting `p` at index `k[p]` puts exactly `k[p]` of them in front.

Now, does anything later break this? Every child inserted after `p` is either:

- **shorter than `p`:** wherever it lands, even in front of `p`, `p` does not count it. So `p`'s count stays `k[p]`.
- **the same height with a larger count:** at that moment `p` sits at index `k[p]` (everyone in front of it is at least as tall, and there are `k[p]` of them). The new child goes to its own count, which is larger than `k[p]`, so it lands **behind** `p` and `p` never sees it.

So when the line is complete, every child has exactly `k[p]` taller-or-equal children in front. Every note holds.

**Part 2: no other line matches the notes.** This is the exchange idea: take any line that matches the notes, and show it must agree with ours step by step. Take the children in our sorted order, and look at the real line restricted to the first `t` of them. We claim it equals our line after `t` steps.

For `t + 1`, look at the next child `p`. In the real line, which of the first `t` children stand in front of `p`? All of them are at least as tall as `p`, so each one in front counts. So exactly `k[p]` of them are in front of `p`, and `p` sits at index `k[p]` among them, which is where we insert it. The only subtle case is a child of the same height with a larger count: in a true line it must stand behind `p`, because if it stood in front, it would see everyone `p` sees in front of it, and `p` would also see it, so `p`'s count would be larger, not smaller. That matches our sort order. So the restricted real line and our line agree at every step, and at `t = n` they are the same line.

If you prefer the swap picture: suppose a line matches the notes but differs from ours. Find the first child in our sorted order whose place among the earlier children differs. In that line, the child has `k[p]` taller-or-equal children in front, and every earlier child is taller-or-equal. So its place among the earlier children is `k[p]`, the same as ours. Swapping it to our place changes nothing because it is already there: the "difference" cannot exist.

> **Note:** "Process the elements whose answer cannot be disturbed later" is a common greedy order. Here the tall children's counts are immune to shorter arrivals, so tallest first makes every decision final.

**Another correct way: fill from the front.** There is a second greedy that builds the line place by place, and it is a good check of the first one. Keep, for every child not yet placed, `cnt` = how many placed children are at least as tall. The next place must go to a child whose `cnt` already equals its count: anyone else would end with the wrong count. If several children qualify, the **shortest** of them must go first, because putting a taller one first would add 1 to the shorter one's `cnt` and push it past its note forever. After placing a child, add 1 to `cnt` for every unplaced child who is not taller. On Example 3: at the start child 1 `(1610, 0)` and child 3 `(1450, 0)` both qualify, the shorter child 3 goes first; then child 1 still has `cnt = 0` and goes next; then child 2 has `cnt = 2` and goes last: `3 1 2`. This method is also O(n^2), and our brute force checker uses it. We still prefer the tallest-first inserts: the sort does the thinking once, and the loop has no search inside it.

Example 2 is a nice check of the tie rule in the main method. All 3 children are 1500 tall, so the sort orders them by count: child 2 (0), child 3 (1), child 1 (2). The inserts go to index 0, 1, 2, so the line is `2 3 1`. Each new child of the same height lands behind the earlier ones, exactly as Part 1 promises.

**Complexity boxes.** The brute force is O(n! · n^2). Sorting costs O(n log n). Each insert into a list of up to `n` elements shifts up to `n` elements, so all `n` inserts cost O(n^2) in the worst case. With `n = 2000` that is at most about `2 · 10^6` element moves, which takes a few milliseconds. A faster O(n log n) method exists (see the follow-ups), but the limits are chosen so the simple inserts are enough.

## Writing The Solution

If the table is clear, the code is short. Sanity checks first:

- Is the sort **descending** by height?
- Among equal heights, is the **smaller** count first?
- Does the sort move child indexes, so the output can print child numbers?
- Is each child inserted at index `k[p]`, not appended?
- Are the printed numbers 1-based (`p + 1`)?
- With 1 child, is the output `1`?

**A note on Java sorting.** `Arrays.sort` on an `Integer[]` with a comparator is an object sort. It is a little slower than sorting an `int[]`, but with 2000 children it does not matter. Make sure the comparator returns a clean negative, 0 or positive number: `Integer.compare` does that, and subtracting heights also works here because heights are small, but `Integer.compare` is the habit to keep.

**Test it against the brute force.** A stress test can build a random line, compute the notes, shuffle the child numbers, and check that the code rebuilds the same line. Random lines with only 2 or 3 different heights are the most useful, because they make many ties, and ties are where wrong greedy 3 fails. Lines with all different heights never test the tie rule.

[[code-tabs]]

The C++, Java and Python code match step by step: read the notes, sort the child indexes, then insert. The C version sorts with `qsort` and a comparator on child indexes, and inserts with `memmove`, which shifts the tail of the array 1 place. The JavaScript version uses `splice(k[p], 0, p + 1)`, the array insert.

## Testing / Reflection

Let's run the code on Sample 1. We watch the line grow as each child is inserted at its count.

[[visual:photo-line-dry-run]]

The line grows `3`, `3 5`, `3 1 5`, `6 3 1 5`, `6 3 4 1 5`, `6 3 4 1 2 5`. The printed line is `6 3 4 1 2 5`.

**Time complexity:** O(n^2). The sort is O(n log n), and the `n` inserts shift up to `n` elements each. For `n = 2000` that is about `2 · 10^6` moves, compared to `n!` orders for the brute force.

**Space complexity:** O(n) for the order and the line.

Interesting observations:

- **The order of decisions is the whole trick.** With the right order (tallest first), each insert is final and simple. With the wrong order (shortest first), every insert can spoil earlier ones.
- **A count is an index in disguise.** At the moment a child is placed, its count is exactly its index among the children placed so far.
- **Ties need their own rule.** The main sort key is height; the tie key (smaller count first) is what makes "everyone already placed is counted" true.
- **The answer is unique.** The proof shows each step is forced, so there is never a second line to worry about.
- **A greedy can be about construction, not just choice.** Here the greedy decides the order in which to build, and the exchange argument shows that any valid line agrees with it.

How we tested it:

- The brute force (fill the line from the front, always taking the shortest child whose count matches) checked every test.
- Example 3 and tests with mixed heights catch placing the shortest first.
- Example 4 and the "few heights" tests catch the wrong tie order.
- Lines where short children stand in front of tall ones catch sorting by the count.
- All equal heights, rising lines and falling lines check the extreme counts (all 0, or `0, 1, 2, ...`).
- 2000 children catch the n! brute force, which cannot even finish 13 children.

Common mistakes:

- Sorting shortest first.
- Breaking ties by the larger count first.
- Sorting the notes and losing the child numbers.
- Appending instead of inserting at index `k`.
- Reading "at least as tall" as "taller", which changes the tie rule.

Related problems in this chapter: `kabaddi-lineup-most-wins` (sort, then a greedy that matches each item with the best partner), `letter-boxes-split` (a greedy whose answer is unique, proved with "stays ahead") and `toffees-by-rank-in-line` (numbers assigned to a line, proved with "at least this much, and this much is enough").

Interview follow-ups:

- **What if `n` is `10^5`?** The O(n^2) inserts become too slow. Process the **shortest** first into a line of `n` empty places: a child with count `k` goes to the `(k + 1)`-th place that is still empty, because the empty places will be filled by taller or equal children later. Among equal heights, process the **larger** count first. Finding the `(k + 1)`-th empty place is fast with a Fenwick tree or a segment tree: O(n log n).
- **What if only strictly taller children are counted?** Then equal heights do not count each other, and among equal heights the **larger** count goes first in the tallest-first method. The idea stays; only the tie rule flips.
- **What if some notes may be false?** Check while inserting: a count larger than the line so far is impossible. After building, recount every note in O(n^2) and report the first mismatch.
- **What if we must print the heights instead of the numbers?** The same line, printing `h` instead of `p + 1`.

**Revision card:** sort tallest first, equal heights by smaller count; insert each at index `k`; O(n^2); everyone placed is counted, nobody later is seen, so each note holds and the line is unique; test equal heights and short children in front.

**When later choices could spoil earlier ones, find the order in which they cannot: then every greedy step is final.**
