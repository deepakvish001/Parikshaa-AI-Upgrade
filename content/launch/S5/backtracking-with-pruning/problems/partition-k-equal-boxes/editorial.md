## Problem

**Pack `n ≤ 22` parcels into `k ≤ 8` trucks so that every truck carries the same total weight, each parcel whole in one truck. Print `YES` and the first packing in a fixed order, or `NO`. Write the truck-by-truck search `openTruck(t)` and `loadTruck(t, start, load)`, and the function `packTrucks(w, k)` that runs the checks before it.**

```text
Input              Output
8 3                YES
9 4 6 4 5 7 5 8    1 2 3 2 3 1 3 2
```

The total is 48, so each truck must carry 16. Truck 1 gets the parcels of 9 and 7. Truck 2 gets 4, 4 and 8. Truck 3 gets 6, 5 and 5. Every truck carries 16 kg.

## Understand The Problem

Let's not jump to code. This is a hard problem, and most of the work is in seeing **why** a plain search is too slow and which cuts are safe.

> **Note:** You may have solved "split into equal groups" in this chapter, with at most 14 boxes and 6 groups. Here there are up to 22 parcels and 8 trucks. The same idea, placing one box at a time, needs millions of calls on some inputs of this size. So this problem is really about **search order** and **pruning**, not about a new trick.

Let's break the statement into its **key parts**:

- Each parcel goes **whole** into **exactly one** truck.
- There are **exactly `k`** trucks, and they all carry the **same** total.
- If a packing exists, we print **one**: the first one in a fixed order.
- The order is: parcels **heaviest first**, equal weights in input order; trucks numbered by their **first parcel**; truck 1's list smallest, then truck 2's, and so on.
- The search fills **one truck at a time**, and for each later parcel tries **in** before **out**.
- The trucks are printed in the **input order** of the parcels.
- If no packing exists, we print **`NO`**.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
bool openTruck(int t) {
    // base case: t == k - 1, the free parcels are the last truck
    // start truck t with the first free parcel, then call loadTruck
}

bool loadTruck(int t, int start, int load, const vector<int>& freeAfter) {
    // truck full: call openTruck(t + 1)
    // for each later free parcel: cuts, then choose, explore, unchoose
}

vector<int> packTrucks(const vector<int>& w, int k) {
    // checks before the search: total % k, the heaviest parcel
    // sort heaviest first, then call openTruck(0)
}
```

Two functions call each other here. `openTruck` starts a truck and hands over to `loadTruck`. `loadTruck` adds parcels, and when its truck is exactly full it calls `openTruck` for the next truck. Together they are one recursion: every call is one step deeper in the search.

### Questions about the input

- How many parcels? **At most 22.**
- How many trucks? **From 2 to 8.**
- Can there be fewer parcels than trucks? **Yes.** Then some truck would be empty, and the answer is `NO`.
- How heavy is a parcel? **From 1 to 10^6 kg.** No parcel weighs 0.
- Do totals fit in an `int`? **Yes**, at most `22 · 10^6 = 2.2 · 10^7`.
- Are the weights sorted? **No.** We sort them ourselves.
- Can weights repeat? **Yes**, and repeats matter for speed.

### Questions about the output

- Can several packings work? **Yes**, and the statement picks one.
- Does the number of a truck matter? **No** for Hetal ben, **yes** for the judge: swapping truck 2 and truck 3 gives the same packing but a different printout. So we must number the trucks exactly as the statement says.

Let's see the rule on a small case. Take `w = 4 3 3 2 2 2` and `k = 2`, so each truck must carry 8. The line is `4 3 3 2 2 2` (it is already sorted), with line positions 1 to 6.

```text
dead end:   truck 1 = positions 1 2      (4 + 3 = 7, and no parcel weighs 1)
packing A:  truck 1 = positions 1 4 5    (4 + 2 + 2 = 8)   truck 2 = positions 2 3 6
packing B:  truck 1 = positions 1 4 6    (4 + 2 + 2 = 8)   truck 2 = positions 2 3 5
packing C:  truck 1 = positions 1 5 6    (4 + 2 + 2 = 8)   truck 2 = positions 2 3 4
```

The first line is a dead end: 4 + 3 is 7, adding any other parcel passes 8, and no parcel weighs 1, so truck 1 can never hold positions 1 and 2. All three real packings put 4 with two parcels of 2. Their truck 1 lists are `1 4 5`, `1 4 6` and `1 5 6`. In dictionary order `1 4 5` is the smallest, so packing A is printed. In input order that is `1 2 2 1 1 2`.

Notice that truck 1 always holds position 1. That is not luck: the statement numbers the trucks by their first parcel, so the truck holding the heaviest parcel is truck 1. The same rule makes truck 2 the truck of the first parcel not in truck 1, and so on. Any packing can be numbered this way in exactly one way.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
w = 9 4 6 4 5 7 5 8, k = 3   ->  YES, 1 2 3 2 3 1 3 2
```

