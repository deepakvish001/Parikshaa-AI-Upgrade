## Problem

**There are `n ≤ 20` switches, and switch `j` flips the lights in the mask `s[j]` (light `b` is bit `b`, bits numbered from 0). All lights start off. For each of `q` target patterns `t`, print the fewest switches whose flips together give exactly `t`, or -1 if no group of switches does.**

```
Input:
3 4 5
1 6 7
7
6
0
8
1

Output:
1
1
0
-1
1
```

Switch 0 flips light 0, switch 1 flips lights 1 and 2, switch 2 flips lights 0, 1 and 2. Pattern 7 comes from switch 2 alone, or from switches 0 and 1 together; the fewest is 1. Pattern 0 needs no press. Light 3 is on no switch, so pattern 8 is impossible.

## Understand The Problem

Let's not jump to code. The story is about pressing buttons in some order, and the first job is to see that the order, and pressing twice, do not matter. Then the problem becomes a clean question about masks.

- **A switch flips its lights.** Flipping is XOR: light `b` changes exactly when bit `b` of `s[j]` is 1. So after pressing switch `j`, the pattern `p` becomes `p ^ s[j]`.
- **The order does not matter.** XOR is commutative and associative: `p ^ a ^ b = p ^ b ^ a`. Pressing switch 0 then switch 1 gives the same pattern as switch 1 then switch 0.
- **Pressing a switch twice cancels.** `p ^ a ^ a = p`. So a press plan only matters through **which switches are pressed an odd number of times**, and the fewest presses never presses a switch twice.
- **So a plan is a group of switches, a mask of `n` bits.** Bit `j` of the group is 1 when switch `j` is pressed once. The pattern it makes from all-off is the XOR of `s[j]` over the switches in the group, and its cost is the number of 1 bits in the group.

Here are the switches of Sample 1 as 4-bit masks (light 3 on the left):

| switch | `s[j]` | lights 3 2 1 0 |
|---|---|---|
| 0 | 1 | 0 0 0 1 |
| 1 | 6 | 0 1 1 0 |
| 2 | 7 | 0 1 1 1 |

Switches 0 and 1 together flip `0001 ^ 0110 = 0111 = 7`, the same lights as switch 2 alone. Both make pattern 7, with 2 presses and with 1 press. We want the 1.

The question is now: **over all `2^n` groups of switches, which groups have XOR equal to `t`, and what is the smallest size among them?**

> **Note:** In an interview, ask "does pressing a switch twice count as 2 presses or undo it?" and "is the empty plan allowed?". Here a second press undoes the first, so it is never useful, and the empty plan is allowed: it gives the all-off pattern with 0 presses.

The shape of the solution, before we know it:

```
read the switches -> go through every group of switches once, fill a table pattern -> fewest switches -> answer each target with 1 lookup
```

### Questions about the input

- How many switches? **From 1 to 20.** So there are at most `2^20 = 1048576` groups, about `10^6`.
- How many lights? **From 1 to 20.** So there are at most `2^20` patterns, and a table with 1 entry per pattern fits easily in memory.
- How many targets? **From 1 to 10^5.** Much more than we can afford to search one by one.
- Can a switch flip nothing (`s[j] = 0`)? **Yes.** It never helps.
- Can 2 switches be equal? **Yes.** Pressing both cancels out.
- Can a target be impossible? **Yes,** for example when it turns on a light that no switch touches.

### Questions about the output

- How many lines? **1 per target.**
- What if the target is 0? **Print 0,** the empty group.
- What if no group gives the target? **Print -1.**
- How large is an answer? **At most `n`,** when every switch must be pressed.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few cases by hand.

**Example 1:** Sample 1, switches `1 6 7`, targets `7 6 0 8 1` → `1 1 0 -1 1`.

**Why this example?** It has a pattern with 2 ways to make it, with 2 different sizes, so we must take the smaller one. It also has the target 0 (no press), and a target that uses a light no switch touches (-1).

**Example 2:** Sample 2, switches `1 2 4 8`, targets `15 5 0` → `4 2 0`.

**Why this example?** Each switch is 1 light, so there is exactly 1 group for each pattern, and the answer is simply the number of lights that are on. It shows answers larger than 1, up to all `n` switches.

**Example 3:** Sample 3, switches `0 5`, targets `5 4 0` → `1 -1 0`.

**Why this example?** Switch 0 flips nothing. A group with it and without it gives the same pattern, so the table must keep the smaller one. And light 2 alone cannot be made: switch 1 flips lights 0 and 2 together, always.

