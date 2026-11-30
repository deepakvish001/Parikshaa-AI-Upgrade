## Problem

**A bus route has `n` stops. `m` groups each say "`x` passengers are on board from stop `l` to stop `r`, both included". Print the number of passengers on the bus at every stop, from stop 1 to stop `n`.**

```
Input:
5 3
1 3 4
2 5 3
4 4 2

Output:
4 7 7 5 3
```

The group of 4 is on board at stops 1, 2 and 3. The group of 3 is on board at stops 2, 3, 4 and 5. The group of 2 is on board only at stop 4. So stop 1 has 4, stops 2 and 3 have `4 + 3 = 7`, stop 4 has `3 + 2 = 5`, and stop 5 has 3.

## Understand The Problem

Let's not jump to code. Let's first pin down what one group does to the answer.

A group `(l, r, x)` **adds `x` to every stop from `l` to `r`**. Not to 1 stop: to a whole block of stops. That is a **range update**. The answer we print is the final value of every stop after all `m` range updates. We never have to answer a question in the middle; we only print once, at the end.

That last point matters a lot. If we had to print the load after every group, the problem would be harder. Here all the updates come first, and all the reading comes after. That order is exactly what a **difference array** is made for.

The details that decide the output:

- **Both ends are included.** A group with `l = 2, r = 3` is on board at stop 2 and at stop 3. It is gone at stop 4.
- **Every stop is printed,** also the stops where nobody is on board. Those print 0.
- **Stops are numbered from 1.** Stop `n` is the last stop, and a group may ride right up to it.
- **The groups can overlap in any way:** one inside another, 2 that share a few stops, 2 that touch end to start, or many on the very same stops.

The shape of the solution, before we know it:

```
read n, m -> for every group (l, r, x): note "x more people on stops l..r" -> work out every stop's load -> print n numbers
```

The whole question is how to "note" a group cheaply, and how to turn the notes into loads.

> **Note:** Before coding a range problem, ask 2 things: do the updates and the questions come mixed, or all updates first? And is the range inclusive at both ends? Here the answers are "all updates first" and "yes, both ends". Those 2 answers pick the tool and the `+1`.

### Questions about the input

- How many stops? **From 1 to 10^5.**
- How many groups? **From 1 to 10^5.** There is always at least 1 group.
- Can `l` equal `r`? **Yes.** Then the group is on board at 1 stop only.
- Can `r` be `n`? **Yes.** A group may ride to the last stop. Keep this one in mind; it decides the size of an array later.
- How big is `x`? **From 1 to 1000.** Never 0, never negative.

### Questions about the output

- How big can a load be? **At most `10^5 · 1000 = 10^8`,** when every group is on board at the same stop with 1000 people. That fits in a 32-bit `int` (up to about `2.1 · 10^9`), but a 64-bit type costs nothing here and keeps the habit.
- Can a load be 0? **Yes,** at a stop no group covers.
- How many numbers do we print? **Exactly `n`,** on 1 line.

Short questions, but each one changes the code: the array size, the `+1` at the end of a range, and what to print for an empty stop.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 5`, groups `(1, 3, 4)`, `(2, 5, 3)`, `(4, 4, 2)` → `4 7 7 5 3`.

**Why this example?** It has the 3 kinds of group we will meet: one that starts at stop 1, one that rides to the last stop, and one that covers 1 stop. Two groups overlap on stops 2 and 3. It is small enough to keep in your head.

**Example 2:** `n = 6`, groups `(1, 6, 10)`, `(3, 3, 5)` → `10 10 15 10 10 10`.

**Why this example?** The first group covers the whole route, from stop 1 to stop `n`. Any solution that keeps an array 1 box too small breaks here, because the group's "gone" point is stop 7, past the last stop.

**Example 3:** `n = 4`, group `(2, 3, 7)` → `0 7 7 0`.

**Why this example?** There are empty stops on both sides of the group. The program must still print them, as 0.

Let's start from stop 1 on Example 1 and fill the loads by hand, group by group:

- Start: `0 0 0 0 0`.
- Group `(1, 3, 4)`: add 4 to stops 1, 2, 3 → `4 4 4 0 0`.
- Group `(2, 5, 3)`: add 3 to stops 2, 3, 4, 5 → `4 7 7 3 3`.
- Group `(4, 4, 2)`: add 2 to stop 4 → `4 7 7 5 3`.

That is the brute force in words: for every group, walk its stops and add `x` to each.

Observations:

- **A group touches a block of stops, but the block has only 2 "edges":** the stop where the group appears (`l`) and the first stop where it is gone (`r + 1`).
- **Between those edges nothing changes.** If you walk from stop to stop, the load only changes at a stop where some group gets on or some group has just left.
- **We read every load only once, at the end.** So we can afford 1 pass over all stops after the updates.
- **Each group is independent.** The order of the groups does not change the final loads, because addition does not care about order.

### Brute force

The plain way adds every group stop by stop.

```
load = [0] * (n + 1)
for each group (l, r, x):
    for i = l to r:
        load[i] = load[i] + x
