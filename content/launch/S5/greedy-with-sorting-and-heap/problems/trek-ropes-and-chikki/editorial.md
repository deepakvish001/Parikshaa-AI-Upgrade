## Problem

**Camp `i` is at height `h[i]`. Each climb of `d` metres needs one rope (there are `k`) or `d` units of energy (there are `E`). Going down is free. Print the index of the farthest camp Kabir can reach from camp 0.**

```text
Input              Output
1                  4
7 1 5
4 2 7 6 9 14 12
```

The climbs on the way are 5 metres (camp 1 to 2), 3 metres (camp 3 to 4) and 5 metres (camp 4 to 5). To reach camp 4, Kabir puts the rope on one 5-metre climb and pays 3 units of energy. To reach camp 5 he would also need the second 5-metre climb: one rope covers 5, and paying `3 + 5 = 8` is more than his 5 units. So he stops at camp 4.

## Understand The Problem

Let's not jump to code. The trouble in this problem is that Kabir must pay for each climb **when he meets it**, but the right way to pay depends on climbs he has **not seen yet**. A rope used on a small climb today may be badly missed tomorrow. If we understand how to get around that, the code is a few lines.

> **Note:** In an interview, when a resource of two kinds ("free passes" and "money") must be spent on a sequence, ask: "for a **fixed** stretch of the sequence, what is the best way to spend?" Often that question has an easy answer, and the real work is to keep that answer up to date as the stretch grows.

Let's break the statement into its **key parts**:

- Camps are visited **in order**, from 0. No skipping, no going back.
- Only **climbs** cost something; a step down or a level step is free.
- A climb is paid with **one rope** (any size of climb) or with **energy equal to its height**.
- There are `k` ropes and `E` units of energy in total.
- We print the **index** of the farthest camp reached, from 0 to `n - 1`.
- `E` can be up to `10^14`: **64-bit**.

Before any logic, let's write the shape of the function we will fill in:

```python
def farthest_camp(h, ropes, energy):
    # h[i]: the height of camp i
    # ropes: k, the number of ropes; energy: E
    # return: the largest index j such that camps 0..j can all be reached
    ...
```

We don't know the body yet. But we know it gets one trek and returns one index.

### Questions about the input

- Can `k` be 0? **Yes.** Then every climb is paid with energy.
- Can `E` be 0? **Yes.** Then only ropes can pay.
- Can `k` be larger than the number of climbs? **Yes.** Then Kabir reaches the end.
- Can two camps have the same height? **Yes.** That step is free.
- How big are the heights? **0 to `10^6`.** A single climb is at most `10^6`, but the climbs add up to far more than `2^31`.

### Questions about the answer

- If the first step is already an unpayable climb, what is printed? **0**: Kabir stays at camp 0.
- If `n = 1`? **0**: he is already at the only camp.
- Does it matter which climbs got the ropes? **No.** Only the index.

### Questions about the climbs

