"It worked on my examples" is not a proof. The **exchange argument** is the standard way to prove a greedy. It has 4 steps:

1. Take **any** best answer, call it O. You do not know what it looks like; that is fine.
2. Find the first place where O differs from the greedy's answer G.
3. **Swap** O's choice there for G's choice, and show the result is still allowed and **no worse**.
4. Repeat. Each swap makes O agree with G in 1 more place, so O turns into G, and G is as good as the best.

**Activity selection, proved.** Let g be the talk that ends first. Take any best schedule O and let o be its first talk. Since g ends first of all, `end(g) <= end(o)`. Now swap o for g. Every other talk in O starts at or after `end(o)`, so it also starts at or after `end(g)`: nothing clashes. The new schedule has the same number of talks, so it is also a best one, and it contains g. That is the greedy choice property. After g, the talks that start before `end(g)` are useless, and the rest is the same problem on fewer talks: optimal substructure. Apply the same argument again, and the whole greedy schedule is a best one.

**Another form: "stays ahead".** Number both schedules in time order. By induction, the greedy's i-th talk ends no later than O's i-th talk: whatever O picks as its next talk, the greedy could pick it too, and it picks the one that ends first. So the greedy never runs out of talks before O does, and it takes at least as many.

**Exchange with neighbours.** For problems about an **order**, swap 2 adjacent items. At a ration shop counter in Ranchi, 6 customers need `7 2 9 4 3 6` minutes. Each waits until their own work is done, and we want the **least total waiting**: the sum of the finish times. Suppose a slow customer with time a stands just before a fast one with time b, so a > b, and the work before them ends at time T. Now they finish at T + a and T + a + b. Swapped, they finish at T + b and T + a + b. Nobody else changes, so the total drops by exactly a − b. Any order with a slower customer just before a faster one can be improved, so the best order has none: it is sorted, **shortest job first**.

The program checks every claim: the arrival order costs 112, swapping the first 2 customers (7 and 2) costs 107, a drop of 5 = 7 − 2, and shortest first costs 2 + 5 + 9 + 15 + 22 + 31 = 84, the best of all 720 orders. The worst order costs 133. Notice the totals use `long long` and `long`: with 10^5 customers of up to 10^9 minutes each, the sum passes 10^18.
