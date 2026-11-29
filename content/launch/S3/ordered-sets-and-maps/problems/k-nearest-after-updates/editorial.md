## Problem

**A box holds different integers. Lines `insert v` and `erase v` change it. For each line `near x k`, print the `k` numbers in the box nearest to `x`, nearest first, the smaller number first on a tie, or all of them if fewer than `k` exist, or `NONE` if the box is empty.**

```
Input:
8
insert 10
insert 4
insert 20
insert 7
near 8 3
near 15 2
erase 7
near 7 5

Output:
7 10 4
10 20
4 10 20
```

With 4, 7, 10 and 20 in the box, the number 8 is 1 away from 7, 2 away from 10, 4 away from 4 and 12 away from 20. So `near 8 3` prints `7 10 4`. For 15, both 10 and 20 are 5 away, and the smaller 10 goes first. After 7 is taken out, `near 7 5` wants 5 numbers but the box holds only 3. It prints all 3: 4 and 10 are both 3 away (4 first), then 20.

## Understand The Problem

Let's not jump to code. First let's be sure what is printed.

Break the statement into parts:

- **The box is a set.** No number appears 2 times. `insert v` of a number already there changes nothing, and `erase v` of a number not there changes nothing.
- **"Nearest" means the smallest `|v − x|`.** It does not matter whether `v` is above or below `x`.
- **The order is fixed.** Sort by distance, and on equal distance by the number itself. So the line is unique: there is never a choice to make.
- **`x` itself may or may not be in the box.** If it is, its distance is 0 and it comes first.
- **`k` can be bigger than the box.** Then we print every number in the box, in the same order.

The shape of the solution, before we know it:

```
keep the box sorted -> for near x k, find where x would go -> walk outward, 1 number at a time, always taking the nearer side -> stop after k numbers or when both sides run out
```

> **Note:** The previous problem in this chapter, `closest-value-queries`, needed only the single nearest number. Here we need the first `k` of a whole ranking. The 2 neighbours of `x` are still the start, but now we keep walking, and both sides can run out in the middle of a walk.

### Questions about the input

- How many lines? **From 1 to 4 · 10^4.** The box can hold up to 4 · 10^4 numbers.
- How big is `k`? **From 1 to 4 · 10^4, and the sum of all `k` is at most 7 · 10^4.** This bound is important. It means the total output is small, so we can afford O(k) work per `near` line, but not O(size of the box).
- How big are the numbers? **From −2 · 10^9 to 2 · 10^9.** Each fits in a 32-bit `int`. But a distance does not: from −2 · 10^9 to 2 · 10^9 is 4 · 10^9, and an `int` holds at most 2147483647. **Distances need 64 bits**: `long long` in C++, `long` in Java.

### Questions about the output

- What do we print? **1 line per `near`**: numbers separated by single spaces, or `NONE`.
- How many numbers on a line? **`min(k, size of the box)`**, and `NONE` when that is 0.
- Is it unique? **Yes**, because of the tie rule.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at small cases by hand first.

**Example 1:** the first sample, ending in `7 10 4`, `10 20`, `4 10 20`.

**Why this example?** It has a tie (15 is 5 away from both 10 and 20) and a request for more numbers than the box holds. The last line also has a tie at its very first step: 4 and 10 are both 3 away from 7. Look at the first line, too: the 3 nearest to 8 are 7, then 10, then 4. The walk goes left, right, left. It does not take all of one side first.

**Example 2:** the box `−2000000000`, `1500000000`, `2000000000`, with `near 1000000000 3` and `near -1999999999 2` → `1500000000 2000000000 -2000000000` and `-2000000000 1500000000`.

**Why this example?** Every number fits in an `int`, but the distances do not. From 10^9 down to −2 · 10^9 is 3000000000. In an `int` that wraps around to −1294967296, which looks like the smallest distance of all. A program with `int` distances prints `-2000000000` first.

**Example 3:** `near 0 2` on an empty box, then the box `5`, `−5` with `near 0 4`, then after `erase 5`, `near 0 1` → `NONE`, `-5 5`, `-5`.

**Why this example?** The empty box must print `NONE`. Then 5 and −5 tie at distance 5, and the smaller −5 must come first. Asking for 4 numbers when there are 2 prints only 2. `erase 100` removes nothing and must not break anything.

### Brute force

