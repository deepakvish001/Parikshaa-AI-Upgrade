## Problem

**Given a row of `n` flags coloured `0` (saffron), `1` (white) and `2` (green), arrange them as all 0s, then all 1s, then all 2s in 1 pass with the 3 marks `low`, `mid` and `high`, following the exact steps of the statement. Print the final row and the number of swaps that changed the row.**

```
Input:
7
2 0 1 2 0 1 0

Output:
0 0 0 1 1 2 2
3
```

The row has 3 saffron, 2 white and 2 green flags, so the final row is `0 0 0 1 1 2 2`. The steps make 5 swaps, but 2 of them swap a place with itself. Only 3 swaps move 2 different colours, so we print 3.

## Understand The Problem

Let's not jump to code. The final row is the easy half: any way of sorting 3 colours gives `0 ... 0 1 ... 1 2 ... 2`. The second line is the real question. It asks how many useful swaps **this exact procedure** makes, so we must follow the procedure, not just any sort.

The procedure keeps 3 marks. Read them as fences between 4 parts of the row:

```
places 1 .. low-1     : saffron (0), finished
places low .. mid-1   : white (1), finished
places mid .. high    : not looked at yet
places high+1 .. n    : green (2), finished
```

At the start `low = mid = 1` and `high = n`, so the first 2 parts and the last part are empty, and the whole row is "not looked at yet". Every step looks at the flag at `mid` and makes the unknown part 1 place smaller:

- **Colour 0:** it belongs at the end of the saffron part, which is place `low`. Swap places `low` and `mid`. The flag that goes to `mid` came from place `low`, the first white place, so it is white (or it is the same flag when `low = mid`). Both marks move on.
- **Colour 1:** it is already at the end of the white part. Only `mid` moves on.
- **Colour 2:** it belongs just before the green part, which is place `high`. Swap places `mid` and `high`, and move `high` back. The flag that comes to `mid` was in the unknown part, so **nobody has looked at it yet**. That is why `mid` stays.

The loop ends when `mid > high`: the unknown part is empty.

Now the counting rule. The steps always "call" a swap on colours 0 and 2. A swap **counts only when the 2 flags have different colours**. When `low = mid`, the swap is a place with itself. When `mid = high`, the same. When the flag at `high` is also green, 2 greens trade places and nothing changes. None of those count.

> **Note:** When a statement defines a procedure step by step and asks for a number that the procedure produces (swaps, moves, comparisons), you must simulate that procedure. A different algorithm with the same final result can give a different count.

### Questions about the input

- How many flags? **From 1 to 2 · 10^5.** A row of 1 flag is allowed.
- Which colours? **Only 0, 1 and 2.** Any colour may be missing; all flags may have 1 colour.
- Is the row given from place 1? **Yes,** left to right.

### Questions about the output

- How many swaps can count? **At most `n`.** Each step makes at most 1 swap, and there are exactly `n` steps (each step moves `mid` forward or `high` back by 1, and the gap between them starts at `n`). So an `int` is enough.
- Can the count be 0? **Yes,** when the row is already in order, or when all flags have 1 colour.
- Is the output unique? **Yes.** The steps are fixed.

The shape of the solution:

```
read the row -> low = 0, mid = 0, high = n-1 -> while mid <= high: look at a[mid], swap/move, count useful swaps -> print row, count
```

In code we use 0-based indexes: place `p` in the statement is index `p - 1`. The rules do not change.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work some cases by hand first.

**Example 1:** `2 0 1 2 0 1 0` → `0 0 0 1 1 2 2` and `3`.

**Why this example?** It has all 3 colours, both kinds of useless swap (a place with itself), and a white flag that comes back from `high` and must be looked at again. 7 flags give exactly 7 steps.

**Example 2:** `2 2 2 0` → `0 2 2 2` and `1`.

**Why this example?** Green meets green at `high`. The first swap brings the saffron flag to the front. After that, 1 green swaps with another green, and the last green swaps with itself when `mid = high`. Only 1 swap counts.

**Example 3:** `0 0 1 2 2` → `0 0 1 2 2` and `0`.

**Why this example?** The row is already in order, but the procedure still makes 4 swap calls. Every one is useless. A program that counts every call prints 4.

Let's start from index 0 on Example 1. We write the row with 0-based indexes, and `low = 0`, `mid = 0`, `high = 6`.

1. `a[0] = 2`, green. Swap `a[0]` and `a[6]`: green and saffron differ, **count 1**. Row `0 0 1 2 0 1 2`, `high = 5`, `mid` stays 0.
2. `a[0] = 0`, saffron. `low = mid = 0`: a swap with itself, not counted. `low = 1`, `mid = 1`.
3. `a[1] = 0`, saffron. Again `low = mid`. `low = 2`, `mid = 2`.
4. `a[2] = 1`, white. `mid = 3`.
5. `a[3] = 2`, green. Swap `a[3]` and `a[5]`: green and white, **count 2**. Row `0 0 1 1 0 2 2`, `high = 4`.
6. `a[3] = 1`, the white flag that just came from index 5. `mid = 4`.
7. `a[4] = 0`, saffron. Swap `a[2]` and `a[4]`: white and saffron, **count 3**. Row `0 0 0 1 1 2 2`, `low = 3`, `mid = 5`.

