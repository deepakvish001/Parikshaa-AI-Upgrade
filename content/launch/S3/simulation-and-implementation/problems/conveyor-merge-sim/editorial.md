## Problem

**2 conveyor belts bring parcels to 1 packing station. The station always takes the waiting parcel that arrived first (belt 1 first on a tie), waits when nothing has arrived, and spends `s` seconds on a parcel of size `s`. Print every parcel's finish time and the longest stretch the station sat idle.**

```
Input:
3 2
0 4
2 1
5 3
1 2
0 5

Output:
4
12
15
6
11
0
```

Belt 1's parcels arrive at times 0, 2 and 7: each line gives the gap `d` after the previous parcel on the same belt, and the packing time `s`. Belt 2's parcels both arrive at time 1. The station packs belt 1's first parcel from 0 to 4. At time 4, 3 parcels are waiting: belt 1's second (arrived at 2) and belt 2's 2 parcels (arrived at 1). The earliest arrivals win, so belt 2's parcels go next, 4 to 6 and 6 to 11. Then belt 1's second parcel, 11 to 12, and its third, 12 to 15. The station was never idle, so the last line is 0.

This is a simulation with a clear set of rules. Each rule is 1 line of code, but each is easy to get slightly wrong: the tie rule, the waiting rule, the order of the output, and the size of the numbers. And there is a speed trap: the obvious "look at every parcel to find the next one" is quadratic.

## Understand The Problem

Let's not jump to code. First let's write the statement as a checklist.

1. A parcel's arrival time is the sum of the gaps `d` of its belt, up to and including its own line. So belt 1's parcels arrive in order, and so do belt 2's.
2. The station is free at time 0.
3. Whenever the station is free, it looks at the parcels that have **arrived** and are not packed yet. It takes the one that arrived **earliest**.
4. If a belt 1 parcel and a belt 2 parcel arrived at the same moment, belt 1's goes first. On 1 belt, parcels go in their input order.
5. If no parcel has arrived yet, the station is **idle** until the next parcel arrives. Then it applies rules 3 and 4.
6. A parcel that starts at time `b` with size `s` finishes at `b + s`, and the station is free again at that moment.
7. Print the finish times in input order: belt 1's parcels first, then belt 2's. Then print the longest idle stretch between time 0 and the last finish, or 0 if the station was never idle.

> **Note:** Rule 7 asks for the input order, not the packing order. In the sample, belt 2's parcels are packed before belt 1's second parcel, but they are printed after all of belt 1's. So we must remember each parcel's finish time in its own slot, not just print as we go.

### Questions about the input

- How many parcels? **Up to 10^5 in all,** and 1 belt may have none at all (`n1 = 0` or `n2 = 0`). So the code must handle an empty belt, and the total is too big for an O(n²) scan.
- How big are the numbers? **A gap is up to 10^12, a size up to 10^9.** An arrival time is a sum of up to 10^5 gaps, so it can reach 10^17. A finish time adds up to 10^5 sizes more. Both need `long long` in C++ and `long` in Java. Even a single gap does not fit in an `int`.
- Can a gap be 0? **Yes.** Then 2 parcels arrive at the same moment on the same belt, and rule 4 says they go in input order.

### Questions about the output

- How many lines? **`n1 + n2 + 1`.**
- How big can the longest idle stretch be? **At most 1 gap,** so up to 10^12. Still more than an `int` holds.
- Is the answer unique? **Yes.** At every free moment, rules 3 to 5 pick exactly 1 parcel, so the whole schedule is fixed.

### The state

What do we need to know at each moment?

- `cur`: the time at which the station is free next.
- For each belt, the first parcel not packed yet. Call these the **fronts**, at positions `i` and `j`.
- `longest`: the longest idle stretch so far.
- The finish time of every parcel, in its own slot.

Is that really enough? We still have to show that only the 2 fronts matter. That is the key fact of this problem, and the next part proves it.

### Corner cases from the statement

Before any code, let's list the inputs where a careless loop could break:

- **1 belt is empty.** Then every parcel comes from the other belt, and the code must never read the front of the empty belt.
- **A gap of 0.** 2 parcels on the same belt arrive at the same moment. They go in input order.
- **The first gap is not 0.** The station is idle from time 0 to the first arrival, and that stretch counts.
- **Equal arrivals on both belts.** Belt 1 goes first, every time.
- **A parcel that arrives long after the station became free.** The clock must jump to its arrival.
- **Only 1 parcel in all.** Its finish time is its arrival plus its size, and the idle stretch is its arrival.

## Coming Up With The Solution

Let's work small cases by hand.

**Example 1:** the sample above.

At time 4 the station is free and 3 parcels wait: belt 1's second, which arrived at 2, and belt 2's 2 parcels, which arrived at 1. Rule 3 picks an arrival of 1, so a belt 2 parcel. Rule 4 says belt 2's parcels go in input order, so the first one.

**Why this example?** It shows that the station does not just alternate belts, and does not empty belt 1 first. It goes by arrival time. Belt 2 sends 2 parcels in a row while belt 1 waits, because they arrived earlier.

**Example 2:**

```
2 2
3 5
0 1
3 2
0 7
```

All 4 parcels arrive at time 3. Belt 1's sizes are 5 and 1, belt 2's are 2 and 7. The station is idle from 0 to 3. Then the tie rule says belt 1 first: its parcels go 3 to 8 and 8 to 9. Then belt 2's: 9 to 11 and 11 to 18. The output is 8, 9, 11, 18 and the longest idle stretch, 3.

**Why this example?** Everything is a tie, so rule 4 decides the whole order. If belt 2 went first on a tie, the finish times would be 17, 18, 5 and 12: every line wrong. The idle stretch at the very start also counts.

**Example 3:**

```
0 3
1000000000000 1000000000
1000000000000 1000000000
0 1
```

Belt 1 is empty. Belt 2's parcels arrive at 10^12, 2 · 10^12 and 2 · 10^12. The station waits 10^12 seconds, packs the first parcel until 1001000000000, waits again until 2 · 10^12, packs the second until 2001000000000, and then the third until 2001000000001. The longest idle stretch is the first one, 10^12.

**Why this example?** An empty belt, numbers far beyond an `int`, and idle stretches. The station must jump its clock forward to each arrival. A solution that just adds the sizes would print 1000000000 for the first finish time, as if the parcel were packed before it arrived.

**Example 4:**

```
3 2
2 3
1 2
6 1
4 1
5 2
```

Belt 1's parcels arrive at 2, 3 and 9. Belt 2's arrive at 4 and 9.

| free at | fronts (arrival) | takes | idle | packs | finishes |
|---|---|---|---|---|---|
| 0 | belt 1: 2, belt 2: 4 | belt 1 | 2 | 2 to 5 | 5 |
| 5 | belt 1: 3, belt 2: 4 | belt 1 | 0 | 5 to 7 | 7 |
| 7 | belt 1: 9, belt 2: 4 | belt 2 | 0 | 7 to 8 | 8 |
| 8 | belt 1: 9, belt 2: 9 | belt 1 (tie) | 1 | 9 to 10 | 10 |
| 10 | belt 2: 9 | belt 2 | 0 | 10 to 12 | 12 |

The output is 5, 7, 10, 8, 12 and the longest idle stretch, 2.

**Why this example?** It has a bit of everything: idle at the start, a parcel that waits on 1 belt while the other belt's front is older, a tie after an idle stretch, and a belt that runs out first.

What do we notice?

- **The station always took 1 of the 2 fronts.** Never a parcel further back on a belt.
- **The choice depended only on the arrival times of the fronts,** never on the sizes or on `cur`.
- **The idle stretches are exactly the moments when the chosen parcel arrived after `cur`.**

### Why only the fronts matter

Let's prove the first 2 observations, because the fast solution rests on them.

On each belt, arrival times never decrease, because every gap is at least 0. So on each belt, the front has the earliest arrival of all parcels left on that belt, and rule 4 says it goes before the others of its belt on a tie. So the parcel picked by rules 3 and 4 is always 1 of the 2 fronts.

