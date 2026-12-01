## Problem

**Given `n` card scans, each a number from 1 to `n`, where every number appears at most twice, print the numbers that appear twice in increasing order, or `NONE` if there are none.**

```
Input:
8
6 2 8 6 2 4 1 5

Output:
2 6
```

Cards 6 and 2 are each scanned twice. Cards 8, 4, 1 and 5 are scanned once, and 3 and 7 never. The second scan of 6 comes before the second scan of 2, but the answer must be in increasing order, so we print `2 6`.

## Understand The Problem

Let's not jump to code. A systematic read of the statement costs a minute and saves a wrong submission.

The key parts:

- There are **`n` scans**, and every scan is a card number **from 1 to `n`**. As in the rest of this chapter, that means **every value can name a cell** of an array of size `n`: value `v` goes with index `v - 1`.
- Every number appears **at most twice**. That is a promise from the input, and it makes the job simpler: a number is either missing, seen once, or seen twice. There is no third time to worry about.
- We print each repeated number **once**, not once per scan.
- The output is in **increasing order**, which is not the order in which the scans reveal the repeats. This is important.
- If nothing repeats, we print **`NONE`**.

The shape of the solution, before we know it:

```
read c -> for each scan: has this card been seen before? if yes, it is a repeat -> sort the repeats -> print (or NONE)
```

> **Note:** When a problem promises a limit like "at most twice", ask yourself why it is there. Usually it is what makes a simple trick work. Here it means 1 bit per number, "seen or not", is enough to catch every repeat exactly once.

### Questions about the input

- How many scans? **From 1 to 10^5.**
- What range are the card numbers in? **From 1 to `n`.**
- How often can a number appear? **0, 1 or 2 times.** Never 3.
- Is the list sorted? **No.** Scans come in the order people walked in.

### Questions about the output

- Can there be no repeat? **Yes.** Then every number appears once, the scans are a permutation, and we print `NONE`.
- How many repeats at most? **`n / 2`,** since each one uses 2 scans.
- In what order? **Increasing.** Not the order of discovery.

Short questions, but each one changes the code. The range gives us the index trick, "at most twice" gives us 1 bit per number, and "increasing order" tells us we will need to sort or to read the answer in index order.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `6 2 8 6 2 4 1 5` → `2 6`.

**Why this example?** It has 2 repeats, found in the "wrong" order: 6 is found first, but 2 must be printed first. It also has a scan (the 2 at index 1) that marks its own cell, and later scans that read cells already marked. It is small enough to follow by hand.

**Example 2:** `5 3 1 4 2` → `NONE`.

**Why this example?** No repeats. It checks the special output.

**Example 3:** `4 4 1 1 5 5` → `1 4 5`.

**Why this example?** Every number appears twice, and the repeats are found as 4, 1, 5. A program that forgets to sort prints `4 1 5`.

The simplest correct idea is a **count array**: `count[v]` goes up by 1 for each scan of `v`, then every `v` with `count[v] == 2` is printed, from 1 to `n`. That is O(n) time with O(n) extra memory, and it passes every test here. Expect the interviewer's next question: **"Can you do it with O(1) extra space?"**

As in `all-missing-badges`, the array can hold its own marks. Number `v` owns cell `v - 1`, and the **sign** of that cell can record "`v` has been seen". The size of the number in the cell is never changed, so we can still read it with `abs`. The new part is what we do when we look at a cell:

- If cell `v - 1` is **positive**, this is the **first** scan of `v`. Make the cell negative.
- If cell `v - 1` is **already negative**, `v` was seen before, so this is the **second** scan of `v`. Record `v` as a repeat.

Let's start from index 0 on Example 1. The array is `a = [6, 2, 8, 6, 2, 4, 1, 5]`.

- `i = 0`: `v = 6`. Cell 5 holds 4, positive: first scan of 6. Make it -4. `a = [6, 2, 8, 6, 2, -4, 1, 5]`.
- `i = 1`: `v = 2`. Cell 1 holds 2, positive: first scan of 2. Make it -2. This scan marked its own cell, which is fine: we have already read it.
- `i = 2`: `v = 8`. Cell 7 holds 5: first scan of 8. Make it -5. `a = [6, -2, 8, 6, 2, -4, 1, -5]`.
- `i = 3`: `v = 6`. Cell 5 is -4, negative: **second scan of 6**. Repeats: `[6]`.
- `i = 4`: `v = 2`. Cell 1 is -2, negative: **second scan of 2**. Repeats: `[6, 2]`.
- `i = 5`: `a[5]` is -4, because of the first scan of 6. The card here is `abs(-4) = 4`. Cell 3 holds 6: first scan of 4. Make it -6.
- `i = 6`: `v = 1`. Cell 0 holds 6: first scan of 1. Make it -6.
- `i = 7`: `a[7]` is -5, so `v = 5`. Cell 4 holds 2: first scan of 5. Make it -2.

The repeats were found as `6, 2`. Sorted, they are `2 6`, which is the answer.