- Does a climb of 1 metre need a whole rope if Kabir chooses a rope? **Yes.** A rope covers one climb of any size, so using it on a tiny climb is a waste.
- Can a climb be paid partly with energy and partly with a rope? **No.** One way or the other.
- Must Kabir decide at the bottom of the climb? In the story, yes. But since we only count ropes and energy, we are allowed to **change our mind later in the computation**, as long as the final plan is one he could have followed. That freedom is the key to the fast solution.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
heights 0 3 4 5, k = 1, E = 3       climbs: 3, 1, 1     ->  3
```

**Why this example?** It breaks "pay with energy while you can". That rule pays the 3-metre climb with all 3 units, uses the rope on the next 1-metre climb, and is stuck before the last one: camp 2. The right plan puts the rope on the 3-metre climb and pays `1 + 1 = 2`: camp 3.

```text
heights 0 1 8 8, k = 1, E = 5       climbs: 1, 7        ->  3
```

**Why this example?** It breaks the opposite rule, "use the ropes first". That rule spends the rope on the 1-metre climb, and then cannot pay 7 with 5 units: camp 1. The right plan pays 1 with energy and ropes the 7: camp 3.

```text
heights 9 5 1, k = 0, E = 0                              ->  2
```

**Why this example?** No climbs at all. With no ropes and no energy, Kabir still reaches the end, because going down is free.

We will use the first sample for the hand run: it has three climbs, one rope, and a moment where the energy runs out.

Some observations:

- If Kabir can reach camp `j`, he can reach every camp before it. So the answer is the **last** camp of a reachable prefix, and we can walk forward until we fail.
- For a **fixed** target camp `j`, the climbs on the way are known. Then the best plan is easy: put the `k` ropes on the `k` **largest** climbs and pay the rest with energy.
- So camp `j` is reachable exactly when (sum of climbs up to `j`) minus (sum of the `k` largest of them) is at most `E`.

Why the largest? Take any plan for a fixed stretch where a rope covers a climb `a` and energy pays a climb `b` with `b > a`. Swap them: the rope covers `b` and energy pays `a`. The energy spent goes down by `b - a`, and the ropes used stay the same. Repeat until the ropes sit on the largest climbs. That is the **exchange argument** for this problem.

### Brute force

The most direct method tries every way to choose the roped climbs for each prefix:

```python
for j in range(1, n):
    climbs = [h[i + 1] - h[i] for i in range(j) if h[i + 1] > h[i]]
    # try every set of at most k climbs as the roped ones
    # camp j is reachable if some choice leaves paid <= energy
```

It is correct and our `brute.py` uses it, but the number of sets grows like `2^n`. A smarter slow method uses the observation above: for each camp, sort the climbs seen so far, take away the `k` largest, add up the rest and compare with `E`. That is correct too, but it sorts up to `n` numbers for each of `n` camps: about `n^2 log n` steps. With `10^5` camps that is around `10^11` steps, far too slow.

Here is that slow method on the first sample, so you can see the numbers it computes:

```text
camp j   climbs so far   k largest   rest   paid   paid <= 5 ?
2        5               5           -      0      yes
4        5 3             5           3      3      yes
5        5 3 5           5           3 5    8      no  -> answer 4
```

Every row starts again from scratch: it sorts all the climbs so far, even though only one new climb arrived. The heap method keeps the work of the earlier rows and only fixes what the new climb changes.

There is also a correct "better" method: **binary search** on the answer `j`, and check each guess by sorting the climbs up to `j`. Reachability is a prefix property, so binary search works, and the cost is `O(n log^2 n)`. It is fast enough here. But there is an even simpler method that needs only one pass.

```python
lo, hi = 0, n - 1
while lo < hi:
    mid = (lo + hi + 1) // 2
    climbs = sorted(d for d in steps[:mid] if d > 0)
    if sum(climbs[:max(0, len(climbs) - k)]) <= energy:
        lo = mid
    else:
        hi = mid - 1
```

Each guess costs a sort of up to `n` climbs, and there are about `log n` guesses. It is worth knowing, because "the answer is a prefix, so binary search on its end" is a pattern you will use often. But it sorts the same climbs again and again, and the one-pass heap avoids that.

### Optimal

Let's walk camp by camp and keep the best plan for the prefix walked so far. The best plan is "ropes on the `k` largest climbs so far, energy for the rest". So we need to keep the **`k` largest climbs seen so far**, and the sum of the others.

Keeping the `k` largest values of a growing list is the classic job of a **min-heap of size `k`**:

- Each new climb `d` goes into the heap. For now, it gets a rope.
- If the heap now holds `k + 1` climbs, one of them must give its rope back. The best one to give back is the **smallest**, because it is the cheapest to pay with energy. Pop it and subtract it from the energy.
- If the energy goes below 0, the current climb cannot be done: Kabir stops at camp `i`.

```python
for i in range(len(h) - 1):
    d = h[i + 1] - h[i]
    if d <= 0:
        continue
    heapq.heappush(roped, d)
    if len(roped) > ropes:
        small = heapq.heappop(roped)
        energy -= small
        if energy < 0:
            return i
