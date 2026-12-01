## Problem

**A rod has `n` bangles with sizes `s_1 … s_n`. Sort it with bubble sort: walk left to right, swap two neighbours whenever the left one is strictly larger, and repeat passes until a pass makes no swap. Print the total number of swaps.**

```
Input:
5
7 3 9 2 5

Output:
6
```

Pass 1 swaps 7 and 3, then 9 and 2, then 9 and 5, and the rod is `3 7 2 5 9`. Pass 2 swaps twice and gives `3 2 5 7 9`. Pass 3 swaps once and the rod is sorted. Pass 4 finds nothing to swap. In all, 3 + 2 + 1 = 6 swaps.

## Understand The Problem

> **Note:** "How many swaps" is a question about the process, not only about the result. The sorted rod is always the same, but different sorts get there with different numbers of swaps. Here the process is fixed: bubble sort, neighbours only.

Break the statement into parts:

- **Only neighbours swap.** A bangle moves 1 place per swap.
- **Strictly larger swaps, equal stays.** Two bangles of size 4 side by side are already in order.
- **Passes repeat until a pass makes no swap.** Then the rod is sorted, and we stop.
- **We count swaps, not passes and not comparisons.**

The shape of the solution:

```
sizes -> one number, the swaps bubble sort makes
```

### Questions about the input

- How many bangles? **1 to 2000.** With 1 bangle there is no pair at all.
- How big is a size? **Up to 10^9**, which still fits in an `int`.
- Can sizes repeat? **Yes**, and equal neighbours never swap.

### Questions about the output

- How big can the answer get? Every swap puts one pair of bangles in the right order for good (we prove this below). The rod has at most `n(n − 1)/2` pairs, which is **1999000** for `n = 2000`. The 32-bit limit is 2147483647, so an `int` is enough. No 64-bit is needed here, and it is worth checking this every time instead of guessing.

## Coming Up With The Solution

Let's run some rods by hand.

**Example 1:** the sample, `7 3 9 2 5` → 6. Hand run from index 0, pass 1:

- `j = 0`: 7 > 3, swap: `3 7 9 2 5`, swaps = 1.
- `j = 1`: 7 < 9, nothing.
- `j = 2`: 9 > 2, swap: `3 7 2 9 5`, swaps = 2.
- `j = 3`: 9 > 5, swap: `3 7 2 5 9`, swaps = 3.

The largest bangle, 9, has **bubbled** to the end. Passes 2 and 3 add 2 and 1 swaps, and pass 4 makes none.

**Why this example?** It shows the big bangle travelling right in one pass, while the small bangle 2 moves left only 1 place per pass.

**Example 2:** `4 4 2 4` → 2.

**Why this example?** The two equal 4s at the front must not swap. A program that swaps on `>=` counts them and gets a bigger answer.

**Example 3:** `6 5 4 3 2 1` → 15.

**Why this example?** It is the worst case for 6 bangles. Every pair is out of order, and 6 · 5 / 2 = 15. It also checks the bound we used for the type.

Observations:

- After pass 1 the largest bangle is at the end. After pass `k`, the last `k` places are final. So each pass can stop one place earlier.
- A small bangle near the end moves left only 1 place per pass. That is why bubble sort needs many passes when the smallest is last.
- Bubble sort is **stable**: equal bangles never swap, so they keep their order.

**Why the count is the number of out-of-order pairs.** Call a pair of places `i < j` with `s_i > s_j` an **inversion**. Swapping two neighbours that are out of order fixes exactly that one pair, and no other pair changes, because every other bangle keeps its place relative to both of them. So each swap lowers the number of inversions by exactly 1. The sorted rod has 0 inversions. So the number of swaps is exactly the number of inversions at the start, whatever order the passes go in. In example 2 the inversions are the two pairs (4, 2) with a 4 before the 2.

### Brute force

Write bubble sort literally: `n − 1` passes, each comparing every neighbour pair, with no early stop.

```
swaps = 0
repeat n - 1 times:
    for j in 0 .. n - 2:
        if a[j] > a[j + 1]:
            swap a[j], a[j + 1]
            swaps = swaps + 1
```

Is `n − 1` passes always enough? Yes: every pass moves the largest bangle of the unsorted part to its final place, so after `n − 1` passes only 1 bangle is left, and it is in place. This makes about `n²` comparisons, 4 million for `n = 2000`, which is fast even in Python.