Now `mid = 5 > high = 4`, so we stop. 7 steps, 5 swap calls, 3 counted.

Observations:

- **There are exactly `n` steps.** Each step either adds 1 to `mid` or subtracts 1 from `high`, and the loop stops when they cross.
- **A colour-0 swap is useful exactly when `low < mid`.** Between them sit only white flags, so `a[low]` is white and differs from saffron. When `low = mid` it is the same place.
- **A colour-2 swap is useful exactly when `a[high]` is not green.** `a[high]` is unknown: it may be 0, 1 or 2. When `mid = high`, it is the same flag, which is green, so this rule also covers the "itself" case.
- **Swap calls = number of 0s + number of 2s.** Every 0 and every 2 is looked at once, and each look makes 1 call. That is the wrong count; the right count is smaller.

### Brute force

The plain way is to copy the steps from the statement and add a helper that swaps 2 places and counts only when the colours differ.

```
row[1..n], low = 1, mid = 1, high = n, counted = 0
swap_places(i, j): if row[i] != row[j]: counted += 1; swap
while mid <= high:
    if row[mid] == 0: swap_places(low, mid); low += 1; mid += 1
    elif row[mid] == 1: mid += 1
    else: swap_places(mid, high); high -= 1
print row, counted
```

That is our `brute.py`. It is correct by definition, since it is the statement in code. How slow is it? It does `n` steps of O(1) work, so 2 · 10^5 steps. This is one of those problems where the brute force is already fast: the procedure is the solution. The other "brute" ideas a learner reaches for are not slower but **wrong**: sorting the row, or counting colours, gives the right first line and no way to get the second line.

You may wonder: could we find the count with a formula and skip the walk? Partly. The calls are `c0 + c2`, the number of saffron flags plus green flags. The useless ones depend on the order of the flags, on where `low = mid` happens and on what `high` holds. There is no simple formula, so the walk is the honest answer.

> **Note:** The extra-memory version also passes here: count the colours, write the row from the counts, and simulate the steps on a copy for the number. The in-place 3-mark walk is the point of the chapter, because it does both jobs in 1 pass with O(1) extra space, and that is what an interviewer asks for.

### Optimal

The 3-mark walk is the optimal solution. Let's make sure every rule is right, because each has a tempting wrong version.

**Why does `mid` move after a colour-0 swap?** The flag that lands at `mid` came from `low`. Every place from `low` to `mid - 1` is white, so if `low < mid` the incoming flag is white, which is already in its right block; and if `low = mid`, it is the same saffron flag, now inside the saffron block. Either way there is nothing new to look at. Both marks move.

**Why does `mid` stay after a colour-2 swap?** The flag that lands at `mid` came from `high`, inside the unknown part. It can be saffron, white or green. If we moved `mid` on, we would never look at it.

Here is the first wrong turn. A learner writes all 3 branches the same way, "swap, then move `mid`", because it looks symmetric. On Example 1 it even gets close. **But this gives the wrong answer!** Take `1 2 0`. Correct: index 0 is white, `mid = 1`; index 1 is green, swap with index 2 (saffron, count 1), row `1 0 2`, `high = 1`; index 1 is now saffron, swap with index 0 (white, count 2), row `0 1 2`. The wrong version moves `mid` to 2 after the green swap, `mid > high`, and stops with `1 0 2`. The saffron flag that came back from `high` was never looked at. The lesson: after a swap, ask "has anyone looked at the flag that just arrived?"

The second wrong turn is the loop condition. `while (mid < high)` looks natural for 2 marks walking towards each other. But when `mid = high`, there is still 1 unknown flag at that place. With `1 0`, the loop looks at the white flag, moves `mid` to 1, then `mid < high` is false, and the saffron flag at index 1 is never seen. The row `1 0` is printed. The loop must run while `mid <= high`.

The third wrong turn is counting every call. On Example 3 the procedure calls swap 4 times and counts 0. The counting rule is part of the problem; the comparison `a[low] != a[mid]` (or `a[mid] != a[high]`) is the whole fix.

**Why is the count unique and correct?** Our code makes exactly the statement's calls in exactly its order, because the 3 branches match its 3 rules. Skipping a swap of equal colours changes nothing, since the row is the same either way, and it is exactly the swap the rule does not count.

**C++: the 3-mark walk, 0-based.**

```cpp
int low = 0, mid = 0, high = n - 1;
long long swaps = 0;
while (mid <= high) {
    if (a[mid] == 0) {
        if (a[low] != a[mid]) { std::swap(a[low], a[mid]); swaps++; }
        low++;
        mid++;
    } else if (a[mid] == 1) {
        mid++;
    } else {
        if (a[mid] != a[high]) { std::swap(a[mid], a[high]); swaps++; }
        high--;            // mid stays: a[mid] is a new, unseen flag
    }
}
```

