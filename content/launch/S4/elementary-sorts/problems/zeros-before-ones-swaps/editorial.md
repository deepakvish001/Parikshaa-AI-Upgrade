## Problem

**A string `s` of `n` characters `0` and `1` describes the wagons of a train. 1 move swaps 2 neighbouring wagons. Print the fewest moves that put every `0` before every `1`.**

```
Input:
7
1010010

Output:
8
```

Look at each `0` and count the `1`s in front of it. The `0` at place 2 has 1, the `0`s at places 4 and 5 have 2 each, and the `0` at place 7 has 3. That is `1 + 2 + 2 + 3 = 8`, and 8 moves really are enough to reach `0000111`, and no fewer will do. The rest of this editorial is about why that simple count is the answer.

## Understand The Problem

Let's not jump to code. First let's be sure what a move is and what "fewest" asks for.

Break the statement into parts:

- **A move swaps 2 neighbours.** Wagons at places `i` and `i + 1` trade places. You cannot lift a wagon over others, and you cannot swap 2 wagons that are far apart.
- **The goal is any string of the form `00...011...1`.** The number of `0`s and `1`s never changes, so there is exactly 1 goal string: all the `0`s, then all the `1`s.
- **We want the fewest moves,** not a list of moves. Many different move sequences can reach the goal; we only print how short the shortest one is.
- **Already in order means 0.** All `0`s, all `1`s, or `0`s then `1`s: nothing to do.

The shape of the solution, before we know it:

```
s -> (some count over the string) -> one 64-bit number
```

> **Note:** "Fewest moves" problems hide 2 questions: a lower bound ("you can never do it in fewer than X") and a plan ("here is a way with exactly X"). An answer is only proven when both meet. Keep both in mind while you think.

This is the sorting lesson in disguise. Swapping neighbours that are in the wrong order is exactly what bubble sort does. The question is how many such swaps are needed, and whether we can count them without doing them.

### Questions about the input

- How long is the string? **From 1 to 2 · 10^5.**
- Which characters? **Only `0` and `1`.** No spaces inside the string.
- Can it be all `0`s or all `1`s? **Yes.** Then the answer is 0.

### Questions about the output

- How large can the answer get? Take `z` zeros and `o` ones with `z + o = n`. In the worst string all `o` ones come first, and every `0` must pass every `1`: `z · o` moves. That is largest when `z = o = 10^5`: **10^10**.
- Does that fit in an `int`? **No.** An `int` stops at 2147483647, about 2 · 10^9. We need `long long` in C++ and `long` in Java.
- Is the answer unique? **Yes.** The fewest number of moves is 1 number, whatever moves achieve it.
- Does it matter which wagons we move first? **Not for the count.** We will see that every useful move does exactly the same amount of good, so any order of useful moves (each one turning a `10` into `01`) reaches the goal in the same number of moves.

Short questions, and one of them already decides a type in the code.

## Coming Up With The Solution

Let's work some strings by hand.

**Example 1:** `1010010` → 8.

**Why this example?** It mixes the 2 kinds of wagon, has 2 neighbouring `0`s with the same number of `1`s in front, and its answer is small enough to check move by move.

**Example 2:** `00011` → 0.

**Why this example?** It is already in order. A solution must print 0, not crash, not print a negative number.

**Example 3:** `1100` → 4.

**Why this example?** It catches the most natural wrong idea. With free swaps of any 2 wagons, exchanging place 1 with place 4 and place 2 with place 3 would take 2 swaps. But those wagons are not neighbours. With neighbour moves the answer is 4.

Let's actually move the wagons in Example 3, one move at a time, to feel the cost:

- `1100`: swap places 2 and 3 → `1010`.
- `1010`: swap places 1 and 2 → `0110`.
- `0110`: swap places 3 and 4 → `0101`.
- `0101`: swap places 2 and 3 → `0011`.

4 moves. Each `0` travelled 2 places to the left, past 2 `1`s each. 2 zeros times 2 ones is 4.

Now let's look at what a single move can do to a pair of wagons. Call a pair of places `i < j` a **bad pair** when `s[i] = 1` and `s[j] = 0`: an empty wagon stands somewhere in front of a loaded one. The goal string has no bad pair at all. Count them in Example 1, `1010010`, from place 1:

- the `0` at place 2 forms a bad pair with the `1` at place 1: 1 pair;
- the `0` at place 4 with the `1`s at places 1 and 3: 2 pairs;
- the `0` at place 5 with the same 2: 2 pairs;
- the `0` at place 7 with the `1`s at places 1, 3 and 6: 3 pairs.

8 bad pairs, and the answer is 8. That is no coincidence.

