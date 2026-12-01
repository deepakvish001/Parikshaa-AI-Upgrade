## Problem

**Given a rack of `n` slots, where `a[i]` is the code of the box in slot `i` or 0 for an empty slot, slide every box to the left so the boxes stand together from slot 1 in their old order, with the empty slots at the right end. Print the new rack and the number of boxes that end in a different slot.**

```
Input:
7
4 0 0 7 0 5 2

Output:
4 7 5 2 0 0 0
3
```

The boxes, read from left to right, are 4, 7, 5 and 2. After the move they stand in slots 1 to 4 in that same order, and slots 5 to 7 are empty. Box 4 was already in slot 1, so it is not lifted. Box 7 goes from slot 4 to slot 2, box 5 from slot 6 to slot 3, and box 2 from slot 7 to slot 4. That is 3 lifted boxes.

## Understand The Problem

Let's not jump to code. A plan made with a system leaves less room for mistakes, so let's take the statement apart first.

The rack is a plain array. A **0 is an empty slot**, and any other number is a **box with a code**. We must produce **2 things**:

1. **The new rack.** It has the same length `n`. The boxes come first, **in the order they had before**, then all the zeros. This is important: the order of the boxes is part of the answer. `4 7 5 2` is right, `4 2 5 7` is wrong, even though both have the boxes in front.
2. **The number of lifted boxes.** A box is lifted when its final slot differs from its first slot. A box that already stands where it belongs is not counted.

Who decides where a box belongs? Only the boxes before it. If `k` boxes stand to the left of a box, then after the move it stands in slot `k + 1`. So a box keeps its slot exactly when **no empty slot is to its left**. Box 4 in the example has nothing to its left, so it stays. Box 7 has 2 empty slots to its left, so it must move.

The shape of the solution, before we know it:

```
read n and a -> move the boxes to the front, same order -> zeros fill the rest -> print the rack, then the count
```

We do not know the method yet, but we know what goes in, what comes out, and what "correct" means.

> **Note:** In an interview, ask before you code: "Must the order of the non-zero items stay the same? Do you want it in place, or may I use a second array?" Here the order must stay, and the lesson asks for the in-place way, with no second array.

### Questions about the input

- How many slots? **From 1 to 2 · 10^5.** Even 1 slot is allowed.
- Can every slot be empty? **Yes.** Then nothing moves.
- Can there be no empty slot? **Yes.** Then nothing moves either.
- Can 2 boxes have the same code? **Yes.** They are still 2 different boxes. Each keeps its place in the order and each is counted if it is lifted.
- How big is a code? **Up to 10^9.** That fits in a 32-bit `int`, so the array can be `int`.

### Questions about the output

- How long is the first line? **Always `n` numbers.** The zeros are moved, never removed.
- How big can the count get? **At most `n - 1`.** If slot 1 is empty and every other slot holds a box, all `n - 1` boxes move. That is under 2 · 10^5, so an `int` is enough, though a 64-bit counter does no harm.
- Is the answer unique? **Yes.** The order of the boxes is fixed, so there is only 1 correct rack.

Short questions, but each one changes the code: the order rule rules out some tricks, "zeros are moved, not removed" fixes the length, and "equal codes are different boxes" means we count boxes, not codes.

Now we have a basic understanding. Let's move towards the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `4 0 0 7 0 5 2` → `4 7 5 2 0 0 0` and `3`.

**Why this example?** It has gaps at the start, in the middle and between boxes, a box that stays (4) and boxes that move different distances. It is small enough to keep in your head, and it is the example the dry run below uses.

**Example 2:** `0 0 0 9` → `9 0 0 0` and `1`.

**Why this example?** All the gaps are before the only box. It is the simplest case where something moves, and it shows that one box can jump over many empty slots in a single lift.

**Example 3:** `6 2 8 0 0` → `6 2 8 0 0` and `0`.

**Why this example?** Nothing moves at all. A careless counter that adds 1 for every box, or for every box "written" again, prints 3 here instead of 0.