print load[1..n]
```

This is clearly correct: after the loop, `load[i]` is the sum of `x` over exactly the groups whose range contains `i`.

How slow is it? A group costs `r - l + 1` additions, up to `n`. With `m` groups that is up to `n · m` additions. At the limits, `10^5 · 10^5 = 10^10`. Even C++ at about `10^9` simple steps per second needs around 10 seconds, and the limit is 1 second. Our big tests are built so that 9 · 10^4 groups each ride almost all 10^5 stops, about 9 · 10^9 additions, and the direct add really runs out of time there. On small tests it is a fine checker, and it is our `brute.py`.

> **Note:** The brute force is slow only when the ranges are long. Random ranges are about `n / 3` long on average, so random tests are already heavy, but the worst case is many groups that each cover nearly the whole route. A good test set builds exactly that case on purpose.

### Optimal

Let's use the observation about edges. Instead of writing `x` into every stop of the block, we write down only **where the load goes up and where it comes down**.

Keep an array `d`, all zeros. For a group `(l, r, x)`:

```
d[l]     += x     // from stop l on, x more people
d[r + 1] -= x     // from stop r + 1 on, those x people are gone
```

Then the load at stop `i` is the **running total** of `d` up to `i`:

```
load[i] = d[1] + d[2] + ... + d[i]
```

Why does that work? Look at one group alone. In the running total, its `+x` is picked up at stop `l` and stays in for every stop after it. Its `-x` is picked up at stop `r + 1` and cancels the `+x` from there on. So the group adds `x` to the stops `l, l + 1, ..., r` and 0 to every other stop. That is exactly its range. With many groups, the running total is just the sum of each group's effect, since addition does not care about order.

This is the reverse of a prefix sum. A prefix sum turns an array into running totals. A difference array stores the **changes**, and a prefix sum of the changes gives the values back.

Now the 2 places where the indices can go wrong.

**Where does the `-x` go?** At `r + 1`, not at `r`. The group is still on board at stop `r`. The first stop where it is gone is `r + 1`. A quick check: a group with `l = r = 4` must add `x` to stop 4 only. With `d[4] += x` and `d[5] -= x`, the running total at stop 4 is `+x` and at stop 5 it is back to 0. With `d[4] -= x` instead, `+x` and `-x` land in the same box and the group vanishes.

**How big is `d`?** A group with `r = n` writes `d[n + 1]`. With stops numbered 1 to `n`, the boxes used are `d[1]` to `d[n + 1]`, so `d` needs **`n + 2` boxes** (indices 0 to `n + 1`; box 0 stays unused). We never read `d[n + 1]` in the running total, since we stop at stop `n`, but we must be allowed to write it.

Let's walk Example 1. `n = 5`, so `d` has 7 boxes, `d[0..6]`, all 0.

- Group `(1, 3, 4)`: `d[1] += 4`, `d[4] -= 4`. Now `d = 0 4 0 0 -4 0 0`.
- Group `(2, 5, 3)`: `d[2] += 3`, `d[6] -= 3`. Now `d = 0 4 3 0 -4 0 -3`.
- Group `(4, 4, 2)`: `d[4] += 2`, `d[5] -= 2`. Now `d = 0 4 3 0 -2 -2 -3`.

The second group wrote `d[6]`, the box past the last stop. Now the running total:

- Stop 1: `0 + 4 = 4`.
- Stop 2: `4 + 3 = 7`.
- Stop 3: `7 + 0 = 7`.
- Stop 4: `7 + (-2) = 5`. Here the 4 people from the first group left (`-4`) and the 2 people of the third group came (`+2`), together `-2`.
- Stop 5: `5 + (-2) = 3`. The third group left.

We print `4 7 7 5 3`, the same as by hand. `d[6] = -3` was never read: it says "the second group is gone after stop 5", and there is no stop 6.

**Why is it correct?** For a fixed stop `i`, the running total `d[1] + ... + d[i]` adds `+x` for every group with `l ≤ i`, and `-x` for every group with `r + 1 ≤ i`, that is `r < i`. A group with `l ≤ i` and `r < i` has both, and they cancel. What is left is `+x` for each group with `l ≤ i ≤ r`, which is exactly the load at stop `i`.

Now the tempting wrong turns.

The first is `d[r] -= x`. It feels natural, because the group's range "ends at `r`". On Example 1 it gives `4 7 3 3 0` instead of `4 7 7 5 3`. **But this gives the wrong answer!** Every group is missing from its own last stop. The lesson: the minus goes on the **first stop outside** the range. Say it as "on at `l`, gone at `r + 1`", and the `+1` writes itself.

The second wrong turn is the array size. Many people write `d` of size `n + 1`, because the stops go to `n` and "1-based needs `n + 1`". Then Example 2, where a group rides to stop 6 = `n`, writes `d[7]` in an array whose last box is `d[6]`. In Java that throws `ArrayIndexOutOfBoundsException` and the program crashes. In C++ it writes outside the array, which is undefined behaviour: the program may crash, or it may quietly break another variable and print wrong numbers on some tests only. The lesson: count the largest index you **write**, not the largest index you print.

> **Note:** A difference array over positions `1..n` needs `n + 2` boxes in 1-based code (`d[n + 1]` gets written), or `n + 1` boxes in 0-based code (positions `0..n-1`, and `d[n]` gets written). Either way, one more box than the number of positions.

The third wrong turn is to keep the brute force because "the numbers are small". `x ≤ 1000` and the loads fit in an `int`, so it looks like an easy problem. But the cost is in the length of the ranges, not in the size of the numbers. 10^5 groups over 10^5 stops is 10^10 steps, no matter how small `x` is.

**C++: difference array of `n + 2` boxes, then a running total.**

```cpp
vector<long long> d(n + 2, 0);
for (int j = 0; j < m; j++) {
    int l, r;
    long long x;
    cin >> l >> r >> x;
    d[l] += x;
    d[r + 1] -= x;
}
long long run = 0;
for (int i = 1; i <= n; i++) {
    run += d[i];
    cout << run << (i == n ? '\n' : ' ');
}
```

`d[r + 1]` with `r = n` is `d[n + 1]`, the last box of `n + 2`. Nothing goes out of range.

**Java: the same with `long[]`.**

```java
long[] d = new long[n + 2];
for (int j = 0; j < m; j++) {
    int l = in.nextInt(), r = in.nextInt();
    long x = in.nextLong();
    d[l] += x;
    d[r + 1] -= x;
}
StringBuilder out = new StringBuilder();
long run = 0;
for (int i = 1; i <= n; i++) {
    run += d[i];
    out.append(run).append(i == n ? '\n' : ' ');
}
System.out.print(out);
```

A new `long[]` in Java is filled with 0, so no extra loop is needed. The `StringBuilder` collects all `n` numbers and prints once, because 10^5 separate `System.out.print` calls would be slow.

## Writing The Solution

If the walk-through is clear, this part is short. Sanity checks first:

- Does `d` have `n + 2` boxes, so that `d[n + 1]` exists?
- Is the plus at `d[l]` and the minus at `d[r + 1]`?
- Does the running total start at 0 and run from stop 1 to stop `n`?
- Are all `n` loads printed, the zeros too, on 1 line?
- Is the output built in one buffer, not printed number by number with a slow call?

[[code-tabs]]

All 5 programs read the groups, do 2 writes per group, and then make 1 pass that keeps a running total and prints it at every stop. C++ and Java collect the output in a string buffer; C prints with `printf`, which is buffered; Python and JavaScript join the numbers into 1 line. The loads fit in 32 bits, but every program uses a 64-bit type or a JavaScript number, which is exact far beyond 10^8.

## Testing / Reflection

Let's run the code on Example 1 and watch the 3 groups become 6 writes, and the writes become 5 loads.

[[visual:boarding-dry-run]]

After the 3 groups, `d` is `0 4 3 0 -2 -2 -3`. The running total walks it from stop 1: 4, 7, 7, 5, 3. The last box, `d[6] = -3`, is written but never read.

**Time complexity:** O(n + m). Each group costs 2 writes, so `2m` steps, and the running total costs `n` steps. At the limits that is about `3 · 10^5` steps, against `10^10` for the direct add.

**Space complexity:** O(n) for the array `d`. The loads can be printed while the running total moves, so no second array is needed.

Interesting observations:

- **A range update is 2 point updates.** `+x` where the range starts and `-x` just after it ends.
- **The running total undoes the differences.** Difference array and prefix sum are inverses of each other.
- **Only the order "all updates, then all reads" makes this O(1) per update.** If reads came between updates, we would need a stronger tool, such as a Fenwick tree, later in the course.
- **The size of `d` is set by the largest write,** `r + 1 = n + 1`, not by the number of stops.
- **The cost of the slow way comes from range length,** not from the size of the values.

How we tested it:

- The brute force, adding stop by stop, checked every small test.
- Tests where groups end at the last stop (`r = n`) make a too-small `d` crash.
- Tests with single-stop groups, and groups that touch end to start, catch `d[r] -= x`.
- Tests with empty stops before and after the groups check that the zeros are printed.
- Tests with 9 · 10^4 groups that each ride nearly all 10^5 stops make the direct add do about 9 · 10^9 additions.
- A test with 10^5 groups of 1000 people on 1 stop gives the largest load, 10^8.

Common mistakes:

- Writing `d[r] -= x`, so each group leaves 1 stop early.
- Making `d` of size `n + 1` and writing past its end.
- Starting the running total at stop 0 or stopping it at `n - 1`, and printing 1 load too few.
- Forgetting to print the stops with load 0.
- Printing 10^5 numbers one call at a time with a slow output method.

Related problems in this chapter: `salary-hike-rounds` (the same range update, with starting values and negative changes), `festival-lights-on` (the same `d`, but each range toggles bulbs instead of adding), and `meeting-room-peak` (the same running total, then the largest value).

Interview follow-ups:

- **What if the conductor also wants the fullest stop?** Keep the maximum of `run` during the pass. Still O(n + m).
- **What if `n` is up to 10^9 but `m` is small?** An array of `10^9` boxes is too big. Store only the `2m` change points, sort them by stop, and sweep them in order: O(m log m).
- **What if questions "how many people at stop `i`?" come between the bookings?** The difference array alone no longer works, because each question would need a fresh running total. A Fenwick tree over `d` answers both kinds in O(log n).
- **What if a booking can be cancelled?** A cancellation is the same range update with `-x`.
- **What if we want the total number of passenger-stops, `load[1] + ... + load[n]`?** Take a prefix sum of the loads, or add up `x · (r - l + 1)` over the groups directly.

**Revision card:** `d` of size `n + 2`; per group `d[l] += x`, `d[r + 1] -= x`; then `run += d[i]` for `i = 1..n` gives each load; O(n + m).

**A range update only changes 2 edges: mark the edges, and let one running total rebuild every value.**