The direct way: keep the box in any set. For each `near x k`, copy all numbers into a list, sort them by the pair `(|v − x|, v)`, and print the first `k`.

```
for each near x k:
    if box is empty: print NONE
    else:
        order = sort(box, key = (abs(v - x), v))
        print the first min(k, len(order)) of order
```

Why is it correct? Sorting by the pair is the definition of the order in the statement: first by distance, then by the number. The first `k` of that list are exactly what we must print.

How fast is it? Each `near` line sorts the whole box: O(n log n) for a box of `n` numbers. With 2 · 10^4 numbers in the box and 2 · 10^4 `near` lines, that is 2 · 10^4 sorts of 2 · 10^4 numbers, billions of comparisons. Our C++ version of it ran for more than 12 seconds on such a test. We keep it to check small tests.

The problem is that we sort everything, but we only print `k` numbers, and `k` is usually tiny. We need a way to produce the ranking from the front, 1 number at a time, without touching the rest.

### Optimal

**Step 1: the nearest numbers sit around `x`.** Imagine the box in sorted order, and mark the spot where `x` would go. Everything to the left is smaller than `x`, everything to the right is at least `x`.

On the left side, the numbers get farther from `x` as we move left. If `a < b < x`, then `x − a > x − b`. On the right side they get farther as we move right. So the nearest number of the left side is the one just left of the spot, and the nearest of the right side is the one just right of it. The overall nearest is one of these 2.

**Step 2: the `k` nearest are a window around the spot.** Here is the key fact. Suppose a number `a` on the left is among the `k` printed. Then every number between `a` and `x` is nearer than `a` (strictly, since the numbers are different), so it is printed before `a`. The same holds on the right. So the printed numbers are always: some numbers just left of the spot, with no holes, and some numbers just right of it, with no holes. They form 1 window around `x`.

That gives a walk. Keep 2 pointers:

- `l`: the next unused number on the left (the largest number below the window);
- `r`: the next unused number on the right (the smallest number above the window).

At each step the next number in the ranking is either the one at `l` or the one at `r`: any other unused number is farther than one of them, by Step 1. So we compare the 2, take the nearer one, and move only that pointer outward. We repeat `k` times, or until both pointers have run off the ends.

**Step 3: the tie rule.** When both are equally near, which goes first? The one at `l` is below `x` and the one at `r` is at least `x`, so the one at `l` is the smaller number. The statement says the smaller goes first, so on a tie we take the left. In code that is `<=`:

```
take left  if  x - left <= right - x
```

With `<` instead, a tie would go to the right, the larger number, and Example 1 would print `20 10` for `near 15 2`.

Can a tie happen between 2 numbers on the same side? No. On 1 side the distances are all different, because the numbers are all different. So `<=` between the 2 pointers is the whole tie rule.

**Step 4: where do the pointers start?** In C++, `lower_bound(x)` returns the smallest number at least `x`. That is the first number on the right side, so `r` starts there. The first number on the left is the one just before it. We keep the left pointer as an iterator `l` that starts equal to `r`, and we read the left number as `*prev(l)`. When we take it, we do `--l`.

```cpp
auto r = vals.lower_bound(x);
auto l = r;
for (int got = 0; got < k && (l != vals.begin() || r != vals.end()); got++) {
    long long w;
    if (r == vals.end() || (l != vals.begin() && x - *prev(l) <= *r - x)) {
        --l;
        w = *l;
    } else {
        w = *r;
        ++r;
    }
    // print w
}
```

Why keep `l` "1 past" the left number, instead of pointing right at it? Because a `set` iterator cannot point before `begin()`. When the left side is used up, the left pointer must say "nothing left". With our layout, that is `l == vals.begin()`, a valid iterator. If we pointed directly at the left number, "nothing left" would need an iterator before `begin()`, and `prev(begin())` is undefined behaviour. The same layout is how `reverse_iterator` works inside the standard library.

Read the condition carefully. We take the right number when the left side is empty, or when the right side is not empty and is strictly nearer. We take the left number when the right side is empty, or when the left side is not empty and is at least as near. Every `*prev(l)` is guarded by `l != vals.begin()`, and every `*r` by `r != vals.end()`. The order of the tests matters: `r == vals.end() ||` comes first, so `*r` is read only when `r` is valid. And `l != vals.begin() &&` comes before `*prev(l)`, so `prev` is called only when it is allowed.

The loop also stops when both sides are empty, so a `k` bigger than the box is handled with no special case.