**Example 4:** `5 0 4 0 3 0` → `5 4 3 0 0 0` and `2`.

**Why this example?** The boxes are in falling order, 5, 4, 3. Any method that changes their order shows it at once, because the output is no longer falling. We will use it to catch a tempting wrong turn.

Let's start from index 0 on Example 1 and build the answer by hand. We walk left to right and remember **where the next box must stand**. Call that place `w`, starting at slot 1.

- Slot 1 has box 4. The next box must stand in slot 1. It is already there: no lift. Now the next box goes to slot 2.
- Slot 2 is empty. Skip it.
- Slot 3 is empty. Skip it.
- Slot 4 has box 7. It must stand in slot 2. 4 ≠ 2, so lift it: 1 lift. Next place: slot 3.
- Slot 5 is empty. Skip it.
- Slot 6 has box 5. It must stand in slot 3. Lift: 2 lifts. Next place: slot 4.
- Slot 7 has box 2. It must stand in slot 4. Lift: 3 lifts. Next place: slot 5.

The boxes fill slots 1 to 4, and slots 5 to 7 get zeros. 3 lifts. That matches.

Observations:

- **We must look at every slot at least once**, because any slot could hold a box. So the answer is at least O(n).
- **A box's new slot is "the number of boxes before it, plus 1".** We never need to look ahead.
- **A box is lifted exactly when its reading slot and its writing slot differ.** That is the whole lift count.
- **When the writing place is behind the reading place, every slot between them is empty.** We skipped those slots precisely because they were 0. This one fact makes an in-place swap safe, as we will see.

### Brute force

The most direct way copies what a person would do with real boxes: whenever you see a gap, push everything after it 1 step to the left, and put the gap at the end.

```
end = n, i = 0
while i < end:
    if a[i] == 0:
        for j = i to end - 2: a[j] = a[j + 1]
        a[end - 1] = 0
        end = end - 1
    else:
        i = i + 1
```

It is correct. Each shift keeps the boxes in order, and `end` shrinks so we do not push the same zeros around forever. After a shift we stay at the same `i` and test it again, because a new value now sits at `a[i]`. The lift count is a separate easy pass: count the boxes that have at least 1 zero somewhere to their left.

How slow is it? Each gap costs a shift of everything after it. Take the worst rack: 10^5 empty slots, then 10^5 boxes. Every one of the 10^5 gaps shifts about 10^5 to 2 · 10^5 values, so the total is about **1.5 · 10^10 moves**. Even in C++ that takes several seconds, and the limit is 1 second. Our tests contain exactly this rack, so this method times out there. On small racks it is fine, and `brute.py` is a simpler cousin of it: collect the boxes in order into a new list, then pad with zeros.

> **Note:** "Remove one item by shifting the rest" is O(n) per item. Doing it inside a loop over the items is O(n^2). When you see a shift inside a loop, ask whether a second index could write the final place directly.

### Optimal

The hand run above already is the fast idea. We had **2 positions moving in the same direction**:

- `r`, the **reader**, visits every slot once, from left to right.
- `w`, the **writer**, is the slot where the next box must stand. It moves only when a box is placed.

`w` never passes `r`, because we place at most 1 box per slot read. So `w ≤ r` always.

How do we "place" the box in slot `w` in place? We **swap** `a[w]` and `a[r]`. Why is a swap safe? Because of the last observation: when `w < r`, every slot from `w` to `r - 1` was read and found empty. So `a[w]` is 0. The swap puts the box into slot `w` and the 0 into slot `r`. The 0 lands behind the reader, in a part we never look at again as boxes. No other box is jumped over, so the order of the boxes is kept.

When `w == r`, the box is already in its place. We do nothing except move `w` on, and it is **not** a lift.

```
w = 0, lifted = 0
for r = 0 to n - 1:
    if a[r] != 0:
        if r != w:
            swap a[w] and a[r]
            lifted = lifted + 1
        w = w + 1
print a, then lifted
```