return len(h) - 1
```

This is a **regret greedy**. Kabir does not decide at the bottom of a climb whether it gets a rope. He gives it a rope **for now**, and when he runs out of ropes he takes one back from the smallest climb so far, paying for that climb after the fact. Since energy and ropes are only counted, not used in a fixed order, paying "late" for an old climb is the same as having paid for it at the time.

Let's make that last sentence precise, because it is the heart of every regret greedy. At the end, the heap tells us a plan: these climbs used ropes, all the other climbs used energy. Could Kabir have followed that plan in real life, deciding at the bottom of each climb? Yes: he knows the plan in advance (in our story, think of it as a plan made the night before with the trail map). He uses at most `k` ropes, because the heap never holds more than `k` climbs at the end, and he spends exactly the paid sum, which is at most `E`, because we stopped as soon as it passed `E`. The order in which the computation found the plan does not matter; only the plan does.

Why is the heap always right? After each climb, the heap holds exactly the `min(k, climbs so far)` largest climbs, and `energy` is `E` minus the sum of all the other climbs. When a new climb arrives, the `k` largest of the new list are the `k` largest of the old list plus the new climb, minus the smallest of those `k + 1`. That is exactly what the push and pop do. So `energy` is always `E` minus the cheapest possible bill for the prefix, and `energy < 0` means the prefix cannot be done by any plan.

A tiny example shows the invariant at work. Say `k = 2` and the climbs come as 4, 9, 2, 7.

```text
climb  heap after push   pop   heap after   paid so far
4      4                 -     4            0
9      4 9               -     4 9          0
2      2 4 9             2     4 9          2
7      4 7 9             4     7 9          6
```

After each row, the heap holds the two largest climbs so far, and "paid so far" is the sum of the others: after 4, 9, 2, 7 the two largest are 9 and 7, and `4 + 2 = 6` is paid. Notice that the 4-metre climb held a rope for two rows and then gave it up, when the 7 came. That is the undo.

Let's run it by hand on the first sample, heights `4 2 7 6 9 14 12`, `k = 1`, `E = 5`.

```text
step       climb  heap (roped)  pops  energy  note
0 -> 1     -      -             -     5       going down: free
1 -> 2     5      5             -     5       the rope goes on 5
2 -> 3     -      5             -     5       going down: free
3 -> 4     3      3 5           3     2       2 climbs, 1 rope: pay the smaller, 3
4 -> 5     5      5 5           5     -3      pay 5: energy below 0, stop
```

Kabir stops before the climb from camp 4 to camp 5, so the answer is camp 4. Look at step `3 -> 4`: the rope did not move. It stayed on the 5, and the new 3-metre climb was paid. The heap made that decision by itself, because the new climb was the smallest of the two.

Now the second sample, all four treks.

```text
trek 1: heights 1 2 3 4 5, k = 0, E = 10
        climbs 1, 1, 1, 1: each is pushed and popped at once (no ropes)
        energy 9, 8, 7, 6: never below 0      ->  camp 4

trek 2: heights 0 3 4 5, k = 1, E = 3
        climb 3: heap 3
        climb 1: heap 1 3, pop 1, energy 2
        climb 1: heap 1 3, pop 1, energy 1    ->  camp 3

trek 3: heights 0 1 8 8, k = 1, E = 5
        climb 1: heap 1
        climb 7: heap 1 7, pop 1, energy 4
        level step: free                      ->  camp 3

trek 4: heights 9 5 1, k = 0, E = 0
        no climbs                             ->  camp 2