Look at `i = 5` and `i = 7`. The cells we read had been marked by earlier scans. Without `abs`, `v` would be -4 and -5, and we would index outside the array.

Observations:

- **Each value names a cell,** so 1 sign bit per value is enough to remember "seen".
- **The second scan of `v` is the first time we find its cell negative.** Because no number appears 3 times, it is also the last time, so each repeat is recorded exactly once.
- **Discovery order is the order of second scans,** which has nothing to do with the order of the numbers. The answer must be sorted, or collected in index order.
- **Marked cells still hold their numbers,** just with a minus sign. Every read must go through `abs`.

### Brute force

The plainest idea counts each number by scanning the whole list.

```
for x = 1 to n:
    count = 0
    for i = 1 to n:
        if c[i] == x: count = count + 1
    if count == 2: print x
if nothing printed: print NONE
```

It is clearly correct, and since `x` goes from 1 to `n` the output is already increasing. How slow is it? The inner loop has no early exit, because we need the full count. So it does exactly `n · n` comparisons: **10^10 for `n = 10^5`**. Even in C++ that is several seconds, and in Java far more than the 2 second limit. On small tests it is fine, and our `brute.py` uses the count array instead, the simple O(n) idea.

> **Note:** Before you write a double loop, multiply the 2 loop lengths at the largest input. If the product is above about 10^8 to 10^9, the idea will not pass, however short the code is.

### Optimal

Sign marking, as in the hand run, then a sort:

```
twice = empty list
for i = 0 to n - 1:
    v = abs(a[i])
    if a[v - 1] < 0:
        add v to twice
    else:
        a[v - 1] = -a[v - 1]
sort twice
print twice (or NONE if empty)
```