**Step 5: the types.** `x − *prev(l)` and `*r − x` can each be up to 4 · 10^9. We store the numbers as `long long` in the set, so every difference is computed in 64 bits. If you store them as `int`, cast before you subtract: `(long long)x - *prev(l)`. Writing `(long long)(x - *prev(l))` is too late, because the subtraction has already overflowed in `int`.

Let's run it on Example 1. The box is `4 7 10 20`.

- `near 8 3`: `lower_bound(8)` is 10, so the right pointer is at 10 and the left number is 7. Compare 8 − 7 = 1 with 10 − 8 = 2: take 7. Now the left number is 4. Compare 8 − 4 = 4 with 2: take 10. Now the right number is 20. Compare 4 with 20 − 8 = 12: take 4. We have 3. Print `7 10 4`.
- `near 15 2`: `lower_bound(15)` is 20. The left number is 10. Compare 15 − 10 = 5 with 20 − 15 = 5: a tie, `<=` takes the left, 10. Now the left number is 7. Compare 8 with 5: take 20. Print `10 20`.
- `erase 7`: the box is `4 10 20`.
- `near 7 5`: `lower_bound(7)` is 10. The left number is 4. Compare 3 with 3: a tie, take 4. Now the left side is empty (`l == begin()`), so take 10, then 20. Now both sides are empty, and the loop stops after 3 numbers. Print `4 10 20`.

All 3 lines match.

**Why is it correct?** We prove an invariant: before each step, the numbers taken so far are exactly the first numbers of the ranking, in order, and they fill the window between the 2 pointers.

- At the start nothing is taken, and the window is empty: both pointers sit at the spot of `x`. True.
- At a step, every unused number lies outside the window, either left of `l` or right of `r`. By Step 1, the nearest unused number on the left is the one at `l`, and on the right the one at `r`. So the next number of the ranking is one of the 2. Our comparison, with the tie rule of Step 3, picks exactly the one the ranking puts first. Taking it extends the window by 1 on that side. The invariant holds again.

After `min(k, n)` steps we have printed the first `min(k, n)` numbers of the ranking, which is the answer.

**How fast is it?** Each `near` line does 1 `lower_bound` in O(log n), then at most `k` steps. Each step is O(1) work plus 1 iterator move. A `++` or `--` on a `set` iterator can walk a few tree nodes, but over a run of moves it averages to O(1) per move. So 1 line costs O(log n + k). Over all lines that is O(q log n + sum of k). With the bound "sum of `k` ≤ 7 · 10^4", that is well under 10^6 steps. `insert` and `erase` are O(log n) each.

> **Note:** The bound on the sum of `k` is not decoration. Without it, 4 · 10^4 lines of `near x 40000` would need to print 1.6 · 10^9 numbers, and no method could do that in time. When a problem gives a bound on a sum, it is usually telling you that O(that sum) work is allowed.

**Java: `TreeSet`, `lower`, `ceiling`, `higher` and `null`.** Java has no iterator you can move both ways and compare to `begin()`. Instead it has methods that return the neighbour value directly, or `null`:

- `lower(x)`: the largest number `< x`, or `null`.
- `ceiling(x)`: the smallest number `≥ x`, or `null`.
- `higher(v)`: the smallest number `> v`, or `null`.

```java
Integer lo = vals.lower(x), hi = vals.ceiling(x);
for (int got = 0; got < k && (lo != null || hi != null); got++) {
    int w;
    if (hi == null || (lo != null && (long) x - lo <= (long) hi - x)) {
        w = lo;
        lo = vals.lower(lo);
    } else {
        w = hi;
        hi = vals.higher(hi);
    }
    // print w
}
```

`lo` and `hi` must be `Integer`, not `int`, because they can be `null`. A `null` here plays the part of `l == begin()` or `r == end()` in C++. Every use of `lo` in arithmetic is guarded by `lo != null`, and every use of `hi` by `hi != null`. If we wrote `int lo = vals.lower(x);`, Java would try to unbox `null` into an `int` and throw `NullPointerException` at once.

`(long) x - lo` casts `x` to `long` first, so `lo` is unboxed and widened to `long`, and the subtraction happens in 64 bits. Each step calls `lower` or `higher`, which is O(log n). So the Java walk is O(k log n) per line instead of O(k), still tiny with the bound on the sum of `k`.

