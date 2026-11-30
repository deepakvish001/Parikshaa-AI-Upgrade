## Problem

**`n` bulbs start off. `m` presses each flip every bulb from `l` to `r` (off becomes on, on becomes off). Print how many bulbs are on at the end.**

```
Input:
7 3
2 5
4 7
1 6

Output:
4
```

Bulbs 1 to 7 are covered by 1, 2, 2, 3, 3, 2 and 1 presses. A bulb that is flipped an odd number of times ends on, so bulbs 1, 4, 5 and 7 are on. That is 4 bulbs.

## Understand The Problem

Let's not jump to code. Let's first understand what a "flip" does over many presses.

A press is a **range update**, like a booking or a raise in the earlier problems. But it is not "add `x`". It is "flip". So the first job is to turn "flip" into something we can count.

Take 1 bulb and follow it. It starts off. The first press that covers it turns it on. The second turns it off. The third turns it on again. So after `k` presses it is **on when `k` is odd** and **off when `k` is even**. The order of the presses does not matter, and the presses that do not cover it do not matter. Only the **number** of presses that cover the bulb decides its final state.

That is the key step. "Flip bulbs `l..r`" becomes "**add 1 to the press count of bulbs `l..r`**", and at the end we look at each count's **parity**, odd or even. Adding 1 to a range is exactly what a difference array does well.

The details that decide the output:

- **Every bulb starts off.** A bulb no press covers stays off.
- **Both ends are included.** A press `2 5` flips bulbs 2, 3, 4 and 5.
- **We print 1 number:** how many bulbs are on. Not which ones.
- **The answer can be 0,** for example when the same range is pressed 2 times.

The shape of the solution, before we know it:

```
read n, m -> for every press (l, r): +1 to the count of bulbs l..r -> for every bulb: on if its count is odd -> print how many are on
```

> **Note:** When an operation is "flip", "toggle" or "switch", first ask: does the final state depend only on how many times it happened? If yes, count the times, and use the parity. A hard-looking state problem becomes a counting problem.

### Questions about the input

- How many bulbs? **From 1 to 10^6.** That is a big array, but an `int` array of 10^6 boxes is only 4 MB.
- How many presses? **From 1 to 10^5.**
- Can a press cover 1 bulb? **Yes,** when `l = r`.
- Can a press end at the last bulb? **Yes,** `r = n` is allowed. That sets the size of our array.
- Can the same range come more than once? **Yes.** Then those presses cancel in pairs.

### Questions about the output

- How big can the answer be? **At most `n`,** when every bulb ends on.
- Can it be 0? **Yes.**
- How big can a press count get? **At most `m = 10^5`.** It fits easily in an `int`; there is no overflow to worry about here.