Here is why. A move swaps 2 neighbours at places `i` and `i + 1`. Only the pair made of those 2 wagons changes its order; every other pair keeps its order, because no other wagon moves past anything. So:

- Swapping `10` into `01` removes **exactly 1** bad pair.
- Swapping `01` into `10` creates exactly 1 bad pair.
- Swapping `00` or `11` changes nothing at all.

So **no move can remove more than 1 bad pair**. If the string has `B` bad pairs, you need at least `B` moves: that is the lower bound. And there is a plan with exactly `B` moves: as long as the string is not in order, it contains a `1` directly followed by a `0` somewhere, and swapping that pair removes 1 bad pair. Repeat `B` times and none are left. Lower bound and plan meet, so the answer is `B`.

> **Note:** Bad pairs have a name: **inversions**, pairs that stand in the wrong order. A neighbour swap of an out-of-order pair changes the inversion count by exactly 1. That is why bubble sort makes exactly as many swaps as the list has inversions, and why insertion sort makes exactly that many shifts.

### Brute force

The first program almost everyone writes just does the moves. Run bubble sort on the string: sweep from the left, and whenever a `1` is directly followed by a `0`, swap them and count 1. Stop when a sweep makes no swap.

```
swaps = 0
repeat:
    moved = false
    for i = 1 to n - 1:
        if s[i] == '1' and s[i + 1] == '0':
            swap s[i], s[i + 1]; swaps = swaps + 1; moved = true
until not moved
print swaps
```

Let's check it on Example 1, `1010010`, sweep by sweep:

- Sweep 1: it swaps at places 1 and 2, then 3 and 4, then 4 and 5, then 6 and 7: 4 swaps, giving `0100101`.
- Sweep 2: 3 swaps, giving `0001011`.
- Sweep 3: 1 swap, giving `0000111`.
- Sweep 4: no swap, so the loop stops.

`4 + 3 + 1 = 8`, the same as the count of bad pairs. In sweep 1 the `1` that started at place 3 travels 2 places, to place 5, because the sweep keeps carrying it to the right. So 1 sweep can make several swaps, but each single swap still fixes only 1 bad pair, and the total cannot beat 8. The last sweep makes no swap at all; it only proves that nothing is left to do, which is the early stop from the lesson. Counting sweeps instead of swaps would give 4 here, a different and wrong quantity: the number of passes is not the number of moves.

By the argument above every swap removes 1 bad pair, so this prints exactly `B`, the right answer. The trouble is the time. It makes `B` swaps, one at a time, and `B` can be 10^10. Even ignoring the sweeps that find nothing, 10^10 steps would take far more than the 1-second limit; it is about 10 seconds of pure swapping in fast C++, and the sweeps add up to about `n² / 2 = 2 · 10^10` comparisons.

There is an even more literal brute force: try every possible sequence of moves, breadth first, until the goal string appears. That proves "fewest" directly, with no argument at all, and it is how this problem's tests were checked on short strings. But the number of strings it visits grows like the number of ways to place the `0`s, and it is hopeless past about 20 wagons.

Now the tempting wrong turn. "In the goal, the first `z` places hold the `0`s, where `z` is the number of `0`s. Every `1` inside those first `z` places is misplaced, and each one can trade with a misplaced `0` from the back. So the answer is the number of `1`s in the first `z` places." **But this gives the wrong answer!** On `1100` it says 2. That count is the fewest swaps when you may swap **any** 2 wagons. Here a trade between places 1 and 4 is not 1 move; done with neighbour moves it costs several. The idea is right for a different problem, and the statement's word "neighbouring" is what rules it out.

The second wrong turn is the direction. Counting, for each `0`, the `1`s **after** it counts the pairs `0 ... 1`, which are the pairs already in the right order. On `1010010` that gives 4, the number of good pairs, not bad ones.

### Optimal

We need `B`, the number of pairs `1 ... 0`. Counting all pairs `i < j` directly is O(n²) again, about 2 · 10^10 checks. But there is no need to look at pairs one by one. Walk the string once from the left and keep 1 number: `ones`, how many `1`s we have seen so far. When we reach a `0`, every one of those `ones` wagons stands in front of it and forms a bad pair with it, and no `1` further right does. So we add `ones` to the total.

```cpp
long long ones = 0, swaps = 0;
for (int i = 0; i < n; i++) {
    if (s[i] == '1') ones++;
    else swaps += ones;   // this 0 must pass every 1 to its left
}
cout << swaps << "\n";
```

```java
long ones = 0, swaps = 0;
for (int i = 0; i < n; i++) {
    if (s.charAt(i) == '1') ones++;
    else swaps += ones;   // this 0 must pass every 1 to its left
}
System.out.println(swaps);
```

Each bad pair is counted exactly once: at its `0`, when its `1` is already inside `ones`. One pass, O(n).