**Python and JavaScript: a sorted list.** Neither has a sorted set. We keep the box as a sorted list, and `bisect_left(vals, x)` plays `lower_bound`. The 2 pointers are plain indexes: `a` starts at `bisect_left(vals, x) − 1` and moves down, `b` starts at `a + 1` and moves up. "The left side is empty" is `a < 0`, "the right side is empty" is `b == len(vals)`. `insert` and `erase` shift the list, O(n) each, but with 4 · 10^4 lines that is a fast memory copy. Python integers never overflow. In JavaScript every distance stays below 4 · 10^9, far below 2^53, so a plain `Number` is exact.

**C: a Fenwick tree.** C has no sorted set either. The C reference reads all lines first, sorts the different numbers, and marks the ones in the box in a Fenwick tree. If `t` numbers in the box are below `x`, the left pointer is the `t`-th number and the right pointer the `(t + 1)`-th. Walking is just changing these ranks, and each rank is turned into a number by an O(log n) search.

### The tempting wrong turns

**Wrong turn 1: `int` distances.** All inputs fit in `int`, so `int dl = x - *prev(l)` looks safe.

**But this gives the wrong answer!** On Example 2, `x = 10^9` and the left number is −2 · 10^9. The true distance 3000000000 wraps around to −1294967296, which is "nearer" than the right number's 500000000. The program takes −2 · 10^9 first and prints `-2000000000 1500000000 2000000000`. For `near -1999999999 2` the right distance overflows instead, and it prints `1500000000 2000000000`, which misses the number only 1 away. In Java an `int` wraps the same way, silently. In C++ signed overflow is undefined behaviour, which is even worse.

**Wrong turn 2: `<` instead of `<=`.** Writing "take the left only if it is strictly nearer" sends every tie to the right, the larger number. On Example 1 it prints `20 10` for `near 15 2` and `10 4 20` for `near 7 5`. On Example 3 it prints `5 -5`. The rule "smaller first" is exactly "left first", because the left number is always below `x`.

**Wrong turn 3: guard only 1 side.** A Java walk that checks `hi == null` but forgets `lo != null` looks fine in many tests, because the left side usually has numbers. It breaks when the left side runs out. On Example 1, `near 7 5` takes 4, and then `lower(4)` is `null`. The next step computes `x - lo` with `lo == null`, Java unboxes the `null`, and the program dies with `NullPointerException`: a runtime error. Limiting the loop to `min(k, size)` steps does not help, because 1 side can run out while the other still has numbers. In C++ the same mistake is calling `prev(l)` when `l == begin()`, which is undefined behaviour and may print garbage without any error.

**Wrong turn 4: walk only 1 side.** "Start at `lower_bound(x)` and take the next `k` numbers to the right" ignores the left side completely. On Example 1, `near 8 3` would print `10 20` and miss 7, the nearest of all. The left side matters at every step, not only the first.

**Wrong turn 5: sort the whole box for every line.** That is the brute force. It gives right answers, but our test with 2 · 10^4 numbers and 2 · 10^4 `near` lines catches it with TLE.

> **Note:** The tie rule and the walking direction fit together here only because the left side is always smaller. If the statement said "on a tie, the larger number first", the fix would be just `<` instead of `<=`. Always check which side your tie rule favours before you pick the comparison.

## Writing The Solution

The plan is clear, so the code is short. Sanity checks first:

- Does an empty box print `NONE`?
- Does the right pointer start at `lower_bound(x)`, and the left pointer just before it?
- Is every `*prev(l)` guarded by `l != begin()` and every `*r` by `r != end()` in C++, and every use of `lo` and `hi` by a `null` test in Java?
- Is a tie sent to the left with `<=`?
- Are the distances computed in 64 bits?
- Does the loop stop when both sides are empty, so a big `k` is safe?
- Are the numbers on a line separated by single spaces, with no space at the end?

[[code-tabs]]

The C++ and Java code match line by line: handle the empty box, find the start with `lower_bound` (`lower` and `ceiling` in Java), then a loop that takes the nearer side and moves that pointer. Python and JavaScript do the same with 2 indexes into a sorted list, and C with 2 ranks in a Fenwick tree.

> **Note:** We build each line in a string and print the whole output once at the end. With up to 7 · 10^4 numbers to print, printing them 1 at a time with `cout << ... << endl` would flush the stream every time and be slow.

## Testing / Reflection