**Why this example?** It is the first sample, and it shows every part of the search in only 7 calls of `loadTruck`. Truck 1 is filled at once, but truck 2 must **undo** two choices, and it **skips** a parcel because a parcel of the same weight just failed. Truck 3 is never searched at all.

```text
w = 9 6 6 3 3 3, k = 3   ->  NO
```

**Why this example?** It is the second sample. The two cheap checks pass: 30 is a multiple of 3, and no parcel is heavier than 10. Yet the answer is `NO`, because the parcel of 9 can only be completed by a parcel of 1. A search that starts every truck with the first free parcel sees this in **one** call. A search that lets any parcel start truck 1 first tries to build trucks out of the 6s and 3s and only later meets the 9.

```text
w = 22 parcels, every one even, total 21999998, k = 2   ->  NO
```

**Why this example?** It is a boundary test. The target is 10999999, an odd number, and a sum of even numbers is never odd. So no truck can ever be exactly full, but the search does not know about odd and even. It must look at many subsets before it can say `NO`. This is the slowest kind of input for our final program, and it decides how big `n` may be.

### Brute force

The simplest correct idea: give each parcel in the line a truck number from 1 to `k`, in every possible way. For each list, add up the loads. Keep the lists where all `k` loads are equal. For each kept list, write the position list of every truck, order the trucks by their first position, and remember the smallest such key. At the end, print it.

```python
for labels in product(range(k), repeat=n):
    sums = [0] * k
    for p in range(n):
        sums[labels[p]] += line_w[p]
    if min(sums) == max(sums):
        lists = [[p for p in range(n) if labels[p] == j] for j in range(k)]
        key = sorted(lists)
        # keep the smallest key
```

This is correct, and it is a fine way to **check** the fast program on small tests. Our `brute.py` does exactly this. But it makes `k^n` lists. With `k = 8` and `n = 22` that is `8^22`, about `7.4 · 10^19`. Even at `10^9` lists per second it would take thousands of years.

It also wastes most of its work in a silly way. It builds a whole list of 22 truck numbers before it checks anything. A list that puts 9 and 8 in the same truck when the target is 16 is dead from the second parcel, but the brute force still builds every one of its `8^20` endings. Backtracking fixes exactly this: **check the rules at every step**, and stop a branch as soon as it breaks one.

### Optimal

**First try: one parcel at a time.** The natural first idea is the one from "split into equal groups". Walk down the line and give each parcel a truck: try truck 1, 2, ..., `k`, skip a truck that would pass the target, and try only the first empty truck (all empty trucks look alike). Choose, explore, undo.

That search is correct. On the first sample it makes 18 calls. So let's try it on a bigger input: 22 parcels with weights between 900000 and 1000000, `k = 8`, and a total that 8 divides. Each truck must carry about 2.8 parcels, so it needs exactly three parcels whose sum is exactly the target. With random weights there is usually no such triple at all, so the answer is `NO`.

```text
one parcel at a time:   5713110 calls   (about 4 seconds in Python)
one truck at a time:         21 calls
```

Why such a gap? The parcel-at-a-time search spreads the first 16 parcels over the 8 trucks, two per truck, before any truck gets its third parcel. Only then does it find that no third parcel fits exactly. Then it backs up one parcel, tries another spread, fails again at the same late point, and so on, millions of times. The failure was there from the start: the heaviest parcel cannot be the first of a full truck. But the search only looks at it at the very end.