**Why is it correct?** Take any number `v`. If it is never scanned, nothing ever looks at cell `v - 1` with value `v`, so `v` is never added. If it is scanned once, that scan finds the cell positive (no one has marked it, because every mark is made by a scan of the cell's own number) and marks it, so `v` is not added. If it is scanned twice, the first scan marks the cell and the second finds it negative, so `v` is added exactly once. Every read uses `abs`, so every scan is seen as its true card number even after its cell was marked. Sorting puts the repeats in increasing order.

The cost is O(n) for the pass, plus O(k log k) to sort the `k` repeats. Since `k ≤ n / 2`, that is O(n log n) in the worst case, which is fast for `n = 10^5`.

Now the tempting wrong turns.

The first is **forgetting `abs` when reading**. It feels natural to write `v = a[i]`, since we are "reading the card". On Example 1 it goes well until `i = 5`, where `a[5]` is -4. **But this gives the wrong answer!** With `v = -4`, the program looks at `a[-5]`. In C++ that is outside the vector: undefined behaviour, which may crash, may read garbage, and will at least miss the repeat it should have found. In Java it throws an exception. In Python it is the sneakiest, because `a[-5]` is a valid index from the end, so the program runs and quietly prints something wrong. The lesson: **once you start marking an array, every read must undo the mark**.

The second wrong turn is **printing in discovery order**. The repeats come out in the order of their second scans. On Example 1 that is `6 2`, and on Example 3 it is `4 1 5`. Both are wrong. It is easy to miss because many small tests happen to find the repeats in increasing order. The lesson: when the statement gives an output order, check where your list's order comes from.

The third wrong turn is the brute force: exact, but 10^10 comparisons at the limit.

> **Note:** In-place marking changes the input array. If the caller needs it afterwards, add 1 pass at the end: `a[i] = abs(a[i])`. In an interview, mention it before you are asked. "O(1) extra space" is a trade: you used the input's sign bits as your memory.

Can we avoid the sort? Yes, with the **offset** version of marking. Instead of a sign, add `n` to cell `v - 1` for every scan of `v`: `a[(a[i] - 1) % n] += n`. The original card is still `(a[i] - 1) % n + 1`. After the pass, a cell holds its original number plus `n` times its count. Since the original is at most `n`, a cell is **greater than `2n`** exactly when its number was scanned twice. Scan the cells by index and print `i + 1` for those cells: the output is increasing with no sort, O(n) in total. Here the largest cell value is `n + 2n = 3n = 3 · 10^5`, so an `int` is safe; the offset trick only overflows when counts can be large.

Both versions pass. The sign version is the one most people remember, and the sort is cheap; the offset version shows you can get the order for free.

**C++: sign marking, read with `abs`, then sort.**

```cpp
vector<int> twice;
for (int i = 0; i < n; i++) {
    int v = abs(a[i]);
    if (a[v - 1] < 0) twice.push_back(v);
    else a[v - 1] = -a[v - 1];
}
sort(twice.begin(), twice.end());
if (twice.empty()) cout << "NONE\n";
else {
    for (size_t k = 0; k < twice.size(); k++)
        cout << twice[k] << (k + 1 < twice.size() ? ' ' : '\n');
}
```

The `twice` list is the output itself, so it does not count against the O(1) extra space.

**Java: the same, with `Math.abs` and `Arrays.sort` on a prefix.**

```java
int[] twice = new int[n / 2 + 1];
int k = 0;
for (int i = 0; i < n; i++) {
    int v = Math.abs(a[i]);
    if (a[v - 1] < 0) twice[k++] = v;
    else a[v - 1] = -a[v - 1];
}
Arrays.sort(twice, 0, k);
StringBuilder out = new StringBuilder();
for (int j = 0; j < k; j++) {
    if (j > 0) out.append(' ');
    out.append(twice[j]);
}
if (k == 0) out.append("NONE");
System.out.println(out);
```

At most `n / 2` numbers can repeat, so `n / 2 + 1` boxes are enough. `Arrays.sort(twice, 0, k)` sorts only the filled part.

## Writing The Solution

If the hand run is clear, this part is short. Sanity checks first:

- Is every scan read as `abs(a[i])`?
- Does a positive cell get marked, and a negative cell mean "second scan"?
- Is each repeat recorded once (it is, because no number appears 3 times)?
- Are the repeats sorted before printing?
- Is `NONE` printed when the list is empty?
- In JavaScript, does the sort compare numbers, `(x, y) => x - y`, and not strings?

[[code-tabs]]

All 5 programs mark the first scan of each card by making its cell negative, record a card when its cell is found already negative, read every scan through `abs`, sort the repeats, and print them or `NONE`. JavaScript passes a number comparator to `sort`, because the default sort would put 10 before 9.

## Testing / Reflection

Let's run the code on Example 1 and watch the first and second scans.

[[visual:mess-card-dry-run]]

6 first scans mark 6 cells. 2 scans find their cells already negative, and those are the repeats, 6 then 2. The sort turns that into `2 6`.

**Time complexity:** O(n + k log k), where `k` is the number of repeats: 1 pass over the scans, then a sort of at most `n / 2` numbers. The offset version is O(n). For `n = 10^5` that is well under a million steps, against exactly 10^10 for the brute force.

**Space complexity:** O(1) extra besides the output list, since the marks live in the input's signs. A count array of size `n` is O(n) extra and passes just as well; tests cannot see the difference. The in-place version is the one to show when the interviewer asks for less memory.

Interesting observations:

- **"At most twice" is what makes 1 bit enough.** With 3 copies allowed, the third scan would also find a negative cell and report the number again.
- **The moment of detection is the second scan.** That is why the discovery order is the order of second scans.
- **Marking means every later read must undo the mark.** `abs` is part of reading, not an extra.
- **Sorting or index order, choose one.** A sign bit forces a sort; an offset count lets you read the answer in index order.
- **The same skeleton solves both badge problems.** Seen-once leaves a cell negative; the missing numbers are the positive cells, and the repeats are the cells found negative.

How we tested it:

- The count array brute force checked every small test.
- Tests where the second scans come in decreasing order of number catch a missing sort.
- Tests with many repeats make later scans read marked cells, which catches a missing `abs`.
- Tests with 0 repeats check `NONE`; tests with `n / 2` repeats give the longest answer.
- Tests with 10^5 scans make the counting brute force do 10^10 comparisons.
- Small tests where a scan marks its own cell, or where the 2 scans are side by side, check the simple cases.

Common mistakes:

- Reading `a[i]` without `abs` after marking started.
- Printing repeats in the order they were found.
- Printing a repeated number twice, once per scan, when the input could allow more copies.
- Sorting numbers as strings in JavaScript.
- Printing an empty line instead of `NONE`.
- Counting each number by scanning all scans, which is O(n^2).

Related problems in this chapter: `all-missing-badges` (the same marking, but reporting the cells that were never marked), `cyclic-sort-roll-calls` (placing each value at index `v - 1` with swaps), and `duplicate-by-cycle-walk` (finding a repeated number without changing the array at all, by treating it as a linked list).

Interview follow-ups:

- **What if a number could appear 3 or more times?** A sign has only 2 states. Record the repeat only when you make the cell "repeated", for example with the offset version: print `i + 1` for cells above `2n`, which means a count of 2 or more, and keep the cells 64-bit, since a count of `n` makes a cell as large as `n + n · n`.
- **What if you must not change the array?** Use a count array (O(n) memory), or sort a copy. If exactly 1 number repeats, Floyd's cycle walk finds it in O(1) space without changes, which is `duplicate-by-cycle-walk`.
- **What if the values are not from 1 to `n`?** The index trick needs that range. Otherwise use a hash set, or sort and compare neighbours.
- **Can you also list the missing numbers in the same pass?** Yes. After marking, the cells that are still positive are the missing numbers, exactly as in `all-missing-badges`.
- **Why not sort the input and compare neighbours?** That works in O(n log n) and finds repeats in increasing order, but it also changes the array, and it is slower than the marking pass.

**Revision card:** `v = abs(a[i])`; if `a[v - 1] < 0` then `v` is a repeat, else negate `a[v - 1]`. Sort the repeats, or print `NONE`. O(n + k log k), O(1) extra. Traps: no `abs`, discovery order.

**The first sighting leaves a mark in the value's own cell, and the second sighting finds it: read through `abs`, remember the promise "at most twice", and sort what you found.**
