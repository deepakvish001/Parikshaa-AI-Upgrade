## Problem

**Given 2 sorted lists `A` (length `n`) and `B` (length `m`), answer `q` queries. Each query names a stretch `A[l1..r1]` and a stretch `B[l2..r2]`; either one may be empty. Put the picked values together in sorted order, take the value at place `(t + 1) / 2` (the lower middle when the count `t` is even), and print it together with how many picked values equal it.**

```
Input:
6 5 3
2 4 4 7 9 12
1 4 5 8 10
2 5 1 4
5 6 2 5
1 6 4 3

Output:
4 3
8 1
4 2
```

Buyer 1 picks `4 4 7 9` from shelf A and `1 4 5 8` from shelf B. In 1 row that is `1 4 4 4 5 7 8 9`, so `t = 8` and the middle place is `(8 + 1) / 2 = 4`: price 4. 3 of the picked packets cost 4. Buyer 2 picks `9 12` and `4 5 8 10`, which is `4 5 8 9 10 12`; place 3 holds 8. Buyer 3 takes the whole of shelf A and an empty stretch `4 3` of shelf B: `2 4 4 7 9 12`, place 3 holds 4, and 2 packets cost 4.

## Understand The Problem

Let's not jump to code. This is a ⭐ stretch problem, and it is easy to get it almost right. So let's read it the slow way, 1 piece at a time.

- **2 shelves, each sorted.** Prices never go down from left to right, and **equal prices are allowed**, both on 1 shelf and across the 2 shelves.
- **A buyer picks a stretch of each shelf.** A stretch is a block of neighbouring places, from `l` to `r`, both included. It is not "the first few packets": it can start anywhere.
- **A stretch can be empty.** It is written as `l = r + 1`, for example `4 3`, or `7 6` on a shelf of 6 packets. The 2 stretches are never both empty, so there is always at least 1 packet.
- **The middle packet is at place `(t + 1) / 2`, rounded down.** For `t = 7` that is place 4, the true middle. For `t = 8` it is place 4 again, the **lower** of the 2 middle places 4 and 5. **This is important**: we never average 2 prices, and we never take the upper one.
- **The second number counts copies.** It is how many of the picked packets, on both stretches, have exactly the middle price. A packet with the same price **outside** the stretches does not count.

> **Note:** In an interview, the word "median" hides 3 different questions: the average of the 2 middle values, the lower middle, or the upper middle. Ask which one before writing a line, and say what each would give on a tiny case such as `4 5 8 9 10 12` (8.5, 8 or 9). Here the statement fixes it: the lower middle, a value that really sits on a shelf.

The shape of the program, before we know how to do the middle part:

```
read the 2 shelves
for each buyer:
    find the k-th smallest of the 2 stretches, with k = (t + 1) / 2
    count how many picked packets have that price
    print both
```

Now we know the input, the output, and roughly what happens in between.

### Questions about the input

- How long is a shelf? **From 1 to `10^5` packets.** So a stretch can have up to `10^5` packets, and 2 stretches together up to `2 · 10^5`.
- How many buyers? **Up to `10^5`.** This number decides everything: whatever we do per buyer is done up to `10^5` times.
- Are the shelves sorted? **Yes, non-decreasing.** This is the fact we will lean on.
- Can prices repeat? **Yes.** On 1 shelf and across both. Our searches must be exact about `<` and `≤`.
- How big is a price? **From 1 to `10^9`.** That fits in a 32-bit `int`, and we never add 2 prices, so `int` is enough.
- Can a stretch be empty? **Yes, 1 of them.** It can even sit after the last packet: `l = n + 1`, `r = n`.
- Can both be empty? **No.** So `t ≥ 1` and the middle always exists.

### Questions about the output

- What is printed per buyer? **2 integers on 1 line: the middle price and its count.**
- Is the middle price always one of the picked prices? **Yes,** because it is the price of a real packet at a real place in the row.
- How big is the count? **From 1 to `2 · 10^5`.** It is at least 1, because the middle packet itself has the middle price.