This is the wrong turn, and its lesson is the ordering rule from the lesson: **make the hardest decision first**. In a sudoku that meant "fill the cell with the fewest choices". Here it means: finish one truck before you start the next. A truck that cannot be filled is found out at once, while the search is still shallow.

**The search, one truck at a time.** Here is the plan.

1. Check that `k` divides the total, and set `target = total / k`. Check that no parcel is heavier than `target`.
2. Sort the parcels heaviest first. Equal weights keep their input order. Call the weights along the line `line_w[0], line_w[1], ..., line_w[n - 1]`, so line index `p` is position `p + 1` of the statement.
3. `openTruck(t)` takes the **first free parcel** of the line and puts it into truck `t`. Then it calls `loadTruck(t, first + 1, its weight)`.
4. `loadTruck(t, start, load)` walks over the line indices `p = start, start + 1, ...`. For a free parcel that fits, it **chooses** it (marks it used, adds its weight), **explores** with `loadTruck(t, p + 1, load + x)`, and if that fails it **undoes** it and moves on, which means the parcel is left out.
5. When `load == target`, the truck is full, and `loadTruck` calls `openTruck(t + 1)`.
6. When `t == k - 1`, the first `k - 1` trucks are full. The free parcels weigh `k · target − (k − 1) · target = target`, so they are the last truck, and we are done.

Step 6 is a free cut: we never search the last truck. With `k = 2` the whole search is "find one subset with the heaviest parcel whose sum is `target`".

**Why the first packing found is the one we must print.** This is the part to be careful about, because the judge checks one exact answer. Let's prove it in three small steps.

First, look at the order in which `loadTruck` tries the lists of truck 1. For every later parcel it tries **in** before **out**. Take two lists `A` and `B` for truck 1 that agree up to some line index and first differ at index `q`, where `A` holds `q` and `B` does not. The search reaches the shared beginning, then tries "q in" (which leads to `A`) before "q out" (which leads to `B`). So `A` is met first. In dictionary order, too, `A` is smaller: at the first difference `A` has `q` and `B` has some larger index. One list can never be the start of another, because both add up to `target` and every weight is positive. So the search meets the lists of truck 1 **in dictionary order**.

Second, the same is true for truck 2 once truck 1 is fixed, for truck 3 once trucks 1 and 2 are fixed, and so on. And `openTruck` always starts truck `t` with the first free parcel, which is exactly how the statement numbers the trucks. So, without any cuts, the search meets the full packings in exactly the order of the statement: smallest truck 1 list first, ties broken by truck 2, and so on. The first full packing it meets is the answer.

Third, every cut we add below only removes branches that hold **no** full packing at all. Removing an empty branch cannot change which packing comes first. So the first packing found with all the cuts is still the answer.

The third step means every cut needs a proof that it only throws away empty branches. Let's go through them one by one, with the number of calls each one saves.

**Cut 1: symmetry, a new truck starts with the first free parcel.** The trucks themselves are all alike. A packing does not change if we swap the names of two trucks. If we let truck `t` start with **any** free parcel, the search builds the same set of trucks once for every order of the trucks. On a `NO` input it must look at all of those orders before it gives up.

Starting with the first free parcel is not just a cut; it is part of the definition of the answer, since the statement numbers trucks by their first parcel. And it is very strong. Take the anti test where one parcel weighs `target − 1`, no parcel weighs 1, and the other 21 parcels are different small weights that can form full trucks in thousands of ways.

```text
with the first-free-parcel rule:      1 call     (the heaviest parcel can never be topped up)
any free parcel may start a truck:    over 20000000 calls
```

The parcel of `target − 1` is the heaviest, so it is the first free parcel, so truck 1 starts with it. `loadTruck` finds that only a parcel of weight 1 would fit, there is none, and the answer `NO` comes after one call. The search without the rule first builds truck 1 from the small parcels, in every possible way, then truck 2, then truck 3, in every order, and meets the heavy parcel only to fail again. Our wrong solution `wrong-no-symmetry.py` does this and gets TLE.