There is a second way to see the same number. Number the `0`s from the left as `k = 1, 2, ..., z`, and let `pos_k` be the place of the `k`-th `0`. In the goal it must stand at place `k`, so it travels `pos_k - k` places to the left, and the gap `pos_k - k` is exactly the number of `1`s in front of it. Summing `pos_k - k` over all the `0`s gives the same 8 on Example 1: the `0`s are at places 2, 4, 5, 7, so `(2 - 1) + (4 - 2) + (5 - 3) + (7 - 4) = 1 + 2 + 2 + 3 = 8`. It is a nice check that each `0` moves only to the left and never further than it must.

> **Note:** Both `ones` and `swaps` must be 64-bit in C++ and Java. `ones` itself stays below 2 · 10^5, but `swaps += ones` adds up to 10^10. If `swaps` is an `int`, the sum wraps silently and you get a wrong, possibly negative, number with no error message.

## Writing The Solution

Sanity checks before you submit:

- Is the total a `long long` / `long`?
- Is `ones` increased at a `1` and added at a `0`, not the other way round?
- Does the walk go from the left, so that `ones` counts the wagons **in front of** each `0`?
- Is the string read as 1 token? It has no spaces, so `cin >> s` and `in.next()` read all of it.
- For a string with no `1` before a `0`, does it print 0?

[[code-tabs]]

C++ and C keep both counters in `long long`; Java uses `long` and reads the string with the `In` reader's `next()`. Python's integers never overflow, and it compares bytes directly (the byte value 49 is the character `1`). JavaScript numbers are exact up to 2^53, about 9 · 10^15, so a total of 10^10 is safe in a plain number. All 5 make 1 pass over the string.

## Testing / Reflection

Let's run the code on Example 1 and watch the counter of empty wagons and the total of moves grow.

[[visual:wagon-swaps-dry-run]]

The count of `1`s climbs to 1, 2 and then 3 as the empty wagons go by. Every loaded wagon adds the current count: 1, then 2, 2, and finally 3. The total ends at 8.

**Time complexity:** O(n). 1 pass with 1 comparison and 1 addition per wagon: 2 · 10^5 steps, against up to 10^10 swaps for the simulation.

**Space complexity:** O(1) besides the string itself.

Interesting observations:

- **Every neighbour swap of a wrong pair fixes exactly 1 inversion.** That single fact gives both the lower bound and the plan, and it is the heart of the bubble sort analysis in the lesson.
- **Bubble sort's swap count and insertion sort's shift count are the same number,** the inversion count. For a `0/1` string we can count inversions in 1 pass, because there are only 2 values. For a general list you need more: that is the task `bubble-swap-tally` in this chapter, and later, merge sort counts them in O(n log n).
- **Free swaps and neighbour swaps are different problems.** With free swaps the answer is the number of `1`s in the front part (at most `n / 2`); with neighbour swaps it can be `n² / 4`. Always check which moves are allowed.
- **Counting by "what is to my left" is a pattern.** Many pair-counting tasks become 1 pass once you ask, for each element, how many earlier elements form a pair with it.

Common mistakes:

- An `int` total, which overflows on large strings.
- Counting the `1`s in the first `z` places, the answer for free swaps.
- Counting the `1`s after each `0`, the wrong direction.
- Simulating the swaps, correct but far too slow.
- Reading the string character by character with a slow reader in Java; a single `next()` is enough.

Edge cases the tests cover: `n = 1` with either wagon; 2 wagons in both orders; only `0`s and only `1`s, also at the full length 2 · 10^5; alternating strings starting with `0` and with `1`; a single misplaced wagon at either end; every `1` before every `0`, including the biggest answer 10^10 and a case of 2.5 · 10^9 that breaks an `int` but not by much; random strings with few and with many `1`s; and long runs of equal wagons.

Interview follow-ups:

- **What if the `1`s may go in front instead, whichever is cheaper?** Count the pairs `0 ... 1` the same way (add `zeros` at every `1`) and print the smaller of the 2 counts.
- **What if there are 3 kinds of wagon, `0`, `1` and `2`, to be put in that order?** The answer is still the number of inversions: keep a count of each kind seen so far, and at each wagon add the counts of the larger kinds.
- **What if wagons join the train 1 by 1 at the back, and you must print the answer after each one?** The same walk already does it: a new `1` only increases `ones`, a new `0` adds `ones` to the total, so the answer after each wagon is the running total.
- **Can you print the moves themselves?** Yes, but there can be 10^10 of them, so only for small inputs: bubble sort produces 1 valid shortest sequence.

**When every move fixes exactly 1 wrong pair, the fewest moves is the number of wrong pairs; count them with a running total instead of making the moves.**