These questions are short, but each answer matters. "Equal prices allowed" means every comparison must be checked twice. "A stretch can start anywhere" means every index needs an offset. "1 stretch can be empty" means our search range must be exactly right at both ends.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's first solve a few inputs by hand. Every idea below will be tested on them.

**Example 1:** Sample 1, buyer 1: A stretch `4 4 7 9`, B stretch `1 4 5 8` → `4 3`.

**Why this example?** The count is even, the middle price 4 is shared by both shelves, and it has 3 copies split 2 and 1. It checks the lower middle, the ties and the count at once, and it is small enough to keep in our head.

**Example 2:** Sample 1, buyer 2: A stretch `9 12`, B stretch `4 5 8 10` → `8 1`.

**Why this example?** The 2 middle prices differ (8 and 9), so taking the upper middle gives a wrong answer here. All of the first 3 packets in the row come from B, so the A stretch gives nothing to the left part.

**Example 3:** Sample 2, buyer 2: A stretch empty (`3 2`), B stretch `9` → `9 1`.

**Why this example?** 1 stretch is empty. Any method that reads "the first packet of each stretch" without checking reads a packet that was never picked.

**Example 4:** A = `1 2 3`, B = `10 20 30`, both whole → `3 1`.

**Why this example?** Every A price is below every B price. The 3 smallest packets all come from A, so the answer sits at the very end of the A stretch. Searches that get their upper end wrong break here.

**Example 5:** A = `1 2 3 4 5 6 7` with the stretch `4 7`, B = `100 200` whole → `6 1`.

**Why this example?** The A stretch starts at place 4, not at place 1. A program that forgets where the stretch starts looks at `1 2 3` instead of `4 5 6` and prints 3.

Let's solve Example 1 the slowest honest way, from index 0 of each stretch, with 2 fingers, the way the merge step of merge sort does it. We need place `k = (8 + 1) / 2 = 4`.

- Fingers on A `4` and B `1`. `1 < 4`, take B's `1`. Place 1 is 1.
- Fingers on A `4` and B `4`. `4 ≤ 4`, take A's `4`. Place 2 is 4.
- Fingers on A `4` (the second one) and B `4`. Take A's `4`. Place 3 is 4.
- Fingers on A `7` and B `4`. `4 < 7`, take B's `4`. Place 4 is 4. Stop: the middle price is 4.

Then the count: the A stretch holds 2 packets priced 4 and the B stretch holds 1, so 3. The answer is `4 3`.

Look at what we took when we stopped: the **first 2 packets of the A stretch** and the **first 2 packets of the B stretch**. Not some scattered packets: a beginning of each stretch. That is no accident.

Observations:

- **The middle price is the k-th smallest picked price,** with `k = (t + 1) / 2` and `t = a + b`, where `a = r1 - l1 + 1` and `b = r2 - l2 + 1` are the 2 stretch lengths.
- **The k smallest packets are always a beginning of the A stretch plus a beginning of the B stretch.** If a packet of the A stretch is among the k smallest, every cheaper (earlier) packet of that stretch is too, because the stretch is sorted. So the k smallest are "the first `i` of A's stretch and the first `j` of B's stretch" for some `i + j = k`.
- **So 1 number decides everything: `i`.** Once we know how many come from A, we know `j = k - i`, and the middle price is the larger of the last packet taken from each side.
- **The count is a boundary question.** In a sorted stretch, the copies of a price form 1 block: from the first place with price `≥ med` to just before the first place with price `> med`. That is exactly the chapter's first and last occurrence idea.
- **At least `O(log)` work per buyer seems possible,** because we never need to look at more than a few packets if we can find `i` by halving.

### A wrong turn: the upper middle

A very common first try is to write the place as `t / 2 + 1`, because "the middle of 8 is between 4 and 5, take 5", or to mix 0-based and 1-based places and end up 1 place too far. Run it on Example 2: `t = 6`, so place `6 / 2 + 1 = 4`, which holds 9. The program prints **9. But this gives the wrong answer!** The answer is 8.