Now which front? Suppose the station is free at time `cur`.

- If both fronts have arrived, rule 3 takes the earlier one, and rule 4 takes belt 1 on a tie.
- If only 1 front has arrived, it takes that one. Its arrival is at most `cur`, and the other front's arrival is after `cur`, so it is also the earlier front.
- If neither has arrived, the station waits for the first arrival, which is the earlier front, and on a tie both arrive together and belt 1 goes first.

In every case the station takes **the front with the smaller arrival time, belt 1 on a tie**. The sizes and `cur` never enter the choice. So the packing order is simply the 2 belts merged by arrival time, the way merge sort merges 2 sorted lists, with ties going to belt 1.

### Brute force

Do exactly what the statement says, with no insight at all:

```
now = 0
while some parcel is unpacked:
    waiting = all unpacked parcels with arrival <= now
    if waiting is empty:
        next = smallest arrival among unpacked parcels
        longest = max(longest, next - now)
        now = next
        continue
    p = the waiting parcel with the smallest (arrival, belt, position)
    now = now + size of p
    finish of p = now
```

Why is it correct? It is rules 3 to 6, word for word. The key `(arrival, belt, position)` is rule 4: earliest arrival first, then belt 1 before belt 2, then input order on a belt.

How fast is it? Each pick scans all `n` parcels, and there are `n` picks. For `n = 10^5` that is about 10^10 steps. A C++ version that scans all parcels for every pick took about 6.5 seconds on our largest tests, against a limit of 1 second. It is still a perfect checker for small tests, and our brute force is exactly this.

### Optimal

Now use the merge. Keep 2 pointers, `i` on belt 1 and `j` on belt 2, both starting at 0. Repeat until both belts are empty:

1. Choose the belt. Belt 1 if belt 2 is empty, or if belt 1 is not empty and `arr1[i] <= arr2[j]`. Otherwise belt 2.
2. `start = max(cur, arrival of the chosen front)`.
3. `idle = start - cur`. If it beats `longest`, store it.
4. `cur = start + size`. Store `cur` as the chosen parcel's finish time, and move that belt's pointer by 1.

The `<=` in step 1 is the tie rule. The `max` in step 2 is the waiting rule. Step 3 is the idle rule. Step 4 is the packing rule. Each checklist line from the statement is 1 line of code.

We write step 1 as a small helper with a clear name, `belt1Next(i, j)`, so that the empty-belt checks live in 1 place:

```
belt1Next(i, j):
    if i == n1: return false      // belt 1 is empty
    if j == n2: return true       // belt 2 is empty
    return arr1[i] <= arr2[j]     // ties go to belt 1
```

Why is it correct? The proof above shows that the next parcel packed is always the front chosen in step 1. Given that parcel, steps 2 to 4 are rules 5 and 6 exactly: the station starts when it is free and the parcel is there, which is the later of the 2 moments, and any gap between them is idle time. By induction over the parcels, every finish time and every idle stretch is the one the statement describes.

How fast is it? Each loop packs 1 parcel and does O(1) work. So it is O(n1 + n2), about 10^5 steps for the largest test.

Let's check Example 2 with the loop. `cur = 0`. Both fronts arrive at 3, `3 <= 3`, so belt 1. `start = max(0, 3) = 3`, idle 3, `cur = 8`. Fronts 3 and 3 again, belt 1: `start = 8`, idle 0, `cur = 9`. Belt 1 is empty, so belt 2: `start = 9`, `cur = 11`. Then `start = 11`, `cur = 18`. Output 8, 9, 11, 18 and 3.

> **Note:** The arrival times can be built while reading, with a running sum per belt. Reset the sum to 0 before belt 2's lines. Forgetting the reset makes belt 2's parcels arrive as if belt 2 started after belt 1's last parcel.

### Why not just sort all the parcels?