**Example 4:** switches `3 6 12 24 17` with 5 lights, targets `1 31 0` → `-1 -1 0`.

**Why this example?** Every switch flips exactly 2 lights. Flipping 2 lights changes the number of lights that are on by -2, 0 or +2, so it never changes whether that number is odd or even. Starting from 0 lights on, an odd number of lights on is impossible. Patterns 1 and 31 have 1 and 5 lights, both odd, so both print -1. A quick parity argument can prove "impossible" without any search.

Let's list every group for Example 1, from mask 0 to mask 7. Bit `j` of the mask means switch `j` is pressed:

| mask | switches pressed | XOR of their lights | switches |
|---|---|---|---|
| 0 | none | 0 | 0 |
| 1 | 0 | 1 | 1 |
| 2 | 1 | 6 | 1 |
| 3 | 0, 1 | 1 ^ 6 = 7 | 2 |
| 4 | 2 | 7 | 1 |
| 5 | 0, 2 | 1 ^ 7 = 6 | 2 |
| 6 | 1, 2 | 6 ^ 7 = 1 | 2 |
| 7 | 0, 1, 2 | 1 ^ 6 ^ 7 = 0 | 3 |

Now read the table by pattern, keeping the smallest size:

- Pattern 0: masks 0 and 7, sizes 0 and 3. Fewest **0**.
- Pattern 1: masks 1 and 6, sizes 1 and 2. Fewest **1**.
- Pattern 6: masks 2 and 5, sizes 1 and 2. Fewest **1**.
- Pattern 7: masks 3 and 4, sizes 2 and 1. Fewest **1**.
- Every other pattern, like 8: no mask. **-1**.

The targets `7, 6, 0, 8, 1` read off `1, 1, 0, -1, 1`. This matches the sample.

Observations:

- **The answers depend only on the switches, not on the targets.** The table "pattern → fewest switches" can be built once, before reading any target.
- **Each group's XOR is 1 step from a smaller group.** Mask 6 is mask 4 plus switch 1, so its XOR is `xr[4] ^ s[1] = 7 ^ 6 = 1`. If we go through the masks in increasing order, the smaller group is always done already.
- **The size grows by 1 the same way.** Mask 6 has 1 switch more than mask 4.
- **Several groups can share a pattern.** The table must keep the minimum, not the first or the last.

**A wrong turn first.** "Go through the masks in order and write each pattern into the table the first time it appears; later masks are bigger, so they use more switches." In Example 1, pattern 7 first appears at mask 3 (switches 0 and 1, size 2), and mask 4 (switch 2, size 1) comes later. **But this gives the wrong answer!** It prints 2 for target 7, and the answer is 1. A larger mask **number** is not a larger **group**: mask 4 is `100`, 1 switch, while mask 3 is `011`, 2 switches. **Lesson: the order of mask numbers is not the order of group sizes. Compare sizes every time and keep the smaller.**

**A second wrong turn.** "Loop over the non-empty masks from 1 to `2^n - 1`, and fill the table from them." The table starts with -1 everywhere, and the loop never visits mask 0. For target 0 in Example 1 this prints 3 (mask 7, all 3 switches), and in Example 2 it prints -1. **But this gives the wrong answer!** Target 0 needs no press at all. **Lesson: the empty group is a group. Set `best[0] = 0` before the loop.**

**A third wrong turn, a greedy one.** "Turn the lights on one at a time: for the lowest light that is still wrong, press the first switch that touches it." For target 7 in Example 1, light 0 is wrong, and the first switch with light 0 is switch 0. Now lights 1 and 2 are wrong, and switch 1 fixes both. That is 2 presses. **But this gives the wrong answer!** Switch 2 alone flips lights 0, 1 and 2, so 1 press is enough. A press that fixes 1 light now can block a better press later, and a greedy rule cannot see that. **Lesson: when the choices interact through XOR, a local rule is not safe. With only `2^20` groups, we can afford to look at all of them.**

### Brute force

The direct way handles each target on its own: try every group of switches, build its XOR, and keep the smallest group that matches.

```
for each target t:
    ans = -1
    for mask = 0 .. 2^n - 1:
        x = XOR of s[j] for the j in mask
        if x == t and (ans == -1 or popcount(mask) < ans): ans = popcount(mask)
    print ans
```