**Lesson: write the place formula down and test it on 1 odd and 1 even count before using it.** For `t = 7` both formulas give 4; only an even count shows the difference. `(t + 1) / 2` is the lower middle for every `t`, odd or even.

### A second wrong turn: merge the 2 shelves once

Here is a tempting shortcut: "merge both whole shelves into 1 big sorted list at the start, then answer every buyer from it". Run it on Example 5. The merged list is `1 2 3 4 5 6 7 100 200`. But the buyer picked only places 4 to 7 of shelf A, so `1 2 3` are not in the row at all. The k-th smallest of the merged list is the wrong packet: place 3 of the merged list is 3. The program prints **3. But this gives the wrong answer!** The answer is 6.

**Lesson: precomputing on the whole input only helps when every query sees the same set.** Here every buyer picks a different set, so the work must use the 2 stretches of that buyer.

### A third wrong turn: forget where the stretch starts

Suppose we already have the idea "find `i`, the number taken from A" and we search over places `0, 1, 2, ...` of the stretch. A very common slip is to read `A[i]` instead of `A[l1 - 1 + i]`. Run it on Example 5: the program believes the A stretch is `1 2 3 4`, finds that all of the 3 smallest come from it, and prints **3. But this gives the wrong answer!** The answer is 6.

**Lesson: when a search runs inside a part of an array, give the part a start, `s = l - 1`, and add it to every index.** Write `A[s1 + i]` everywhere, even in the line that builds the answer.

### A fourth wrong turn: count the copies on the whole shelf

Suppose the middle price is right, and we count its copies with 2 boundary searches over the **whole** shelf. On sample 1, buyer 3, the middle price is 4. Shelf A holds 2 fours and shelf B holds 1, so the program prints `4 3`. **But this gives the wrong answer!** Buyer 3 picked nothing from shelf B, so the count is 2.

**Lesson: the count asks the same question as the middle: about the picked packets only.** The boundary searches run on `[s1, s1 + a - 1]` and `[s2, s2 + b - 1]`, not on `[0, n - 1]`.

### Brute force

The plainest correct idea: for each buyer, copy both stretches into 1 list, sort it, take the packet at place `(t + 1) / 2`, and count how many packets of the list have its price.

```
for each buyer:
    picked = A[l1..r1] + B[l2..r2]
    sort picked
    med = picked[(t + 1) / 2 - 1]      (0-based)
    cnt = number of x in picked with x == med
    print med, cnt
```

It is clearly correct: sorting builds the exact row from the statement.

How slow is it? A buyer can pick up to `2 · 10^5` packets, and sorting them costs about `2 · 10^5 · 18 ≈ 3.6 · 10^6` steps. With `10^5` buyers that is about `3.6 · 10^11` steps. Even our largest tests, with about `2 · 10^4` buyers and stretches of about `4 · 10^4` packets, make this about `10^10` steps; the C++ version runs for more than 5 seconds on them, against a limit of 1 second.

### Better

We do not need to sort: both stretches are already sorted. The 2-finger walk from the hand run finds place `k` in `k` steps, and a scan of each stretch counts the copies.

```
for each buyer:
    x = l1 - 1, y = l2 - 1, taken = 0
    while taken < k:
        take the smaller of A[x] and B[y] (whichever exists), move that finger
        taken += 1
    med = the last packet taken
    count med in both stretches
```

That is `O(t)` per buyer, about `2 · 10^5` steps in the worst case, so about `2 · 10^10` steps for `10^5` buyers. Better than sorting by a factor of about 18, still far too slow. It also has a nasty detail: when 1 finger runs past the end of its stretch, we must take from the other side only, and that `if` is easy to get wrong.

So the question becomes: **can we find `i`, the number of the k smallest packets that come from A, without walking?**

### Optimal