Let's walk Example 1 in 0-based indices. `a = 4 0 0 7 0 5 2`.

- `r = 0`: box 4, `r == w = 0`. No swap. `w = 1`.
- `r = 1`, `r = 2`: zeros. Nothing happens; `w` stays 1.
- `r = 3`: box 7, `r != w`. Swap `a[1]` and `a[3]`: `4 7 0 0 0 5 2`. `lifted = 1`, `w = 2`.
- `r = 4`: zero.
- `r = 5`: box 5. Swap `a[2]` and `a[5]`: `4 7 5 0 0 0 2`. `lifted = 2`, `w = 3`.
- `r = 6`: box 2. Swap `a[3]` and `a[6]`: `4 7 5 2 0 0 0`. `lifted = 3`, `w = 4`.

The rack is `4 7 5 2 0 0 0` and the count is 3. Same as by hand.

Example 3 shows why the `r != w` test matters. `6 2 8 0 0`: for `r = 0, 1, 2` we have `w = r` every time, so no swap and no lift. Then 2 zeros. We print the rack unchanged and 0.

**Why is it correct?** Look at the rack just before reading slot `r`. Slots `0` to `w - 1` hold exactly the boxes seen so far, in the order they were seen, and slots `w` to `r - 1` are all 0. That is true at the start, when `w = r = 0` and both parts are empty. If `a[r]` is 0, `r` moves on and the empty part grows by 1. If `a[r]` is a box, the swap puts it right after the earlier boxes and the 0 at the end of the empty part, then `w` grows by 1. Both parts stay true. When `r` reaches `n`, slots `0` to `w - 1` hold all the boxes in order and the rest are 0. A lift is counted exactly when the box's old slot `r` and new slot `w` differ.

Now the tempting wrong turns.

The first is the **opposite-end pointers** from pair-sum problems: `l` walks from the left looking for a 0, `r` walks from the right looking for a box, and they swap. It does put every box on the left and every 0 on the right. Try Example 4, `5 0 4 0 3 0`. `l` stops at slot 2 (a 0), `r` skips the last 0 and stops at box 3. Swap: `5 3 4 0 0 0`. **But this gives the wrong answer!** The right rack is `5 4 3 0 0 0`. Box 3 jumped over box 4. The lesson: opposite-end pointers are for problems where the order inside each side does not matter, like a split into 2 groups. When the order must stay, both pointers must walk the same way.

The second wrong turn is to copy the boxes forward and **forget the zeros**: write `a[w++] = a[r]` for every box, then print only `a[0..w-1]`. On Example 1 it prints `4 7 5 2`, 4 numbers instead of 7. The statement moves the gaps, it does not delete them. If you use the copy version, finish with a loop that writes 0 into slots `w` to `n - 1`, and print all `n`.

The third is in the count: adding 1 for every box, or for every write, instead of only when `r != w`. Example 3 prints 3 instead of 0.

> **Note:** Two pointers come in 2 shapes. **Opposite ends** (`l` from the left, `r` from the right) suit sorted pairs and splits where order inside a side does not matter. **Same direction** (a slow writer behind a fast reader) suits in-place filtering that must keep the order. Pick the shape from what must be kept.

**C++: reader `r`, writer `w`, swap only when they differ.**

```cpp
int w = 0;
long long lifted = 0;
for (int r = 0; r < n; r++) {
    if (a[r] != 0) {
        if (r != w) {
            int t = a[w]; a[w] = a[r]; a[r] = t;
            lifted++;
        }
        w++;
    }
}
```

Printing 2 · 10^5 numbers one `cout` at a time is fine with `ios::sync_with_stdio(false)`; our reference also builds the line in a string and prints it once.

**Java: the same loop.**

```java
int w = 0;
long lifted = 0;
for (int r = 0; r < n; r++) {
    if (a[r] != 0) {
        if (r != w) {
            int t = a[w]; a[w] = a[r]; a[r] = t;
            lifted++;
        }
        w++;
    }
}
```