It is clearly correct: it looks at every possible plan. Even with the XOR built in O(1) per mask (with the lowest-bit step below), it costs `2^n` steps per target. With `n = 20` and `q = 10^5` targets, that is `10^6 · 10^5 = 10^11` steps. A computer does about `10^9` simple steps per second, so this takes minutes against a 1 second limit. If the XOR is rebuilt from scratch for every mask, it is 20 times worse again.

Where is the waste? Every target walks through the same `2^n` groups and builds the same XORs. The groups do not depend on the target. We should walk them once and remember what we found.

### Optimal

Walk all `2^n` groups **once**, and fill a table:

```
best[x] = the fewest switches whose XOR is x, or -1 if none
```

The table has `2^m` entries, 1 per pattern. Then each target is `best[t]`.

**Building each XOR in O(1), with the lowest set bit.** For a mask `mask > 0`:

- `low = mask & -mask` is its lowest set bit. In two's complement, `-mask` is "flip every bit of `mask`, then add 1". Flipping turns the lowest 1 into a 0 and the zeros below it into 1s; adding 1 carries through those 1s and stops at that place, making it 1 again. Above that place, `-mask` holds the flipped bits of `mask`, so the AND is 0 there, and `mask & -mask` keeps exactly the lowest 1. For `mask = 6 = 110`, `-6` ends in `...010`, and `6 & -6 = 010 = 2`.
- `prev = mask ^ low` is the same group without that switch. It is a smaller number, so in a loop over increasing masks it is already done.
- The switch is number `ctz(low)`, the count of trailing zeros: `__builtin_ctz` in C++, `Integer.numberOfTrailingZeros` in Java, a small table or `bit_length() - 1` in Python.

So:

```
xr[mask] = xr[prev] ^ s[ctz(low)]
pc[mask] = pc[prev] + 1
```

and after each mask, `best[xr[mask]] = min(best[xr[mask]], pc[mask])`, treating -1 as "nothing yet".

There is a twin of this step that uses the **highest** switch instead of the lowest: for each switch `j`, every group built so far (all masks below `2^j`) gets a copy with switch `j` added, so `xr[mask | (1 << j)] = xr[mask] ^ s[j]`. It fills the same array in the same O(2^n) time, doubling the list of groups with each new switch. Either way works; this chapter uses the lowest bit, because the same `mask & -mask` step shows up again in submask loops and in Fenwick trees.

The full plan:

```
best[x] = -1 for every x;  best[0] = 0
xr[0] = 0, pc[0] = 0
for mask = 1 .. 2^n - 1:
    low = mask & -mask, prev = mask ^ low
    xr[mask] = xr[prev] ^ s[ctz(low)]
    pc[mask] = pc[prev] + 1
    if best[xr[mask]] == -1 or pc[mask] < best[xr[mask]]: best[xr[mask]] = pc[mask]
for each target t: print best[t]
```

Let's run the loop on Example 1 and watch it rebuild the table above. Mask 1: `low = 1`, `prev = 0`, `xr = 0 ^ s[0] = 1`. Mask 2: `low = 2`, `prev = 0`, `xr = 0 ^ s[1] = 6`. Mask 3: `low = 1`, `prev = 2`, `xr = 6 ^ 1 = 7`, size 2, so `best[7] = 2` for now. Mask 4: `low = 4`, `prev = 0`, `xr = 7`, size 1, and 1 is smaller than 2, so `best[7] = 1`. Mask 5: `prev = 4`, `xr = 7 ^ 1 = 6`, size 2, no change. Mask 6: `low = 2`, `prev = 4`, `xr = 7 ^ 6 = 1`, size 2, no change. Mask 7: `prev = 6`, `xr = 1 ^ 1 = 0`, size 3, and `best[0] = 0` stays. The table is `best[0] = 0`, `best[1] = 1`, `best[6] = 1`, `best[7] = 1`.

Example 3 shows how the loop handles a useless switch. The switches are `0 5`. Mask 1 is switch 0 alone: `xr = 0`, size 1, but `best[0]` is already 0, so nothing changes. Mask 2 is switch 1: `xr = 5`, size 1, so `best[5] = 1`. Mask 3 is both: `xr = 0 ^ 5 = 5`, size 2, which is not smaller than 1, so nothing changes. The table ends with `best[0] = 0` and `best[5] = 1`, and target 4 finds -1. The switch that flips nothing never makes an answer worse, because the minimum always prefers the group without it.