Let's name the 2 stretches as their own small arrays, to keep the indexes short. Let `s1 = l1 - 1` and `s2 = l2 - 1` be their 0-based starts. Then the A stretch is `A[s1], A[s1 + 1], ..., A[s1 + a - 1]`, and we write `A'[x]` for `A[s1 + x]`; the same for `B'[y] = B[s2 + y]`. Every index below is an index **inside a stretch**.

**A guess and how to check it.** Guess that the first `i` packets of A' and the first `j = k - i` packets of B' are the k smallest. Draw a line after place `i` in A' and after place `j` in B'. Left of the lines we have exactly `k` packets. The guess is right when nothing on the right is cheaper than something on the left. Because both stretches are sorted, only the 4 packets next to the lines matter:

- `A'[i - 1]`, the last packet taken from A (if `i > 0`),
- `A'[i]`, the first packet of A left out (if `i < a`),
- `B'[j - 1]`, the last packet taken from B (if `j > 0`),
- `B'[j]`, the first packet of B left out (if `j < b`).

The split is right when **`A'[i - 1] ≤ B'[j]`** and **`B'[j - 1] ≤ A'[i]`**, each checked only when both packets exist. Inside 1 stretch the order is already right, so these 2 cross checks are all we need.

**Which values can `i` take?** We cannot take more than `a` packets from A, and not more than `k` in total, so `i ≤ min(a, k)`. We cannot take more than `b` from B, so `j = k - i ≤ b`, which means `i ≥ k - b`. And `i ≥ 0`. So:

```
max(0, k - b)  ≤  i  ≤  min(a, k)
```

This range is never empty: `k ≤ a + b` gives `k - b ≤ a`, and `k ≥ 1 > 0` gives `0 ≤ k`, so the lower end is never above the upper end. When a stretch is empty, the range shrinks to 1 value. For Example 3, `a = 0`, `b = 1`, `k = 1`: the range is `max(0, 0) = 0` to `min(0, 1) = 0`, so `i = 0` with no search at all.

**The predicate.** Define

```
good(i) = "B'[k - i - 1] ≤ A'[i]"     (the last B taken is not costlier than the first A left out)
```

and call `good(min(a, k))` true by definition: if `i = a`, nothing of A is left out; if `i = k`, nothing of B is taken.

**`good` is monotone.** When `i` grows by 1, `A'[i]` moves right on a sorted stretch, so it can only stay the same or grow. And `k - i - 1` moves left on B', so `B'[k - i - 1]` can only stay the same or shrink. So once `B'[k - i - 1] ≤ A'[i]` holds, it keeps holding. The values of `good` over the range look like `false false ... false true true ... true`. That is exactly the shape where the lesson's **first true** search works.

Let's see it on Example 1: `a = 4`, `b = 4`, `k = 4`, so `i` runs from `max(0, 0) = 0` to `min(4, 4) = 4`.

| i | j = k - i | B'[j - 1] | A'[i] | good(i) |
|---|---|---|---|---|
| 0 | 4 | 8 | 4 | false |
| 1 | 3 | 5 | 4 | false |
| 2 | 2 | 4 | 7 | true |
| 3 | 1 | 1 | 9 | true |
| 4 | 0 | - | - | true (by definition) |

The first true is `i = 2`: 2 packets from A (`4 4`) and 2 from B (`1 4`), the same split as the hand run.

**Claim: the first true `i` is a right split.** Call it `i*` and let `j* = k - i*`. We check both cross conditions.

1. `B'[j* - 1] ≤ A'[i*]`: this is `good(i*)` itself, which is true. (If `i* = min(a, k)`, one of the 2 packets does not exist and there is nothing to check.)
2. `A'[i* - 1] ≤ B'[j*]`: if `i*` is the lowest value of the range, then either `i* = 0` (no `A'[i* - 1]`) or `i* = k - b` (then `j* = b`, no `B'[j*]`), and there is nothing to check. Otherwise `i* - 1` is in the range and, because `i*` is the **first** true, `good(i* - 1)` is false: `B'[k - i*] > A'[i* - 1]`, which is `A'[i* - 1] < B'[j*]`. So the condition holds, even strictly.

So the split is right, and the k-th smallest is the largest packet on the left of the lines:

```
med = max(A'[i* - 1], B'[j* - 1])      (only the ones that exist)
```

On Example 1: `max(A'[1], B'[1]) = max(4, 4) = 4`.

**Ties do not hurt.** With equal prices there can be several right splits; Example 1 has `4` on both sides. The search picks 1 of them, and every right split has the same largest-left packet price, because the k-th smallest price of the row is 1 fixed number. So `med` is always correct, whichever right split we land on. Take A' = `4 4` and B' = `4 4` with `k = 2`: the splits `i = 0`, `i = 1` and `i = 2` are all right, and each gives the price 4. Our search probes `mid = 0` first, finds `B'[1] = 4 ≤ A'[0] = 4`, and stops with `i* = 0`: both packets from B, price 4, as it should be.

**The search in the closed template.** We search `i` over `[max(0, k - b), min(a, k) - 1]` and keep `ans = min(a, k)` as the default, because that value is true by definition and must never be probed: probing it would read `A'[a]`, a packet outside the stretch.