**Cut 2: equal weights.** Say that at one step, inside one call of `loadTruck`, the parcel at index `p` with weight `x` was tried in the truck and failed. Later in the same loop we meet a free parcel at index `p'` with the same weight `x`. Trying it is useless.

Proof: suppose some full packing in the branch "`p'` in, `p` out" existed. In it, `p` sits in some later truck. Swap `p` and `p'`: they weigh the same, so every load stays the same, and the result is a full packing in the branch "`p` in", which we just searched and found empty. That cannot be, so the branch "`p'` in" is empty too.

In the code this is one variable, `tried`, that remembers the weight of the last parcel that failed at this step. Equal weights stand next to each other in the line, because the line is sorted, so comparing with the last failed weight is enough. In the first sample this cut skips the second parcel of 5 in truck 2.

**Cut 3: the bound.** Before the loop of a truck starts, `openTruck` computes `freeAfter[p]`: the total weight of the free parcels at line indices `p, p + 1, ..., n − 1`. In the loop, if `load + freeAfter[p] < target`, then even taking every free parcel from here on cannot fill the truck. And for a larger `p` the free weight is even smaller. So we `break` out of the loop, not just `continue`.

Why is the array still right deep inside the truck? The truck only ever adds parcels at indices **before** the current `p`, because each call starts at `p + 1`. So the parcels at `p` and after are free now exactly when they were free at the moment the truck was opened. This is also why each truck must have **its own** array: the next truck computes a new one, and when the search comes back to this truck, it must still see the old one. Our wrong solution `wrong-shared-free-after.java` keeps one shared array, reads the newer truck's numbers after a backtrack, stops too early and prints `NO` on some `YES` inputs.

On the even-weights test with `k = 2` the bound does most of the work:

```text
all cuts:              238616 calls
all cuts but the bound: 810017 calls
no cuts at all:        2097152 calls   (2^21: every subset of the other 21 parcels)
```

**Cut 4: fail fast after an exact fit.** Say parcel `p` with weight `x` made the truck exactly full (`load + x == target`), and the branch still failed: the later trucks could not be packed. Then no other choice at this step can work, so we `break`.

Proof: suppose some other full packing exists in this call, where the truck is completed by a set `S` of later parcels instead of `p`. `S` adds up to exactly `x`, because both `S` and `p` fill the same gap `target − load`. The parcel `p` sits in some later truck. Swap them: put `p` in this truck and the parcels of `S` into the truck where `p` was. Both loads stay the same, so this is a full packing with `p` in the truck, inside the branch we just searched and found empty. That cannot be, so there was no other packing.

**Cut 5: capacity.** Never add a parcel with `load + x > target`. This is the plain rule check of every backtracking problem, the same as "this queen is attacked". Note that it is `continue`, not `break`: a lighter parcel later in the line may still fit.

**The checks before the search.** If `total % k != 0`, no packing exists. If the heaviest parcel weighs more than `target`, it fits in no truck. Both checks cost one pass over the input and answer many `NO` cases with zero calls. They also guard the shortcut of step 6: "the free parcels form the last truck" is only true when `k · target` really equals the total.

**Hand run of the first sample.** The line is:

```text
line index p:   0  1  2  3  4  5  6  7
line_w[p]:      9  8  7  6  5  5  4  4
input parcel:   1  8  6  3  5  7  2  4
target = 16
```

Here are the frames, in the order they run. Each `loadTruck` line is one call.

```text
openTruck(0)              first free = 0 (9)        truck 1: 9
  loadTruck(0, 1, 9)      p=1: 9+8=17 > 16, skip
                          p=2: 9+7=16, choose 7
    loadTruck(0, 3, 16)   full -> openTruck(1)
      openTruck(1)        first free = 1 (8)        truck 2: 8
        loadTruck(1, 2, 8)    p=2 used
                              p=3: 8+6=14, choose 6
          loadTruck(1, 4, 14)  p=4,5: 19 > 16; p=6,7: 18 > 16 -> return false
                              undo 6, tried = 6
                              p=4: 8+5=13, choose 5
          loadTruck(1, 5, 13)  p=5: 18 > 16; p=6,7: 17 > 16 -> return false
                              undo 5, tried = 5
                              p=5: weight 5 == tried, skip
                              p=6: 8+4=12, choose 4
          loadTruck(1, 7, 12)  p=7: 12+4=16, choose 4
            loadTruck(1, 8, 16)  full -> openTruck(2)
              openTruck(2)     t == k - 1: free 3, 4, 5 (6, 5, 5) are truck 3 -> true
```