**Why is it correct?** Every group of switches is some mask from 0 to `2^n - 1`, and the loop (plus `best[0] = 0` for mask 0) visits each one exactly once. For each, `xr[mask]` is its pattern: it is true for mask 0, and `xr[mask] = xr[prev] ^ s[j]` adds the 1 switch that `prev` lacks. `pc[mask]` is its size, by the same step. The table keeps the minimum size over all groups with that pattern, which is the definition of the answer. A pattern that no group makes keeps -1.

**A picture that helps.** Think of the masks as a family tree. Every mask except 0 has a parent: itself without its lowest switch. Mask 6 (`110`) has parent 4 (`100`), mask 4 has parent 0. A child's XOR is its parent's XOR plus 1 switch. Going through the masks from small to large visits every parent before its children, so 1 XOR per mask builds the whole tree.

> **Note:** The table is indexed by **patterns**, so its size is `2^m`, decided by the lights. The `xr` and `pc` arrays are indexed by **groups**, so their size is `2^n`, decided by the switches. Mixing them up is easy because both limits are 20. With `n = 3` switches and `m = 4` lights, a table of size `2^3 = 8` has no room for pattern 8, and `best[8]` runs past the end of the array.

**C++.**

```cpp
vector<int> xr(1 << n, 0), pc(1 << n, 0);
vector<int> best(1 << m, -1);
best[0] = 0;
for (int mask = 1; mask < (1 << n); mask++) {
    int low = mask & -mask;
    int prev = mask ^ low;
    xr[mask] = xr[prev] ^ s[__builtin_ctz(low)];
    pc[mask] = pc[prev] + 1;
    int x = xr[mask];
    if (best[x] < 0 || pc[mask] < best[x]) best[x] = pc[mask];
}
```

`__builtin_ctz(low)` counts the trailing zeros of `low`, which is the number of the switch. It is undefined for 0, but `low` is never 0 here because `mask ≥ 1`.

**Java.**

```java
int[] xr = new int[1 << n], pc = new int[1 << n];
int[] best = new int[1 << m];
Arrays.fill(best, -1);
best[0] = 0;
for (int mask = 1; mask < (1 << n); mask++) {
    int low = mask & -mask;
    int prev = mask ^ low;
    xr[mask] = xr[prev] ^ s[Integer.numberOfTrailingZeros(low)];
    pc[mask] = pc[prev] + 1;
    int x = xr[mask];
    if (best[x] < 0 || pc[mask] < best[x]) best[x] = pc[mask];
}
```

Java arrays start at 0, so `Arrays.fill(best, -1)` is needed before `best[0] = 0`; without it, every impossible pattern would print 0.

**How much memory?** `xr` and `pc` have `2^20` entries each and `best` has `2^20`: 3 arrays of about 4 MB as `int`, about 12 MB in all, far below 256 MB. The C version stores `pc` and `best` as bytes, since every count is at most 20.

**Complexity boxes.** The brute force is O(q · 2^n). Could sorting the targets help? Equal targets could share work, but `10^5` different targets still cost `10^5` searches. Could we search only small groups first? In the worst case the answer is `n`, so we would still look at all groups. Walking the `2^n` groups once and the `2^m` table once is the least we can do if every pattern may be asked, so O(2^n + 2^m + q) is the right target.

To feel the numbers: with `n = 10` switches the brute force costs only `1024` steps per target, `10^8` in all for `10^5` targets, and might even pass. With `n = 20` it is a thousand times more. The limits of this problem are chosen exactly where 1 walk over all groups is cheap but 1 walk per target is not.

## Writing The Solution

If the family-tree picture is clear, the code is 10 lines. Sanity checks first:

- Is `best` of size `2^m` and `xr`, `pc` of size `2^n`?
- Is `best` filled with -1, and then `best[0] = 0`?
- Does the loop start at mask 1, with mask 0 covered by `best[0] = 0`?
- Is `prev = mask ^ low` (or `mask - low`), smaller than `mask`, so it is already filled?
- Does the update keep the smaller size, not the first one seen?
- Are the targets answered only after the loop is finished?

**About the input size.** The largest tests have `10^5` targets of up to 7 digits, about 700 KB, and `10^5` answers. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the `In` class, and both collect the output in 1 buffer. The Python version does about `10^6` loop steps with a few list operations each, about half a second, well inside its limit.

**Test it against the brute force.** For `n` up to 12 and `m` up to 16, try groups of size 0, 1, 2, ... for each target and stop at the first size that works; compare with the table. Use switches that depend on each other (one switch equal to the XOR of 2 others), or the "first found" bug never shows: with independent switches every pattern has exactly 1 group, and first equals smallest.