```
lo = max(0, k - b)
hi = min(a, k) - 1
ans = min(a, k)
while lo <= hi:
    mid = lo + (hi - lo) / 2
    j = k - mid
    if B[s2 + j - 1] <= A[s1 + mid]:
        ans = mid
        hi = mid - 1
    else:
        lo = mid + 1
```

**Every index stays inside its stretch.** Inside the loop, `mid ≤ min(a, k) - 1`, so `mid ≤ a - 1`: `A'[mid]` exists. And `mid ≤ k - 1` gives `j = k - mid ≥ 1`, while `mid ≥ k - b` gives `j ≤ b`: so `B'[j - 1]` exists. No sentinel values like "minus infinity" are needed. This is the reason for the careful range: it is not decoration, it is what keeps every read legal.

Let's run the search on Example 1. `lo = 0`, `hi = 3`, `ans = 4`.

- `mid = 1`, `j = 3`: is `B'[2] = 5 ≤ A'[1] = 4`? No. `lo = 2`.
- `mid = 2`, `j = 2`: is `B'[1] = 4 ≤ A'[2] = 7`? Yes. `ans = 2`, `hi = 1`.
- `lo = 2 > hi = 1`, stop. `i* = 2`.

Example 2: `a = 2`, `b = 4`, `t = 6`, `k = 3`. The range is `max(0, -1) = 0` to `min(2, 3) = 2`, so `lo = 0`, `hi = 1`, `ans = 2`.

- `mid = 0`, `j = 3`: is `B'[2] = 8 ≤ A'[0] = 9`? Yes. `ans = 0`, `hi = -1`. Stop.

`i* = 0`, `j* = 3`, so `med = B'[2] = 8`. All 3 left packets come from B, as we saw by hand.

Example 4: `a = b = 3`, `k = 3`. `lo = 0`, `hi = 2`, `ans = 3`. `mid = 1`: is `B'[1] = 20 ≤ A'[1] = 2`? No, `lo = 2`. `mid = 2`: is `B'[0] = 10 ≤ A'[2] = 3`? No, `lo = 3`. Stop with the default `ans = 3`: all 3 from A, and `med = A'[2] = 3`. The default did its job: the only true value was the one we never probe.

Example 5: `s1 = 3`, `a = 4`, `b = 2`, `t = 6`, `k = 3`. The range is `max(0, 1) = 1` to `min(4, 3) = 3`, so `lo = 1`, `hi = 2`, `ans = 3`. `mid = 1`, `j = 2`: is `B'[1] = 200 ≤ A'[1] = A[4] = 5`? No, `lo = 2`. `mid = 2`, `j = 1`: is `B'[0] = 100 ≤ A'[2] = A[5] = 6`? No, `lo = 3`. Stop: `i* = 3`, `med = A'[2] = A[5] = 6`. Because the code reads `A[s1 + mid]`, it sees `5` and `6`, not `2` and `3`.