That is 7 calls of `loadTruck`. The `true` from the base case travels back up through every frame, and none of them undoes anything on the way back, because each one returns as soon as its call returns `true`. Read by line index, the trucks are `1 2 1 3 3 3 2 2`. In input order (parcel 1 is line index 0, parcel 2 is line index 6, and so on) that is `1 2 3 2 3 1 3 2`, the expected output.

**The recursion tree.** Here is the same search drawn as a tree. Each node is one choice; `x` marks a branch that died.

```text
truck 1: [9]
  +7 -> 16 full
    truck 2: [8]
      +6 -> 14
        (nothing fits)          x
      +5 -> 13
        (nothing fits)          x
      +5 (same weight as a failure)   skipped
      +4 -> 12
        +4 -> 16 full
          truck 3 = the rest: 6 5 5   done
```

Look at how small it is. Without the equal-weights cut there would be one more dead branch under the second 5. Without the first-free-parcel rule truck 2 could start with any free parcel, and the tree would have one top branch per start.

**The second sample, by hand.** The line is `9 6 6 3 3 3` and the target is 10. `openTruck(0)` puts the 9 into truck 1, and `loadTruck(0, 1, 9)` starts its loop. The bound passes (`9 + 21 ≥ 10`). Each 6 would give 15 and each 3 would give 12, so the capacity check skips all five parcels, the loop ends, and the call returns `false`. `openTruck(0)` undoes the 9 and returns `false`, and `packTrucks` prints `NO`. One call of `loadTruck` in total. Nothing else is tried, and nothing else needs to be: by the first-free-parcel rule truck 1 **must** hold the 9, so a failure here is a failure of the whole input.

**Does the order of the line matter?** Yes, in three ways. Going heaviest first makes the capacity check bite early: a big parcel that does not fit is seen before the small ones. It makes Cut 2 easy, because equal weights stand together. And it makes the first free parcel the **hardest** one to place, so a truck that cannot be closed is found at the top of the tree. To see the size of this, we ran the same search with the line sorted lightest first (only to count calls; it would print a different packing):

```text
test                         heaviest first   lightest first
even weights, k = 2                  238616           417367
multiples of 2, k = 4                  1104            49919
one heavy parcel, k = 5                   1          7906282
random YES input, k = 2                2345            46396
random YES input, k = 8                  25             4868
```

The heavy parcel that cannot be topped up is the clearest case. Heaviest first, it opens truck 1 and fails at once. Lightest first, it is the last parcel of the line, so the search packs everything else first, in millions of ways, and meets it only at the end. The order also fixes which answer is printed, so it is not ours to change anyway: the statement and the search agree on it, and the proof above depends on it.

**How deep does the recursion go?** Each parcel adds at most one `loadTruck` frame and each truck one `openTruck` frame, so the depth is at most `n + k + 1 ≤ 31`. That is tiny for every language, so we do not need a bigger stack or a thread.

## Writing The Solution

We write `openTruck` and `loadTruck` as above, and `packTrucks` runs the checks, sorts, calls `openTruck(0)`, and turns the line order back into input order. The weights along the line are kept in `line_w` (C++, Java and JavaScript: `lineW`, because a global named `ws` would clash with `std::ws` in C++). The array `used` marks parcels already in a truck, and `truck` holds the truck number of each line index.

[[code-tabs]]

A few lines deserve a second look.

- `free_after` is built inside `openTruck` and passed down to every `loadTruck` call of that truck. Each truck gets its own copy. This is the fix for the shared-array bug above.
- In `loadTruck`, the bound check comes **before** the `used` check. It is a `break`, so it must run even when `p` itself is used: the free weight from `p` on is what matters, not the parcel at `p`.
- `tried` starts at `-1`, which no weight equals. It is set only **after** a failure, so a parcel that was skipped for capacity does not block its equal twin. That twin would not fit either, but it costs nothing to let the capacity check say so.
- The undo resets both `used[p]` and `truck[p]`. Only `used` matters for the search, but a clean `truck` array makes the dry run below easy to read.
- In Java, `Arrays.sort` on an `Integer[]` is stable, so equal weights keep their input order. In C we sort with insertion sort, which is stable too and fast enough for 22 numbers. In JavaScript the comparator breaks ties by index, so the order is fixed even on engines whose sort is not stable.