### Optimal

Here the honest answer is that the simulation itself is the solution, and we only make it lean. Two small changes from the lesson:

- **Early stop:** if a pass makes no swap, the rod is sorted. Stop.
- **Shrinking end:** after each pass, the last place is final, so the next pass compares one pair fewer.

On a sorted rod this is 1 pass, O(n). In the worst case it is still O(n²), because the answer itself can be 1999000 swaps and the simulation does 1 step per swap. The inversion view also gives a second correct program: count the pairs `i < j` with `a[i] > a[j]` with two loops, without moving anything. Both are O(n²) here. For much larger `n` you would count inversions with merge sort in O(n log n), but `n ≤ 2000` does not need it.

Now the tempting wrong turns.

**Wrong turn 1: `a[j] >= a[j + 1]`.** "Bigger or equal, move it right." **But this gives the wrong answer!** Equal neighbours get swapped and counted. Worse, with an early stop it never ends, because two equal bangles keep swapping in every pass.

**Wrong turn 2: one pass only.** One pass looks like it sorts, because the largest goes to the end. On `7 3 9 2 5` one pass counts 3 swaps, not 6.

**Wrong turn 3: the inner loop one short.** Writing `j < end − 1` instead of `j < end` skips the last pair of every pass. The bangle at the far end may never be compared.

> **Note:** For a loop over neighbour pairs `(j, j + 1)`, the last pair has `j + 1 = end`, so the loop is `j < end`. Check the last pair by hand on a 2-element rod.

## Writing The Solution

Sanity checks first:

- Is the swap test strict, `a[j] > a[j + 1]`?
- Does the pass loop stop after a pass with no swap?
- Does the inner loop reach the last pair, `j + 1 = end`?
- Is the counter increased once per swap, not per comparison?
- For `n = 1`, does the program print 0 without reading past the array?

The C++ program:

```cpp
int swaps = 0;
int end = n - 1;
while (true) {
    bool swapped = false;
    for (int j = 0; j < end; j++) {
        if (a[j] > a[j + 1]) {
            swap(a[j], a[j + 1]);
            swaps++;
            swapped = true;
        }
    }
    if (!swapped) break;
    end--;
}
cout << swaps << '\n';
```

The same in Java, where two `int` values are swapped through a temporary variable:

```java
int swaps = 0;
int end = n - 1;
while (true) {
    boolean swapped = false;
    for (int j = 0; j < end; j++) {
        if (a[j] > a[j + 1]) {
            int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
            swaps++;
            swapped = true;
        }
    }
    if (!swapped) break;
    end--;
}
System.out.println(swaps);
```

[[code-tabs]]

For `n = 1`, `end` is 0, the inner loop does nothing, the first pass makes no swap, and the program prints 0.

## Testing / Reflection

Let's run the code on sample 1 and watch the swaps and the end of each pass.

[[visual:bangle-swaps-dry-run]]

**Time complexity:** O(n²) in the worst case (a reversed rod makes 1999000 swaps for `n = 2000`), O(n) on a rod that is already sorted.

**Space complexity:** O(n) for the sizes.

Edge cases the tests cover:

- 1 bangle, and 2 bangles in and out of order.
- All sizes equal, and pairs like `2 2 1 1`, where swapping equal ones would count too many.
- The smallest bangle at the end (it moves 1 place per pass) and the largest at the front (1 pass carries it).
- Only the first pair or only the last pair out of order.
- The reversed rod of 2000 bangles, the largest answer.

Common mistakes:

- `>=` instead of `>`.
- Stopping after 1 pass.
- An inner loop that misses the last pair.
- Counting comparisons instead of swaps.

Related problems in this chapter: `insertion-shift-tally` counts the shifts of insertion sort, and `bubble-rounds-early-stop` counts the passes of this same sort.

Interview follow-ups:

- **Would insertion sort make a different number of moves on the same rod?** No: each of its shifts also fixes exactly one inversion, so the counts are equal.
- **What if `n` were 2 · 10^5?** The answer could reach about 2 · 10^10, which needs 64-bit, and the simulation is too slow. Count inversions with merge sort instead.

**Revision card:** strict `>`; repeat passes until one makes no swap; swaps = inversions, at most `n(n − 1)/2`, so an `int` is enough for `n ≤ 2000`.

**Every neighbour swap fixes exactly one out-of-order pair, so counting swaps is counting inversions.**