**Now the count.** In a sorted stretch, the packets priced `med` form 1 block. Its first place is the **first** place with price `≥ med`, and the place just after its end is the **first** place with price `> med`. Both are first true searches on the stretch, with the default "1 past the end of the stretch":

```
first_at_least(arr, lo, hi, v):     # first idx in [lo, hi] with arr[idx] >= v, else hi + 1
    ans = hi + 1
    while lo <= hi:
        mid = lo + (hi - lo) / 2
        if arr[mid] >= v: ans = mid; hi = mid - 1
        else: lo = mid + 1
    return ans
```

`first_above` is the same with `>`. The copies in the A stretch are `first_above(A, s1, s1 + a - 1, med) - first_at_least(A, s1, s1 + a - 1, med)`, and the same for B. An empty stretch has `hi = lo - 1`, so both calls return `lo` and the difference is 0: no special case needed. On Example 1, in A' = `4 4 7 9`, the first `≥ 4` is place 0 and the first `> 4` is place 2, so 2 copies; in B' = `1 4 5 8`, places 1 and 2, so 1 copy; total 3.

> **Note:** The lesson's other way to write first true keeps `lo < hi` and a half-open range `[lo, hi)`, and C++ `lower_bound` / `upper_bound` or Python `bisect_left` / `bisect_right` work that way inside. They give the same 2 boundaries here. This chapter keeps the closed form `lo <= hi` with an explicit `ans`, and the default `ans = hi + 1` plays the role of "end of the range".

**Here is the per-buyer part in C++.** `firstAtLeast` and `firstAbove` are the 2 boundary searches above, each with the closed template.

```cpp
int s1 = l1 - 1, s2 = l2 - 1;
int a = r1 - l1 + 1, b = r2 - l2 + 1;
int k = (a + b + 1) / 2;
int lo = max(0, k - b);
int hi = min(a, k) - 1;
int ans = min(a, k);
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int j = k - mid;
    if (B[s2 + j - 1] <= A[s1 + mid]) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
int i = ans, j = k - i;
int med = 0;
if (i > 0) med = A[s1 + i - 1];
if (j > 0 && B[s2 + j - 1] > med) med = B[s2 + j - 1];
int cnt = firstAbove(A, s1, s1 + a - 1, med) - firstAtLeast(A, s1, s1 + a - 1, med);
cnt += firstAbove(B, s2, s2 + b - 1, med) - firstAtLeast(B, s2, s2 + b - 1, med);
```

`med` starts at 0, which is below every price (prices are at least 1), so the 2 `if` lines take the larger of the packets that exist. At least 1 of them exists, because `i + j = k ≥ 1`.

**And the same in Java.**

```java
int s1 = l1 - 1, s2 = l2 - 1;
int a = r1 - l1 + 1, b = r2 - l2 + 1;
int k = (a + b + 1) / 2;
int lo = Math.max(0, k - b);
int hi = Math.min(a, k) - 1;
int ans = Math.min(a, k);
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int j = k - mid;
    if (B[s2 + j - 1] <= A[s1 + mid]) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
int i = ans, j = k - i;
int med = 0;
if (i > 0) med = A[s1 + i - 1];
if (j > 0 && B[s2 + j - 1] > med) med = B[s2 + j - 1];
int cnt = firstAbove(A, s1, s1 + a - 1, med) - firstAtLeast(A, s1, s1 + a - 1, med);
cnt += firstAbove(B, s2, s2 + b - 1, med) - firstAtLeast(B, s2, s2 + b - 1, med);
```

The 2 programs are line for line the same; only `max` and `min` become `Math.max` and `Math.min`.