We write `std::swap` in full. It is a habit from this chapter: never name your own helper `swap`, and do not let a helper hide the index you swap with.

**Java: the same with a temp variable.**

```java
int low = 0, mid = 0, high = n - 1;
long swaps = 0;
while (mid <= high) {
    if (a[mid] == 0) {
        if (a[low] != a[mid]) { int t = a[low]; a[low] = a[mid]; a[mid] = t; swaps++; }
        low++;
        mid++;
    } else if (a[mid] == 1) {
        mid++;
    } else {
        if (a[mid] != a[high]) { int t = a[mid]; a[mid] = a[high]; a[high] = t; swaps++; }
        high--;            // mid stays: a[mid] is a new, unseen flag
    }
}
```

Java has no `swap` for array elements, so we use a temp. Write all 3 lines in the same order every time: save the first, copy the second into the first, put the saved value into the second.

## Writing The Solution

Sanity checks before you submit:

- Do `low` and `mid` start at 0 and `high` at `n - 1`?
- Is the loop `while (mid <= high)`, with `<=`?
- On colour 2, does only `high` change?
- Is a swap counted only when the 2 colours differ?
- Is the row printed with single spaces, and the count on its own line?

[[code-tabs]]

All 5 programs walk the row once with the 3 marks and count a swap only when the colours differ. C++ and C build the first output line as a string, because printing 2 · 10^5 small numbers one by one is slower. Java reads with the `In` reader and prints through a `StringBuilder`. Python and JavaScript join the row into 1 string.

## Testing / Reflection

Let's run the code on Example 1 and watch the 3 marks close in.

[[visual:three-colour-dry-run]]

Each frame is 1 of the 7 steps. Watch `mid` stay in place after the green steps, and watch `swaps` stay the same when saffron meets itself at `low = mid`.

**Time complexity:** O(n). Each step moves `mid` forward or `high` back, so there are exactly `n` steps, each O(1). Reading and printing are O(n) too.

**Space complexity:** O(1) besides the row itself. The 3 marks and the counter are all the extra memory. Counting colours into a new row is also O(n) time but needs O(n) extra space, and it still needs the walk for the number.

Interesting observations:

- **4 parts, 3 fences.** `low`, `mid` and `high` split the row into saffron, white, unknown and green. Every rule keeps those 4 parts true.
- **Only the green rule pulls in an unseen flag.** That is the whole reason `mid` stays.
- **`n` steps, `c0 + c2` calls, fewer useful swaps.** The 3 numbers are different, and the problem asks for the third.
- **`mid <= high` is the same lesson as every window bound:** say the case `mid = high` out loud, and ask if that place is still unknown.

How we tested it:

- The brute force, the statement's steps written literally on 1-based places, checked every small test.
- Rows like `1 2 0` and long random rows catch "move `mid` after a green swap".
- Rows that end in a saffron or white flag seen only when `mid = high` catch `mid < high`.
- Rows already in order, all-green rows and all-saffron rows catch "count every call": the true count is 0, the calls are many.
- Random rows catch a counting sort that guesses the count from changed places.
- Rows of 2 · 10^5 flags check the speed and the output size.

Common mistakes:

- Moving `mid` after a colour-2 swap.
- Looping while `mid < high`.
- Counting every swap call, or counting only `low != mid` and forgetting that green can meet green.
- Swapping with `high` and then moving `high` before the swap (swapping with the wrong place).
- Building the row by counting and inventing a formula for the count.

Related problems in this chapter: `min-swaps-three-colours` (the fewest swaps of any kind that arrange 3 colours, a different question with a different answer), `majority-vote-candidate` (another one-pass, O(1)-space walk with a small state), and `mark-visited-rooms` (marking inside the array itself).

Interview follow-ups:

- **What if there are only 2 colours?** Use 2 marks: keep 0s before `low`, walk `i`, and swap each 0 to `low`. This is the partition step of quicksort.
- **What if there are `k` colours?** Counting sort in O(n + k) is simplest. In place, you can run the 3-way partition with a pivot colour again and again, or use cyclic placement with counts.
- **Is the walk stable?** No. Flags of the same colour can change their order. If each flag carries a label, the labels get mixed. Stability needs O(n) extra space or more time.
- **What is this used for?** The 3-way partition around a pivot (less, equal, greater) makes quicksort fast when there are many equal keys.
- **Can you do it with fewer swaps?** Yes, the minimum number of swaps to arrange 3 colours is a different, smarter count; see `min-swaps-three-colours`.

**Revision card:** 0: swap `a[low]`, `a[mid]`, then `low++`, `mid++`. 1: `mid++`. 2: swap `a[mid]`, `a[high]`, then only `high--`. Loop while `mid <= high`. A swap changes the row only if the 2 colours differ. O(n) time, O(1) space.

**Draw the 4 parts and 3 fences first; then every rule, including why `mid` waits after a green swap, follows from "never leave a flag unseen".**