```

In trek 3, the rope first went to the 1-metre climb, and moved to the 7-metre climb when that one came. That is the "regret": the early decision was taken back at no cost.

A **wrong turn** worth seeing: "pay with energy while you have enough, and use a rope only when the energy cannot pay". It feels thrifty: ropes are rare, save them. On `0 3 4 5` with `k = 1`, `E = 3` it pays the 3-metre climb and is left with no energy, ropes the first 1-metre climb, and is stuck before the second: camp 2 instead of 3. **Lesson: a resource that can pay any amount (a rope) belongs on the biggest bills, and you cannot know the biggest bills on the day you meet the first one.**

The opposite wrong turn, "use ropes first, then energy", fails on `0 1 8 8` with `k = 1`, `E = 5`: the rope goes on the 1-metre climb, and 5 units cannot pay 7. Camp 1 instead of 3. Both fixed rules decide too early. The heap decides late, by undoing.

A third mistake is in the types. The energy spent can pass `2^31` long before `E = 10^14` runs out. If you add up the spent energy in a 32-bit `int`, it wraps around to a negative number and Kabir seems to walk for ever.

One more tempting idea: "rope a climb if it is at least the average climb so far, otherwise pay". It sounds clever, but the average says nothing about the climbs that are still to come. On `0 1 8 8` the first climb, 1, is the only climb so far, so it equals the average, and the rope goes on it; the 7 is above the new average 4 and wants a rope too, but none is left, and 5 units cannot pay 7. Any rule that decides at the bottom of each climb, without a way to change its mind, can be fooled by a big climb that comes later.

We checked the heap method against the brute force on thousands of small random treks (up to 9 camps, heights up to 10, up to 3 ropes, energy up to 15). They agree on every trek. Each of the wrong rules above disagrees within a few dozen treks, which is how the small counter-examples in this editorial were found.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the heap a **min-heap**, so that the smallest roped climb is on top? Yes.
- Do we skip steps where `d <= 0`? Yes: they are free and must not use a rope.
- Do we pop only when the heap has **more than `k`** climbs? Yes. With `k = 0` every climb is popped at once.
- Do we return `i`, the camp **before** the failed climb? Yes.
- Is the energy a 64-bit number? Yes, `long long` / `long`.

[[code-tabs]]

The C version writes its own min-heap, because C has no priority queue, and the JavaScript version uses a tiny heap class. In JavaScript the energy stays below `2^53`, so a plain `Number` is exact.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each climb is pushed into the heap of roped climbs; when there are more climbs than ropes, the smallest is paid with energy; and when the energy goes below 0, the walk stops.

[[visual:trek-dry-run]]

In the frames, watch the heap row. It never holds more than `k + 1` climbs, and only for an instant: right after a push, before the pop. The energy changes only on a pay frame, and the walk ends on the first frame where it is below 0.

### What is the time complexity?

Each climb is pushed once and popped at most once, `O(log k)` each. So the time complexity is `O(n log k)`, at most `O(n log n)`, per trek, and `O(N log N)` over the file with `N ≤ 10^5`.

### What is the space complexity?

The heap holds at most `k + 1` climbs: `O(k)`, at most `O(n)`.

### Interesting observations

- The heap never holds more than `k` climbs after a step, so with few ropes it stays tiny and the loop is close to linear.
- The answer only depends on the **multiset** of climbs on the way, not on their order inside the prefix. The order matters only because the prefix grows one climb at a time.
- If `k` is at least the number of climbs, nothing is ever popped and Kabir always reaches the end, even with `E = 0`.
- The regret is free here because energy and ropes are just **counters**. In problems where paying late costs more than paying on time, this trick needs more care.
- The same heap answers a second question on the fly: after each step, `energy` is the most energy Kabir could still have left over at that camp, over all plans.
- This is the same shape as the lesson's repair shop: take each item for now, and when a budget is broken, undo the item that is cheapest to undo. There the budget was time and the undo removed the longest repair; here the budget is ropes and the undo removes the smallest roped climb.

### Why "undo the smallest" and not "undo the newest"

When the heap is too full, it is tempting to take the rope back from the **new** climb, because that is the one we are deciding about right now. But the new climb may be the biggest so far. In the first sample, at step `4 -> 5` the new climb is 5 and the heap already holds a 5; either one can be paid, and it does not matter. In trek 3 of the second sample, though, the new climb is 7 and the roped one is 1. Taking the rope back from the newcomer would mean paying 7 with 5 units: stuck. Taking it back from the smallest, the old 1-metre climb, costs only 1. **The item to undo is the cheapest one in the heap, not the most recent.**

### A quick sanity check by hand

Before trusting any output, check it with the bill of a prefix: the sum of all climbs up to a camp, minus the `k` largest of them. A camp is reachable exactly when its bill is at most `E`, and the bills never go down as the camps go on, so the answer is the last camp whose bill fits. With no ropes at all, the bill is simply the sum of the climbs. In the first sample, the climbs up to camp 5 are 5, 3 and 5; minus the largest, the bill is 8, more than 5, so the answer is at most 4. The bill for camp 4 is 3, so the answer is exactly 4. In an interview, saying these two numbers out loud before you code is a cheap way to show you understand the problem.

### Two edge cases in words

When `k` is at least the number of climbs, the heap never grows past `k`, nothing is popped, and the energy is never touched. The loop runs to the end and returns `n - 1`, even with `E = 0`. When `k = 0`, the heap holds one climb for a moment and gives it straight back: the loop just subtracts every climb from the energy, which is exactly right when there are no ropes. Neither case needs special code, and that is a good sign that the invariant is the right one.

### Common mistakes

- Paying with energy first and using ropes only as a last resort: `0 3 4 5`, `k = 1`, `E = 3` gives 2, not 3.
- Using ropes on the first climbs: `0 1 8 8`, `k = 1`, `E = 5` gives 1, not 3.
- A max-heap instead of a min-heap: it would pay the **biggest** roped climb with energy.
- Counting a step down as a climb (a negative `d` pushed into the heap).
- Returning `i + 1` instead of `i` when stuck: Kabir did not make the climb.
- Keeping the energy, or the energy spent, in a 32-bit `int`.
- Re-sorting all climbs at every camp: correct, but about `10^11` steps on the large tests.

### How the tests catch each mistake

Treks with one big climb followed by many small ones punish the "energy first" rule. Treks with many small climbs followed by big ones punish "ropes first". A saw-shaped trek (heights 0, `10^6`, 0, `10^6`, ...) with `E = 3·10^9` makes the energy spent pass `2^31`, which catches a 32-bit counter. And saw-shaped treks with `10^5` camps and a huge `E` never stop early, so a solution that re-sorts at every camp runs out of time.

### Edge cases our tests check

`n = 1`; no climbs at all; `k = 0`; `E = 0`; `k` larger than the number of climbs; a first climb that cannot be paid (answer 0); equal heights; climbs of `10^6` metres; and the largest treks with `10^5` camps.

### Interview follow-ups

- "Find the fewest ropes needed to reach the last camp with energy `E`." Binary search on `k` with the check above, or one pass: keep all climbs in a max-heap and give ropes to the largest until the rest fit into `E`.
- "Ropes have lengths: rope `r` covers a climb of at most `L[r]` metres." Now ropes are not all the same, and a simple heap is not enough; it becomes a matching problem between ropes and climbs.
- "Kabir may also buy extra chikki bars at some camps." Careful: now paying late is not free any more. Energy bought at camp 7 cannot pay for a climb at camp 3, but the undo would do exactly that. Say in the interview that the undo assumed the resources are plain counters, and that this follow-up breaks the assumption.
- "Print which climbs used the ropes." At the end, the heap holds exactly the roped climbs of the best plan for the reached prefix.
- "Answer many questions: for each of `q` energy values, how far can Kabir go?" Run the heap pass once with unlimited energy and record, for each camp, the cheapest bill to reach it. The bills never go down along the trail, so each question is a binary search on that list: `O(n log n + q log n)`.

**Reflection: when you must commit to a choice before you see the future, commit for now and keep the commitments in a heap; when the budget runs out, undo the cheapest one, and the heap guarantees that what is left is the best plan for everything seen so far.**