**How much work is this?** The partition search runs over at most `min(a, k)` values, so at most about 17 probes for `10^5`. Each of the 4 boundary searches is at most about 17 probes too. So about 85 probes per buyer, and about `8.5 · 10^6` for `10^5` buyers: tiny next to the `2 · 10^10` of the merge walk.

**Why not search on the price instead?** Another correct idea is to binary search the answer value `v` from 1 to `10^9`: count the picked packets with price `≤ v` (2 boundary searches), and find the first `v` where that count reaches `k`. It works, and it is the idea the next problem, `kth-across-three-counters`, builds on. But it costs about 30 value steps, each with 2 searches inside: about `30 · 2 · 17 ≈ 1000` probes per buyer instead of about 85. The partition search uses the structure better: it searches the **split**, which has only `min(a, k) + 1` possible values.

## Writing The Solution

If the split idea, its range and the 2 boundary searches are clear, the code is short. Sanity checks first:

- Do we compute `s1 = l1 - 1`, `s2 = l2 - 1`, `a = r1 - l1 + 1` and `b = r2 - l2 + 1`, and does an empty stretch give length 0?
- Is `k = (a + b + 1) / 2`, the lower middle, and not `(a + b) / 2 + 1`?
- Does the search start at `lo = max(0, k - b)` and end at `hi = min(a, k) - 1`, with `ans = min(a, k)` as the default?
- Does every read inside the search add the start: `A[s1 + mid]` and `B[s2 + j - 1]`?
- Do we build `med` only from packets that exist (`i > 0`, `j > 0`)?
- Do the 2 boundary searches run on the stretch `[s, s + len - 1]`, not on the whole shelf?
- Does sample 1 give `4 3`, `8 1`, `4 2`?