In Java, print through a `StringBuilder`. Calling `System.out.print` 2 · 10^5 times is slow, and 1 big print is fast.

## Writing The Solution

If the hand run is clear, the code is short. Sanity checks first:

- Do both indices start at 0 and move only to the right?
- Does `w` move only when a box is placed, and `r` on every slot?
- Is the swap done only when `r != w`, and is the lift counted only then?
- Is the whole rack printed, all `n` numbers, zeros included?
- Is the count printed on its own second line?

[[code-tabs]]

All 5 programs read the rack, run 1 pass with the reader and the writer, and print the rack and the count. C++ and Java build the first line in a buffer before printing it. JavaScript joins the array with spaces.

## Testing / Reflection

Let's run the code on Example 1 and watch the writer wait at the first gap while the reader moves ahead.

[[visual:slide-dry-run]]

Box 4 stays in slot 1. Then the writer waits at slot 2 while the reader passes 2 gaps. Box 7 is swapped back to slot 2, box 5 to slot 3, and box 2 to slot 4. Every swap sends a 0 to the right.

**Time complexity:** O(n). The reader visits each slot once, and each visit does O(1) work: at most 1 comparison, 1 swap and 1 addition. For `n = 2 · 10^5` that is a few hundred thousand steps, against about 10^10 for the shifting brute force.

**Space complexity:** O(1) besides the array itself. We use 2 indices and 1 counter.

Interesting observations:

- **The writer never passes the reader.** That is why writing in place is safe.
- **Everything between the writer and the reader is 0.** That is why a swap, not a copy, keeps the order.
- **A box is lifted exactly when a gap is to its left.** So the count is also "the number of boxes after the first 0".
- **Same direction keeps order; opposite ends do not.** The order rule chose the pointer shape.

How we tested it:

- The brute force checked every small test.
- Racks with boxes in falling order, like `5 0 4 0 3 0`, catch the swap-from-both-ends idea.
- Every sample with a 0 catches a program that drops the zeros.
- Racks with nothing to lift (all empty, all full, already packed) catch a count that adds 1 per box.
- Repeated codes like `7 7 0 7 7` check that boxes, not codes, are counted.
- A rack of 10^5 gaps followed by 10^5 boxes makes the shifting method do about 10^10 moves.
- The largest count, `n - 1`, comes from a rack whose only gap is slot 1.

Common mistakes:

- Swapping from both ends and breaking the order.
- Printing only the boxes and losing the zeros.
- Counting a lift for a box that did not move.
- Shifting the rest of the array for every gap.
- Moving `w` on every slot instead of only on boxes.

Related problems in this chapter: `remove-repeat-tokens` (the same reader and writer, but the writer skips repeats of the last kept value), `remove-duplicates-at-most-twice` (the writer keeps a value only if it is not the third copy), and `squares-of-sorted-signed` (where opposite ends are the right shape).

Interview follow-ups:

- **What if the zeros must go to the front instead?** Run the same idea from right to left: the reader and the writer both start at `n - 1` and move left.
- **What if you must remove every copy of some value `x`, not 0?** Replace `a[r] != 0` with `a[r] != x`, and the writer's final position `w` is the new length.
- **What if you want the fewest writes into the array?** The copy version writes each box once and fills zeros at the end; the swap version writes 2 values per lift and none for boxes in place. Count both on your rack and choose.
- **What if the rack is a linked list?** Keep 2 pointers into the list and relink the non-zero nodes in order; no values need to move at all.
- **What if the order did not matter?** Then the opposite-end swap is fine and can do fewer swaps.

**Revision card:** reader `r` visits every slot; writer `w` is the next place for a box; if `a[r] != 0`: when `r != w`, swap and count 1; then `w++`. O(n) time, O(1) space; zeros are moved, never dropped.

**When the order must survive, let a slow writer follow a fast reader in the same direction: everything between them is empty, so a swap never jumps over a box.**