Since the order is "by arrival time, then belt 1 before belt 2, then input order", another correct way is to put all parcels in 1 list and sort it by the key `(arrival, belt, position)`. Then walk the sorted list with the same 3 lines: `start = max(cur, arrival)`, idle, `cur = start + size`. That is O(n log n), which is also fast enough for 10^5 parcels.

The key must hold all 3 parts. If you sort by arrival alone with an unstable sort, such as C++ `std::sort`, 2 parcels with the same arrival can come out in any order, and the tie rule is lost. `std::stable_sort` on arrival alone keeps the input order on ties, but only if belt 1's parcels are placed before belt 2's in the list. Java's `Arrays.sort` on an array of objects is stable too, so the same condition holds there. It is safer to put the whole rule in the key than to rely on stability, because the next person to edit the code may not know that the order of the list matters.

The merge does the same job in O(n), with no extra list and no sort. Both belts are already sorted, so a sort would only repeat work that the input has done for us.

### The tempting wrong turn: `<` instead of `<=`

The merge step compares 2 arrival times. Written as `arr1[i] < arr2[j]`, it reads naturally: "take belt 1 if its parcel arrived earlier". But on a tie, `<` is false, and belt 2 goes first.

**But this gives the wrong answer!** In Example 2 every arrival is a tie. With `<`, belt 2's parcels go first: 3 to 5 and 5 to 12, then belt 1's: 12 to 17 and 17 to 18. The output becomes 17, 18, 5, 12, and all 4 finish times are wrong. Ties are not rare: any 2 parcels on different belts with the same arrival make them, and our tests copy 1 belt's gaps onto the other on purpose.

> **Note:** For every comparison in a simulation, ask "what happens on equality?" and find the sentence in the statement that answers it. Here it is rule 4: belt 1 first. That is `<=`, not `<`.

### The other wrong turns

**Wrong turn 2: the clock never waits.** Write `cur = cur + size` instead of `cur = max(cur, arrival) + size`. The order of parcels is still right, because the merge does not use `cur`. But a parcel that arrives later than `cur` is packed before it even arrives. In Example 3 the first finish time becomes 1000000000 instead of 1001000000000, and the station is never idle, so the last line is 0 instead of 10^12.

**Wrong turn 3: scan every parcel for every pick.** It is the brute force: correct, but O(n²), about 10^10 steps for 10^5 parcels.

**Wrong turn 4: 32-bit times.** The gap alone can be 10^12. Even if the gaps were small enough to fit, the finish times are sums of up to 10^5 sizes of up to 10^9, about 10^14. An `int` for `cur` or for the finish times wraps around after 2147483647.

**Wrong turn 5: print in packing order.** It prints the right numbers in the wrong lines. In the sample, the second line would be 6 instead of 12.

**Wrong turn 6: forget an empty belt.** With `n1 = 0`, reading `arr1[0]` in the comparison is out of bounds. In C++ that is undefined behaviour, and it may even print the right answer on your machine. The helper's first 2 checks prevent it.

**Wrong turn 7: count the time after the last parcel as idle.** The statement counts idle stretches only up to the last finish. After the last parcel there is nothing more to wait for, and there is no "next arrival" to measure a stretch to.

### The types in C++ and Java

In C++, `std::max(cur, arrive)` needs both arguments of the same type. If `cur` is a `long long` and `arrive` an `int`, it does not compile, which is a helpful warning. Keep every time as `long long`: the gaps, the arrivals, the sizes, `cur`, `start`, `idle`, `longest` and the finish times. Read the gaps with `cin >> d` into a `long long` (or `%lld` in C).

In Java, `Math.max(long, long)` exists and works. Use `long` everywhere, and read the input with a fast reader. 10^5 lines are fine with `BufferedReader` and `StringTokenizer`, or with a small byte reader as our reference does. `Scanner` is several times slower and should be avoided.

## Writing The Solution

The plan is clear. Sanity checks first:

- Are the arrivals running sums per belt, with the sum reset to 0 for belt 2?
- Are all times 64-bit?
- Does the belt choice use `<=`, so ties go to belt 1?
- Does it check for an empty belt before reading its front?
- Is the start `max(cur, arrival)`, and the idle stretch `start - cur`?
- Is each finish time stored in its parcel's slot, and printed in input order?
- Is the idle stretch at the start counted, and nothing after the last parcel?