> **Note:** The functions return `true` as soon as one packing is complete, and every frame above returns at once. This is what makes the **first** packing the printed one. A search that kept going to count packings, or to compare them, would need far more calls and would gain nothing here.

## Testing / Reflection

Let's watch the search on the first sample. The array `truck` is shown by line index, so the first cell is the parcel of 9.

[[visual:equal-loads-dry-run]]

**Sanity checks.** Before you trust a run, check three things by hand on its output:

- Every number is between 1 and `k`, and every truck number appears at least once.
- The loads, added up from the input, are all equal to `total / k`.
- The first parcel of each truck in the heaviest-first line appears in truck order: truck 1's first parcel comes before truck 2's, and so on.

The first two catch a wrong packing. The third catches a right packing with the wrong numbers, which the judge also counts as wrong.

### What is the time complexity?

In the worst case backtracking is exponential: there can be up to `k^n` ways to spread the parcels, and with the cuts we still cannot prove a small bound. What we can say: the checks before the search cost `O(n)`, sorting costs `O(n log n)`, each `openTruck` costs `O(n)` for its `freeAfter` array, and each `loadTruck` call costs `O(n)` for its loop. The real cost is the **number of calls**.

So we measured it. We ran a long random search for slow inputs, changing a few weights at a time and keeping the change whenever the call count went up. The worst input it found has `k = 3` and 22 weights below 1000, and it needs about `5 · 10^5` calls of `loadTruck`: about a quarter of a second in Python. It is in our boundary tests. The hard inputs are always `NO` cases with a small `k`, like the "every weight even, odd target" kind, because then trucks almost close again and again and the search must look through many subsets. That is also why `n` stops at 22: with 24 parcels the same kinds of input need about four times as many calls.

### What is the space complexity?

`O(n)` for the line, `used` and `truck`. Each open truck keeps its own `freeAfter` array of `n + 1` numbers, and at most `k` trucks are open at once on the stack, so that adds `O(n · k)`. The stack is at most 31 frames deep.

### Interesting observations

- **The base case is one truck early.** We never search for the last truck, because once `k − 1` trucks are full the rest must weigh exactly `target`. This one line removes a whole level of the search, and for `k = 2` it means we only ever look for one subset.
- **Every cut is an exchange argument.** The equal-weights cut swaps two equal parcels; the fail-fast cut swaps one parcel for a set of the same weight; the symmetry rule swaps whole trucks. If you can find a swap that turns any packing in a skipped branch into a packing in a branch you already searched, the cut is safe.
- **The order of the answer and the order of the search are the same thing.** We did not invent a rule and then hunt for it. We wrote the search first and described its first answer in words. That is a good habit whenever a problem says "print any" but the judge needs one fixed answer.
- **With `k = 2` this is the subset-sum question.** Truck 1 holds the heaviest parcel plus some later parcels that add up to `target − line_w[0]`, and the rest is truck 2. So the slowest inputs for `k = 2` are exactly the slow inputs for "is there a subset with this sum": many parcels of similar weight and a sum that is never hit. For large `k` the trucks are small and close quickly, which is why those inputs are fast.
- **Truck-by-truck is an ordering heuristic.** It is the "fewest choices first" idea from the sudoku in the lesson. The heaviest free parcel has the fewest partners that can complete its truck, so we decide its truck first.

### How we checked the prunes

Here are the call counts of `loadTruck` on a few of our tests, with all cuts and with one cut removed at a time.

```text
test                         all cuts   no symmetry   no bound   no cuts at all
first sample (k = 3)                7             9          7               10
second sample (k = 3)               1             4          1               17
even weights, k = 2            238616        522985     810017          2097152
multiples of 2, k = 4            1104          6619      12719           113719
one heavy parcel, k = 5             1    > 20000000          1       > 20000000
near-equal weights, k = 8          21           231         22              254
```