Short questions, but each one changes the code: the array size, the `+1` at the end of a range, and the parity test.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 7`, presses `2 5`, `4 7`, `1 6` → `4`.

**Why this example?** The presses overlap in different ways: bulbs 4 and 5 are under all 3 presses, bulbs 2, 3 and 6 under 2, and bulbs 1 and 7 under 1. So we see odd and even counts, and a press that ends at the last bulb.

**Example 2:** `n = 5`, presses `1 3`, `1 3` → `0`.

**Why this example?** The same range 2 times. Bulbs 1 to 3 go on and then off. A solution that treats a press as "turn on" says 3 here. The right answer is 0.

**Example 3:** `n = 6`, presses `1 3`, `4 6` → `6`.

**Why this example?** The second range starts right after the first one ends. Every bulb is flipped exactly once. If a solution places the "end" of a range at `r` instead of `r + 1`, bulbs 3 and 6 are lost.

Let's start from bulb 1 on Example 1 and flip by hand:

- Start: `0 0 0 0 0 0 0` (0 is off, 1 is on).
- Press `2 5`: flip bulbs 2 to 5 → `0 1 1 1 1 0 0`.
- Press `4 7`: flip bulbs 4 to 7 → `0 1 1 0 0 1 1`.
- Press `1 6`: flip bulbs 1 to 6 → `1 0 0 1 1 0 1`.

Bulbs 1, 4, 5 and 7 are on: 4 bulbs. That is the brute force in words: keep every bulb's state, and flip each bulb of each press.

Now let's do it the counting way on the same example. Count the presses over each bulb:

- Bulb 1: only press `1 6` → 1, odd, **on**.
- Bulb 2: `2 5` and `1 6` → 2, even, off.
- Bulb 3: `2 5` and `1 6` → 2, even, off.
- Bulb 4: all 3 → 3, odd, **on**.
- Bulb 5: all 3 → 3, odd, **on**.
- Bulb 6: `4 7` and `1 6` → 2, even, off.
- Bulb 7: only `4 7` → 1, odd, **on**.

The same 4 bulbs. Good: the parity idea agrees with the direct flipping.

Observations:

- **Only the count of presses over a bulb matters,** and only whether it is odd.
- **The count is a sum of +1s over ranges,** which is a range update.
- **A range changes the counts only at 2 edges:** +1 at `l`, and back down by 1 at `r + 1`.
- **We only need the final states,** so 1 pass over all bulbs after the presses is enough.

### Brute force

The plain way flips each bulb.

```
bulb = [0] * (n + 1)
for each press (l, r):
    for i = l to r:
        bulb[i] = 1 - bulb[i]