[[code-tabs]]

The C++ and Java code match line by line: the same running sums while reading, the same helper `belt1Next`, and the same 4-line loop body. C++ collects the output in a `string` and Java in a `StringBuilder`, each printed once. JavaScript does the whole simulation in `BigInt`, because times reach about 10^17, past 2^53. Python uses its own integers. C uses `long long` arrays and 1 output buffer.

## Testing / Reflection

Let's run the Python reference on Example 4.

[[visual:belt-merge-dry-run]]

The station is idle from 0 to 2 and packs belt 1's first parcel until 5. Belt 1's second parcel arrived at 3, before belt 2's front at 4, so it goes next, until 7. Then belt 2's front, which has been waiting since 4, until 8. At 8 both fronts arrive at 9: a tie, so belt 1 goes first, after an idle stretch of 1, until 10. Belt 2's last parcel finishes at 12. The longest idle stretch is the first one, 2.

**Time complexity:** O(n1 + n2). Reading builds the arrival times in 1 pass, and the merge packs 1 parcel per loop. The scan of every parcel per pick is O((n1 + n2)²).

**Space complexity:** O(n1 + n2) for the arrivals, the sizes and the finish times.

Interesting observations:

- **A queue that serves "the earliest of several sorted streams" is a merge.** With 2 streams it is 2 pointers. With many streams it would be a heap of the fronts.
- **The order and the timing are separate questions.** The merge decides the order from the arrival times alone, and the clock decides the times. Seeing this split turns a tricky event simulation into 2 simple loops.
- **Every comparison needs a tie rule, and every clock needs a wait rule.** These 2 lines, `<=` and `max`, are where most wrong answers come from.
- **Corner cases are part of the checklist:** an empty belt, gaps of 0, a long idle stretch at the start.

How we tested it:

- The brute force, which scans every unpacked parcel at every free moment, checked every small test.
- Tests where belt 2 copies belt 1's gaps make many ties and catch `<` instead of `<=`.
- Bursts of parcels with long pauses between them make the station idle often, and catch a clock that never waits.
- Gaps near 10^12 and sizes near 10^9 catch 32-bit times.
- Tests with 1 empty belt check the helper's guards.
- Large tests with 10^5 parcels make the scan of every parcel run out of time.

Common mistakes:

- `<` instead of `<=` in the belt choice.
- `cur += size` with no `max(cur, arrival)`.
- `int` for any time.
- Not resetting the running sum for belt 2.
- Printing in packing order.
- Reading the front of an empty belt.
- Scanning every parcel to find the next one.

Related problems in this chapter: `ration-queue-rounds` (a queue served in a fixed order, simulated round by round) and `bus-route-load` (a running total along a route, where the order of events matters).

Interview follow-ups:

- **What if there were `b` belts?** Keep the `b` fronts in a min-heap ordered by `(arrival, belt number)`. Each pick pops the smallest and pushes that belt's next parcel: O(n log b).
- **What if the station took the smallest parcel among those waiting, not the earliest?** Then the order depends on `cur`, and the merge no longer works. Add every arrived parcel to a heap ordered by size, and when nothing waits, jump to the next arrival.
- **What if there were 2 packing stations?** Keep the free times of both stations, and give the next parcel to the station that is free first. The parcel order is still the merge, if the rule is still "earliest arrival first".

**Revision card:** the next parcel is always a belt front, and it is the front with the earlier arrival, belt 1 on a tie, so the order is a merge with 2 pointers; `start = max(cur, arrival)`, `idle = start - cur`, `cur = start + size`; `<=` for the tie rule; arrivals are running sums per belt; every time is 64-bit; store finish times per parcel and print in input order; O(n1 + n2).

**Turn each sentence of the statement into 1 line, and decide every equality on purpose: the whole simulation is a merge, a `max` and a `<=`.**