**About the input.** Up to `2 · 10^5` prices and `4 · 10^5` query numbers. In C++ use `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and collect the output in 1 string. In Java, the `In` class and a `StringBuilder`. In Python, read all of stdin at once with `sys.stdin.buffer.read().split()` and join the output lines at the end; printing `10^5` lines line by line is much slower.

**Why helper functions?** The 2 boundary searches are the same loop with `>=` and `>`. Writing them once, each with the closed template, means 2 tested functions instead of 4 copies of a loop; a slip like `>` where `>=` was meant is then fixed in 1 place. The partition search stays inline, because it reads 2 arrays with 2 starts.

**What the 5 versions share.** Every version does exactly the 3 steps: the partition search for `i`, the larger of the 2 last packets, and 4 boundary searches. The JavaScript version uses 1 helper with a `strict` flag for `>` or `>=`. The C version uses plain arrays from `malloc` and `scanf`; all values fit in `int`.

**Test it against the brute force.** A stress loop with shelves of 1 to 8 packets, prices from only 3 to 6 values (so ties are everywhere) and random stretches, some empty, finds every wrong turn above within a few tries. Choose few price values on purpose: with prices up to `10^9`, random tests almost never have ties, and the counting bugs stay hidden.

[[code-tabs]]

All 5 versions run the same partition search with the closed first true template, then 4 boundary searches for the count; only the reading and printing differ.

## Testing / Reflection

Let's run the code on Sample 1 and watch every probe of the partition search and every answer.

[[visual:shelf-median-dry-run]]

Buyer 1 needs 2 probes: `i = 1` is too small (`5 > 4`), `i = 2` is good (`4 ≤ 7`), so the split is 2 and 2 and the middle price is 4. Buyer 2 needs 1 probe: `i = 0` is already good (`8 ≤ 9`), so all 3 left packets come from B and the middle is 8. Buyer 3 needs no probe at all: with an empty B stretch the range is the single value `i = 3`. Then the boundary searches count 3, 1 and 2 copies.

**Time complexity:** O(n + m) to read the shelves, then O(log n + log m) per buyer: at most about 17 probes for the split and about 4 · 17 for the 2 counts. In total O(n + m + q (log n + log m)), about `10^7` basic steps at the limits.

**Space complexity:** O(n + m) for the 2 shelves, and O(1) extra per buyer. Nothing is copied.

Interesting observations:

- **The k smallest of 2 sorted lists are 2 beginnings.** That turns "find the k-th" into "find 1 number `i`", and a number with a monotone test is what binary search is for.
- **A split is checked with only 2 cross comparisons,** because the order inside each sorted stretch is already right.
- **The range of `i` does the work of sentinels.** Starting at `max(0, k - b)` and stopping before `min(a, k)` keeps every read inside the stretches, so no "minus infinity" or "plus infinity" values are needed.
- **Ties do not change the k-th value,** only which split we find. So we may pick any right split.
- **The count is 2 boundaries,** the chapter's first `≥` and first `>`, and an empty stretch needs no special case.

How we tested it:

- The brute force, copying and sorting, checked every small test.
- The samples and an even-count test with middle prices 1 and 9 catch the upper middle.
- Stretches that start late, like `4 7` on `1 2 3 4 5 6 7`, catch a search that forgets `s1` or `s2`.
- Shelves full of the same 3 prices, and a test where copies sit just outside the stretches, catch counting on the whole shelf.
- Stretches empty at both ends of a shelf (`1 0`, `n + 1 n`) and 1-packet stretches check the range of `i`.
- Shelves where every A price is below every B price, and the other way round, put the answer at the very end of a stretch.
- Tests with `n = m = 10^5`, a test with `10^5` buyers, and large tests with about `2 · 10^4` buyers over long stretches check the limits and catch the copy-and-sort brute force.

Common mistakes:

- Using `t / 2 + 1` (the upper middle) for an even count.
- Forgetting the starts `s1` and `s2` inside the search or when building `med`.
- Starting the search at 0 instead of `max(0, k - b)`, which reads past the end of the B stretch when B is short.
- Probing `i = min(a, k)`, which reads 1 packet past the end of the A stretch.
- Taking `max(A'[i - 1], B'[j - 1])` without checking that both exist.
- Counting copies of the middle on the whole shelves.

Related problems in this chapter: `kth-across-three-counters` (the k-th of 3 sorted lists, by a search on the value), `first-and-last-roll-call` (first and last place of a value, the 2 boundaries used for the count), `admission-cutoff-ties` (the k-th score and its ties on 1 list), and `register-span-between-names` (a count between 2 boundaries). From the previous chapter, `kth-of-two-sorted-lists` is the warm-up: the same split search, but always on the first `a` and `b` packets.

Interview follow-ups:

- **What if the average of the 2 middle prices is wanted?** Find the k-th and the (k + 1)-th (2 searches, or 1 search and a look at the 4 border packets), and add them in 64 bits: 2 prices of `10^9` add up to `2 · 10^9`, past the `int` limit.
- **What if `k` is given instead of the middle?** The same search with that `k`; the range `max(0, k - b)` to `min(a, k)` already handles every `k` from 1 to `t`.
- **Can we search over the shorter stretch only?** Yes, and many write it that way: swap the 2 stretches so that `a ≤ b`, then `i` runs over at most `a + 1` values. It saves a few probes and some care with the range, but our range already handles both orders.
- **What if there are 3 shelves?** The split now has 2 free numbers, so 1 binary search is not enough. Searching on the price with 3 counts works; that is `kth-across-three-counters`.
- **What if shelves change between buyers (packets added or sold)?** Sorted arrays then cost O(n) per change; a balanced tree or a Fenwick tree over prices is the next tool.

**Revision card:** `k = (a + b + 1) / 2`; first true over `i` in `[max(0, k - b), min(a, k)]` with `B[s2 + k - i - 1] ≤ A[s1 + i]` and default `min(a, k)`; `med` is the larger of the last packets taken; copies are (first `>`) − (first `≥`) on each stretch; O(log n + log m) per buyer.

**When a k-th element is spread over 2 sorted pieces, stop thinking about elements and think about the split: "how many come from the first piece" is 1 number with a monotone test, and the closed first true search finds it in a few probes.**