The equal-weights cut and the fail-fast cut change little on these tests, but each one rescues other inputs: equal weights matter when many parcels weigh the same, and fail-fast matters when a truck closes in many ways but the next truck never does. Our brute force agreed with the reference on hundreds of small random inputs, which also checks the proof that the first packing found is the smallest one.

### Common mistakes

- **No `total % k` check.** With a rounded-down target and the "rest is the last truck" shortcut, the search prints `YES` for `5 4 2` and `k = 2`: truck 1 is 5, and the "rest" weighs 6. (`wrong-no-mod-check.py`)
- **Skipping a twin that was never tried.** Writing "skip `p` if `line_w[p] == line_w[p − 1]`" looks like Cut 2, but if parcel `p − 1` already sits in an earlier truck it was never tried at this step, and a real packing is lost. (`wrong-skip-same-as-previous.cpp`)
- **One shared bound array.** The next truck overwrites it, and after a backtrack the old truck reads the wrong free weight and stops too early. (`wrong-shared-free-after.java`)
- **No symmetry rule.** Correct answers, but `NO` inputs repeat the same failing search once for every order of the trucks. (`wrong-no-symmetry.py`, TLE)
- **Forgetting to undo the first parcel** when a whole truck fails, so the parcel stays marked used and later trucks can never take it.
- **Printing in line order** instead of input order, or numbering trucks in the order they were filled from some other start.

Let's watch the twin bug on our edge test `7 3` with weights `1 2 3 3 1 1 1`. The target is 4 and the line is `3 3 2 1 1 1 1`. Truck 1 opens with the first 3; the second 3 and the 2 do not fit, and the first 1 (line index 3) closes it at 4. Truck 2 opens with the second 3 (line index 1), so its loop starts at index 2. The 2 does not fit. Index 3 is used. Now the bug: at index 4 the buggy line compares with index 3, sees the same weight 1, and skips, although index 3 is in truck 1 and was never tried for truck 2. Indices 5 and 6 are skipped the same way. Truck 2 fails, and because the 1 had filled truck 1 exactly, the fail-fast cut stops truck 1 too. The program prints `NO`. The right search takes index 4 for truck 2 and leaves `2 1 1` for truck 3: `YES` and `1 3 1 2 2 3 3`. The lesson: an equal-weights cut must compare with a parcel that was **tried at this step**, which is exactly what the variable `tried` remembers.

### Edge cases our tests check

- One parcel and two trucks; two equal parcels; an odd total with `k = 2`.
- A parcel exactly equal to the target, and one heavier than it.
- More trucks than parcels, and `k = n` with unequal parcels.
- All parcels equal; the numbers 1 to 8 in four pairs.
- Inputs where an equal twin sits in an earlier truck (for the C++ wrong solution).
- The largest `n` and weights: 22 parcels of `10^6`, and the even-weights `NO` case.
- Random `YES` inputs of every `k` from 2 to 8, and the inputs that trip the shared-array bug.
- Anti tests: six "one heavy parcel" inputs where the search without the symmetry rule needs more than `2 · 10^7` calls, three "multiples, odd target" inputs that are slow for the reference, and one near-equal input with `k = 8` that kills the one-parcel-at-a-time search.

### Interview follow-ups

- **"Count the packings."** Then you cannot stop at the first one. Keep the symmetry rule, so each packing is counted once, but drop the fail-fast cut, which assumes we only want to know if one exists. Expect far more calls.
- **"`n` is 40."** Plain backtracking is too slow for the worst inputs. The next chapters show how to remember which sets of parcels were already shown to fail (a bitmask of used parcels), which turns repeated failures into one lookup.
- **"Trucks have different capacities."** The symmetry rule changes: only trucks with the same capacity are alike, so the first-free-parcel rule applies inside each group of equal trucks.
- **"Minimise the heaviest truck."** That is a different problem: binary search on the largest load, and for each guess, a backtracking check like this one with a capacity instead of an exact target.

**Reflection: a fast search is mostly a well-ordered search. Decide the hardest thing first, prove every cut with a swap, and let the search itself define the answer it prints.**