Let's run the code on Example 1. Watch the 2 pointers `a` and `b` move outward through the sorted box, and see the tie at 15 go to the left.

[[visual:k-nearest-dry-run]]

For `near 8 3` the pointers start on 7 and 10. The walk takes 7, 10 and 4: left, right, left. For `near 15 2` they start on 10 and 20, and the tie goes to 10. After 7 is taken out, `near 7 5` takes the tie 4, then the left pointer has run off the start, so it takes 10 and 20 from the right. Then both pointers have run off, and the line has 3 numbers, not 5.

**Time complexity:** O(log n + k) per `near` line in C++ (O(k log n) in Java, where each step is a `lower` or `higher` call), and O(log n) per `insert` and `erase`. Over the whole input that is O(q log n + sum of k), well under 10^6 steps. The brute force sorts the whole box every time: billions of comparisons on the largest tests.

**Space complexity:** O(n) for the set, plus the output.

Interesting observations:

- **Ranked from the middle.** Sorting by distance from `x` is the same as merging 2 sorted lists: the left side read leftwards and the right side read rightwards. The walk is exactly that merge.
- **The window has no holes.** Because the numbers are different, the `k` nearest always fill a block around `x`. That is why 2 pointers are enough.
- **"1 past" pointers avoid `prev(begin())`.** Keeping the left iterator 1 place to the right of the left number turns "the left side is empty" into the safe test `l == begin()`.
- **`null` is Java's `end()`.** `lower`, `higher`, `floor` and `ceiling` return `null` at the edges. Every one of them needs a check before the result is used as a number.

How we tested it:

- The brute force, which sorts the whole box for every line, checked every small test.
- Small tests with numbers from −10 to 10 have many ties and many walks that run off both ends.
- "Ties" tests put the numbers on a grid and `x` exactly halfway, so the `<=` decides most lines.
- "Wide" tests put numbers near −2 · 10^9 and 2 · 10^9, so distances pass 2^31 − 1.
- "Edges" tests ask for `x` far below or far above every number, so 1 side is empty from the start. They catch a missing `null` check.
- "Bigk" tests ask for more numbers than the box holds.
- "Sortall" tests fill the box with 2 · 10^4 numbers and then ask 2 · 10^4 `near` lines. They catch the sort-everything method with TLE.

Common mistakes:

- Computing distances in `int`.
- Using `<` and sending ties to the larger number.
- Reading `*prev(l)` without checking `l != begin()`, or `*r` without checking `r != end()`.
- In Java, storing `lower(...)` in an `int`, or using `lo` before checking it for `null`.
- Walking only to the right of `lower_bound(x)`.
- Forgetting that the box can hold fewer than `k` numbers.

Related problems in this chapter: `closest-value-queries` (only the single nearest number, the first step of this walk) and `floor-price-lookup` (the largest number at most `x`, the left neighbour alone).

Interview follow-ups:

- **What if the box can hold repeated numbers?** Use a `multiset`. Equal numbers have equal distance, so they come out 1 after another, and the walk is the same. Remember that `erase(v)` on a `multiset` removes every copy; to remove 1, use `erase(find(v))`.
- **What if the box never changes?** Sort it once into an array and use 2 indexes, like the Python reference. Then each line is O(log n + k) with no tree at all.
- **What if you only need the `k`-th nearest, not all `k`?** You can binary search on the distance `d`: count the numbers in `[x − d, x + d]` with 2 searches, and find the smallest `d` where the count reaches `k`. That is O(log n · log(range)) per line, independent of `k`, if the structure can count in a range (a sorted array can, a plain `set` cannot).
- **What if the ranking uses a different distance, say only numbers above `x` count?** Then there is only 1 side, and the answer is simply the next `k` numbers from `lower_bound(x)`.
- **What if numbers are points in 2 dimensions?** The window idea breaks, because "nearer" no longer follows a single sorted order. That needs a k-d tree or other spatial structure, well beyond this chapter.

**Revision card:** `r = lower_bound(x)`, `l = r`; repeat `k` times: if `l != begin()` and (`r == end()` or `x − *prev(l) <= *r − x`) take `*--l`, else take `*r++`; stop when both sides are empty; ties go left with `<=`; distances in 64 bits; Java uses `lower`/`higher` and checks `null`; O(log n + k) per line.

**Start at lower_bound, walk outward on the nearer side, send ties left, and check each edge before you step past it.**