[[code-tabs]]

The C++, Java, C and JavaScript versions follow the same loop. JavaScript has no `ctz`, so it uses `31 - Math.clz32(low)`: `Math.clz32` counts the leading zeros of a 32-bit number, and for a single bit `low = 2^j` that is `31 - j`. The Python version maps each `low` to its switch with a small dictionary, which is faster than calling `bit_length()` a million times.

## Testing / Reflection

Let's run the code on Sample 1. We watch each group get its XOR from its parent group, the group without its lowest switch.

[[visual:panel-presses-dry-run]]

The 7 groups give the patterns `1, 6, 7, 7, 6, 1, 0`. The table ends with `best[0] = 0`, `best[1] = 1`, `best[6] = 1` and `best[7] = 1`, and the targets read off `1 1 0 -1 1`.

**Time complexity:** O(2^n) to walk the groups, O(2^m) to set up the table and O(1) per target: O(2^n + 2^m + q), about `2 · 10^6 + 10^5` steps at the limits. The per-target search needs about `10^11`.

**Space complexity:** O(2^n + 2^m) for `xr`, `pc` and `best`.

Interesting observations:

- **Subsets of 20 items are only a million.** A loop over all masks is a fine tool whenever `n` is about 20, and the lowest-bit step makes each mask O(1).
- **Precompute when the questions share the work.** The groups do not depend on the target, so 1 pass answers all targets.
- **Order and repeats vanish under XOR.** That turns "a sequence of presses" into "a set of switches", and a set is a mask.
- **Parity can prove "impossible" fast.** If every switch flips an even number of lights, an odd pattern is never reachable.
- **The same table answers other questions.** `best[x] != -1` says which patterns are reachable at all; counting masks per pattern would say in how many ways.

How we tested it:

- The brute force, groups by increasing size, checked every small test.
- Switches where 1 switch equals the XOR of 2 others catch "first group found".
- Targets equal to 0 catch the forgotten empty group.
- More lights than switches, with targets above `2^n`, catch a table sized `2^n`.
- Switches that flip nothing and repeated switches check that useless presses are never counted.
- Chains and rings of light pairs give answers up to all `n` switches, and parity-impossible targets.
- `n = 20` with `10^5` targets catches the per-target search.

Common mistakes:

- Forgetting `best[0] = 0`.
- Keeping the first group found for a pattern instead of the smallest.
- Sizing the table by `2^n` instead of `2^m`.
- Rebuilding the XOR of each mask from scratch, 20 steps per mask (correct, but 20 times slower).
- Searching all groups again for every target.

Related problems in this chapter: `menu-mask-decoder` (reading the switches in a mask), `tiffin-pack-best-taste` (the same "all subsets once, then answer queries" plan, with sums instead of XORs) and `submask-listing` (walking masks with a bit formula).

Interview follow-ups:

- **Print which switches to press, not just how many.** Store the mask next to `best[x]` when it improves, and decode its bits at the end.
- **What if there are 60 lights but still 20 switches?** A table of `2^60` is impossible, but only `2^20` patterns can appear. Use a hash map from pattern to fewest switches instead of an array.
- **What if there are 40 switches?** `2^40` groups is too many to walk. Split the switches into 2 halves of 20, build the XORs of each half, and match the 2 halves: that is the meet-in-the-middle idea of a later chapter.
- **Is there a graph view?** Yes. Patterns are nodes, and each switch is an edge from `p` to `p ^ s[j]`. A breadth-first search from pattern 0 gives the fewest presses for every pattern in O(2^m · n). It gives the same table, because a shortest path never uses a switch twice.
- **Can we tell reachability faster?** Yes, with Gaussian elimination over bits (XOR basis): it says in O(n · m) whether `t` can be made. It does not give the fewest switches, though, which is why this problem walks the groups.

**Revision card:** `best[*] = -1, best[0] = 0`; for every mask `≥ 1`: `low = mask & -mask`, `xr[mask] = xr[mask ^ low] ^ s[ctz(low)]`, `pc[mask] = pc[mask ^ low] + 1`, keep the min in `best[xr[mask]]`; each target is `best[t]`; O(2^n + 2^m + q).

**When the questions are many and the choices are few, walk every subset once with the lowest-bit step, store the best answer for each result, and answer every question with 1 lookup.**