print the number of i with bulb[i] = 1
```

This is clearly correct; it does exactly what the children do.

How slow is it? A press costs `r - l + 1` flips, up to `n = 10^6`. With `m = 10^5` presses that is up to `10^11` flips. Even at `10^9` simple steps per second, that is about 100 seconds. Our biggest tests have 10^5 presses that each cover almost the whole wall, so the bulb-by-bulb flip really runs out of time. On small tests it is a fine checker, and it is our `brute.py`.

> **Note:** Here the slow loop is so slow that no trick saves it. Even if the compiler flips 8 bulbs per instruction, `10^11 / 8` is still more than `10^10` steps. When the count is 100 times over the limit, only a better idea helps.

### Optimal

We turn each press into "+1 to the counts of bulbs `l..r`" and use a **difference array** for the counts. Keep `d` with `n + 2` zeros. For a press `(l, r)`:

```
d[l]     += 1     // from bulb l on, 1 more press covers the bulb
d[r + 1] -= 1     // from bulb r + 1 on, this press no longer covers it
```

Then the count of bulb `i` is the running total `run = d[1] + ... + d[i]`. The bulb is on when `run % 2 == 1`. We add `run % 2` to the answer: that adds 1 for an on bulb and 0 for an off bulb.

Why `r + 1`? Bulb `r` is still inside the range. The first bulb outside it is `r + 1`. And why `n + 2` boxes? A press with `r = n` writes `d[n + 1]`, so boxes `d[0]` to `d[n + 1]` must exist. We never read `d[n + 1]`, but we must be able to write it.

Let's walk Example 1. `n = 7`, so `d[0..8]`, all 0.

- Press `2 5`: `d[2] += 1`, `d[6] -= 1`. `d = 0 0 1 0 0 0 -1 0 0`.
- Press `4 7`: `d[4] += 1`, `d[8] -= 1`. `d = 0 0 1 0 1 0 -1 0 -1`.
- Press `1 6`: `d[1] += 1`, `d[7] -= 1`. `d = 0 1 1 0 1 0 -1 -1 -1`.

The second press wrote `d[8]`, the box past the last bulb. Now the pass:

- Bulb 1: `run = 1`, odd → on. On so far: 1.
- Bulb 2: `run = 1 + 1 = 2`, even → off. Still 1.
- Bulb 3: `run = 2 + 0 = 2`, even → off. Still 1.
- Bulb 4: `run = 2 + 1 = 3`, odd → on. Now 2.
- Bulb 5: `run = 3 + 0 = 3`, odd → on. Now 3.
- Bulb 6: `run = 3 + (-1) = 2`, even → off. Still 3.
- Bulb 7: `run = 2 + (-1) = 1`, odd → on. Now 4.

We print `4`. The counts `1 2 2 3 3 2 1` are the same as by hand.

**Why is it correct?** The running total at bulb `i` adds `+1` for every press with `l ≤ i` and `-1` for every press with `r + 1 ≤ i`. A press with `r < i` gives both, and they cancel. So `run` is exactly the number of presses with `l ≤ i ≤ r`, the presses that flipped bulb `i`. The bulb started off, so it is on exactly when that number is odd, and the pass counts exactly those bulbs.

There is a second, neat way that skips the counts: **XOR**. Flipping is XOR with 1, and two flips cancel, just like `+1` and `-1`. So do `d[l] ^= 1` and `d[r + 1] ^= 1`, and keep a running XOR: `run ^= d[i]`. Then `run` itself is 1 for an on bulb and 0 for an off bulb. It gives the same answers, and `run` never grows beyond 1. Both versions are fine; the counting version is closer to the earlier problems, so our references use it.

Now the tempting wrong turns.

The first is to read "press" as "turn on". Then a bulb is on when **any** press covers it, so the code counts the bulbs with `run > 0`. On Example 1 that gives 7, every bulb. **But this gives the wrong answer!** On Example 2 it says 3, while the second press turned those bulbs off again. The lesson: read the operation word by word. "Flip" is not "set". It changes the state **back** on the second time.

The second is the end of the range in the XOR version: `d[r] ^= 1` instead of `d[r + 1] ^= 1`. It looks tidy, both ends of the range, `l` and `r`. On Example 3 the press `1 3` flips `d[1]` and `d[3]`, so the running XOR turns off at bulb 3 instead of bulb 4, and bulb 3 is lost; the same for bulb 6. It prints 4 instead of 6. The lesson is the same as with `+1`/`-1`: the second write goes on the **first bulb outside** the range.

The third is the parity test for negative numbers. Our `run` is never negative, because it is a count. But if you ever use the count version where values can go negative, remember that in C++ and Java `-3 % 2` is `-1`, not 1. A test `run % 2 == 1` would then miss it. `run % 2 != 0`, or `run & 1`, is safer in general. Here `run ≥ 0` always, so `run % 2` is 0 or 1.

> **Note:** For toggles, XOR is the natural difference array: `d[l] ^= 1`, `d[r + 1] ^= 1`, then a running XOR. It works because flipping twice is the same as not flipping, just as `+x` and `-x` cancel in a sum.

**C++: count difference array of `n + 2` boxes, then parity.**

```cpp
vector<int> d(n + 2, 0);
for (int j = 0; j < m; j++) {
    int l, r;
    cin >> l >> r;
    d[l] += 1;
    d[r + 1] -= 1;
}
int on = 0, run = 0;
for (int i = 1; i <= n; i++) {
    run += d[i];
    on += run % 2;
}
cout << on << "\n";
```

The counts stay at most 10^5 and the answer at most 10^6, so `int` is enough everywhere.

**Java: the same with `int[]`.**

```java
int[] d = new int[n + 2];
for (int j = 0; j < m; j++) {
    int l = in.nextInt(), r = in.nextInt();
    d[l] += 1;
    d[r + 1] -= 1;
}
int on = 0, run = 0;
for (int i = 1; i <= n; i++) {
    run += d[i];
    on += run % 2;
}
System.out.println(on);
```

A new `int[]` in Java is filled with 0. Reading 2 · 10^5 numbers with the `In` reader is fast; `Scanner` would be slow.

## Writing The Solution

If the walk-through is clear, this part is short. Sanity checks first:

- Is a press a "+1 to the count", and is "on" decided by an odd count?
- Does `d` have `n + 2` boxes, so that `d[n + 1]` exists?
- Is the `+1` at `d[l]` and the `-1` at `d[r + 1]`?
- Does the pass run from bulb 1 to bulb `n`, and add `run % 2` (or test `run` odd)?
- Is a single number printed, even when it is 0?

[[code-tabs]]

All 5 programs do 2 writes per press, then 1 pass over the bulbs that keeps a running total of `d` and adds 1 for each odd total. The array has 10^6 + 2 boxes; in C it is a `static` array, so it does not sit on the stack, and in JavaScript it is an `Int32Array`, which is fast and starts filled with 0.

## Testing / Reflection

Let's run the code on Example 1 and watch 3 presses become 6 writes, and the writes become 7 flip counts.

[[visual:lights-dry-run]]

After the presses, `d` is `0 1 1 0 1 0 -1 -1 -1`. The running total walks it from bulb 1: 1, 2, 2, 3, 3, 2, 1. The odd ones are bulbs 1, 4, 5 and 7, so the answer is 4.

**Time complexity:** O(n + m). Each press costs 2 writes, and the pass costs `n` steps. At the limits that is about `1.2 · 10^6` steps, against `10^11` for flipping bulb by bulb.

**Space complexity:** O(n) for `d`, about 4 MB for 10^6 `int`s.

Interesting observations:

- **A toggle is a counter in disguise.** The final state is the parity of the count.
- **Parity of a sum is the XOR of the parities,** so the XOR difference array works too.
- **Pressing a range 2 times is the same as not pressing it.** Pairs of equal presses cancel.
- **The size of `d` is set by the largest write,** `r + 1 = n + 1`.
- **The answer only needs a count,** so we never store the bulbs' states, only the running total.

How we tested it:

- The brute force, flipping bulb by bulb, checked every small test.
- Tests where every range is pressed 2 times (answer 0), and ranges nested inside each other, catch "turn on" instead of "flip".
- Tests with ranges that touch end to start, ranges that share 1 bulb, and ranges that end at bulb `n` catch `d[r]` instead of `d[r + 1]`.
- Tests where all presses cover the whole wall check both an odd number of presses (all 10^6 on) and an even one (all off).
- Tests with 10^5 presses that each cover almost all 10^6 bulbs make the bulb-by-bulb flip do about 10^11 flips.

Common mistakes:

- Counting the bulbs that any press covers, as if a press only turns bulbs on.
- Writing the end of a range at `r` instead of `r + 1`, in the count or the XOR version.
- Making `d` of size `n + 1` and writing past its end.
- Testing `run % 2 == 1` on a value that can be negative.
- Flipping bulb by bulb because "it is just a loop of XORs".

Related problems in this chapter: `bus-route-boarding` (the same `+1`/`-1` writes with group sizes, printing every value), `salary-hike-rounds` (range updates on starting values, then the maximum), and `paint-the-fence-layers` (counting how many ranges cover each position, like our press counts).

Interview follow-ups:

- **What if we also want the positions of the bulbs that are on?** Collect every `i` with an odd `run` during the same pass. Still O(n + m), but the output can be 10^6 numbers long.
- **What if `n` is up to 10^9?** Store only the `2m` edges, sort them, and sweep: between 2 neighbouring edges the count is constant, so a whole stretch is either all on or all off. O(m log m).
- **What if some presses are "turn on" and others "flip"?** The order now matters, so the count trick breaks. Process the presses in order with a lazy segment tree, later in the course.
- **What if the question comes between presses: "how many are on now?"** A segment tree with a "flip range" lazy tag answers each in O(log n).
- **What if the bulbs form a grid and a press flips a rectangle?** Use the 2D difference array from this chapter with XOR: 4 corner writes per rectangle, then a 2D running XOR.

**Revision card:** a bulb is on iff it is covered an odd number of times; `d[l] += 1`, `d[r + 1] -= 1` with `n + 2` boxes; running total; count `run % 2`; or XOR `d[l] ^= 1`, `d[r + 1] ^= 1`; O(n + m).

**When an operation only flips, count how many times it happened and keep the parity: then a toggle is just another range update.**
