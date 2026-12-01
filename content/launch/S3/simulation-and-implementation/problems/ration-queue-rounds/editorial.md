## Problem

**`n` people stand in a queue. Person `i` needs `a_i` grams of rice. At each visit the front person gets at most `k` grams; if they still need more, they go to the back of the queue, otherwise they go home. Print the people's numbers in the order they go home.**

```
Input:
5 3
7 3 9 4 6

Output:
2 4 5 1 3
```

With `k = 3`, person 2 needs 3 grams and is done after 1 visit. Persons 4 and 5 need 2 visits each, and persons 1 and 3 need 3 visits each. Inside each group, the queue order decides.

## Understand The Problem

The story: the ration shop in Kendrapara, Odisha. Dealer Sarojini has 1 scoop that holds `k` grams. People come to the counter 1 at a time. Anyone who still needs rice after a visit joins the back of the queue. We must say who goes home first, second, and so on.

At first sight this is the easiest kind of simulation: a queue, a loop, done. The catch is in the limits. A need can be 10^9 grams and `k` can be 1. Then 1 person alone makes 10^9 visits. The statement tells us **what** happens; it does not promise that doing it visit by visit is fast enough. This problem is about noticing that, and finding a shortcut that gives exactly the same answer.

**Checklist from the statement.**

1. The queue starts as persons 1, 2, ..., `n`, front to back.
2. The front person gets `min(k, what they still need)` grams.
3. If they still need rice, they go to the **back** of the queue.
4. If they need nothing more, they go home, and we write down their number.
5. Nothing else ever changes the queue: nobody joins, leaves early or overtakes.
6. A need that is an exact multiple of `k` ends **with** the visit that gives the last full `k` grams. There is no extra visit for "0 grams left".

Rule 6 is spelled out because it is where most bugs live. If person 1 needs 6 grams and `k = 3`, they get 3 grams, go to the back, get 3 more grams, and go home. That is 2 visits, not 3.

**The limits.** `n` is at most 8·10^4, while `k` and every `a_i` are at most 10^9. The number of visits of person `i` is `a_i / k` rounded up. With `k = 1` and needs near 10^9, the total number of visits is about 8·10^4 · 10^9 = 8·10^13. Even at 10^9 simple steps per second, that would take more than 20 hours.

> **Note:** Before you write a simulation, count its steps with the worst limits. "How many times does the main loop run?" If the answer is far beyond 10^8, the literal simulation is only a checker for small tests, and you need to jump over the repeated part.

The shape of the solution:

```
read n, k, a -> visits of each person -> sort by (visits, position) -> print the positions
```

## Coming Up With The Solution

**State of the literal simulation.** If we play the queue, we must store, for each person in the queue, their number and how much they still need. The queue itself is the state. That is simple and clearly correct, so we keep it as our brute force.

**Example 1:** `k = 3`, needs `7 3 9 4 6` → `2 4 5 1 3`.

**Why this example?** It mixes exact multiples (3, 9, 6) with other needs (7, 4), and it shows people overtaking each other only through rounds. Let's play it. Visits 1 to 5 serve persons 1 to 5 once each. Person 2 needed exactly 3: goes home. The others still need 4, 6, 1 and 3, and the queue is `1 3 4 5`. Visits 6 to 9: person 1 now needs 1, person 3 needs 3, person 4 gets its last 1 gram and goes home, person 5 gets its last 3 grams and goes home. The queue is `1 3`. Visits 10 and 11: person 1 gets its last gram, person 3 gets its last 3 grams. The order is `2 4 5 1 3`.

Look at how the visits fell. Every person was served exactly once in visits 1 to 5. Every person still in the queue was served exactly once in visits 6 to 9. Then once more in visits 10 and 11. The queue moves in **rounds**.

**Example 2:** `k = 5`, needs `9 6 12 2` → `4 1 2 3`.

**Why this example?** Person 1 needs 9 grams, person 2 only 6. Both need 2 visits. Who goes home first? Person 1, because in round 2 person 1 is still ahead of person 2 in the queue. A smaller need does not mean an earlier finish. Only the number of visits matters, and then the queue order.

**Example 3:** `k = 10^9`, needs `1000000000 1 999999999` → `1 2 3`.

**Why this example?** Every need is at most `k`, so everybody goes home on their first visit, in queue order. Person 1 needs exactly `k`: 1 visit. A formula that gives 2 visits for an exact multiple sends person 1 to the end.

### Brute force

The literal queue:

```
queue = [(1, a_1), (2, a_2), ..., (n, a_n)]
while queue is not empty:
    (who, left) = pop the front
    left = left - min(k, left)
    if left == 0: write down who
    else: push (who, left) at the back
```

It is the checklist line by line, so it is correct. Its running time is the total number of visits, the sum of `ceil(a_i / k)`. On our biggest test (`k = 1`, 8·10^4 needs near 10^9) that is about 8·10^13. We ran a C++ version of it: after 10 seconds it was still going. With small needs it is perfect, and we use it to check our fast solution.

### Optimal

**Step 1: count each person's visits.** Person `i` gets `k` grams on every visit except maybe the last. So after `v` visits they have received `min(a_i, v · k)` grams. They are done when `v · k ≥ a_i`, so the number of visits is the smallest such `v`:

```
v_i = ceil(a_i / k) = (a_i + k - 1) / k      (integer division)
```

Why does `(a + k - 1) / k` round up? Write `a = q · k + r` with `0 ≤ r < k`. If `r = 0`, then `a + k - 1 = q · k + (k - 1)`, and the integer division gives `q`: exact multiples are not pushed up. If `r ≥ 1`, then `a + k - 1 = (q + 1) · k + (r - 1)`, and since `r - 1 < k` the division gives `q + 1`. That is exactly "round up".

Check it on Example 1 with `k = 3`: `7 → 3`, `3 → 1`, `9 → 3`, `4 → 2`, `6 → 2`.

**Step 2: the queue moves in rounds.** Call round 1 the first `n` visits: everybody is served once, front to back. Then round 2: everybody still in the queue is served once more, and so on. Is this always true? Yes. A person who is not done goes to the back, behind everyone else who is still waiting. So after round 1 the queue holds exactly the unfinished people, **in the same relative order** as at the start. Nobody overtakes anybody (rule 5), so this repeats every round.

So person `i` goes home in round `v_i`. And in 1 round, people are served in their first queue order, so among people with the same `v_i`, the 1 with the smaller number goes home first.

**Step 3: sort.** The order of going home is the people sorted by `(v_i, i)`. That is the whole solution:

```
for i = 1 .. n: key_i = (ceil(a_i / k), i)
sort the keys
print the i of each key in order
```

**State of the fast solution.** Compare it with the literal queue. There, the state was the whole queue with every remaining need, and it changed on every visit. Here, the state is 1 pair per person, `(v_i, i)`, computed once and never changed. The rounds are still there, but only as a number in the key. We replaced "what the queue looks like after each visit" by "in which round each person leaves", and that is all the output needs.

Let's check Step 2 on Example 2 round by round. With `k = 5`, round 1 serves persons 1, 2, 3, 4 in that order. Person 4 (need 2) goes home; the others still need 4, 1 and 7, and the queue is `1 2 3`, the same relative order. Round 2 serves 1, 2, 3: persons 1 and 2 go home, person 3 still needs 2. Round 3 serves person 3, who goes home. The rounds are `2 2 3 1`, exactly the values of `ceil(a_i / 5)`.

This is the "find a formula when the simulation is too long" idea of this chapter. We did not skip the rules; we proved what they produce, round by round, and computed it directly.

**Wrong turn 1: keep the literal queue anyway.** It passes every sample, and it even passes big tests when `k` is large. **But this gives the wrong answer!** Not a wrong number, but no number at all: on a test with `k = 1` and needs near 10^9 it needs about 8·10^13 visits, and the judge stops it with Time Limit Exceeded. A tempting middle way is "give each person `k` grams per round, but loop over rounds". That is still `max(v_i)` rounds, up to 10^9, each touching many people. Only the formula avoids the loop.

**Wrong turn 2: `a / k + 1` visits.** Some people write the round-up as "divide and add 1". That is right when `k` does not divide `a`, and 1 too much when it does. In Example 1, person 5 needs 6 with `k = 3`: the right answer is 2 visits, the wrong formula says 3. Person 5 then goes home after person 1, and the program prints `2 4 1 5 3`. Example 3 breaks it too: person 1 needs exactly `k`, gets 2 visits, and drops to the end.

**Wrong turn 3: sort by need.** It sounds reasonable: "who needs less, finishes first". It is true when `k = 1`, because then the visits equal the need. In general it is false. In Example 2, persons 1 and 2 need 9 and 6, but both finish in round 2, and person 1 is ahead in the queue. Sorting by need prints `4 2 1 3`. The rounds care about `ceil(a_i / k)`, not about `a_i`.

> **Note:** "Simulate by rounds" works when 1 round leaves the order of the remaining items unchanged. Prove that before you use it. Here it holds because going to the back keeps everyone's relative order; if people could overtake, it would break.

**C++.** Store `k` and the needs as `long long`. With values up to 10^9, `a + k - 1` is at most 2·10^9 - 1, which still fits in an `int` (2147483647 is the limit), but there is no reason to go near the edge. Use a `vector<pair<long long, int>>` with `(visits, position)` and `sort`; pairs compare by the first element, then the second, which is exactly our order. A small lambda `visits(need)` keeps the formula in 1 place. Build the output in 1 `string`.

**Java.** Sorting objects with a comparator is slower than sorting primitives. Our reference packs both parts into 1 `long`: `key = visits << 20 | position`. Positions are below 2^20 (that is 1048576, more than 8·10^4), and visits are at most 10^9, so the key fits easily. `Arrays.sort` on a `long[]` then sorts by visits first and by position second. Read the input with a `DataInputStream` and a `readLong` helper.

## Writing The Solution

Before typing, check:

- Is the round-up `(a + k - 1) / k`, and does it give 1 for `a = k`?
- Do ties go by position, not by need?
- Is there no loop that runs once per visit or once per round?
- Is the output 1 line with spaces?

[[code-tabs]]

All 5 versions do the same 3 things. They compute each person's number of visits with the round-up formula. They sort the people by visits, and by position among equal visits. They print the positions in that order. Python and C++ sort pairs; Java and C sort packed `long` keys; JavaScript sorts pairs with a 2-part comparator.

## Testing / Reflection

Let's watch the Python version on sample 1.

[[visual:ration-dry-run]]

The first loop turns the needs `7 3 9 4 6` into visits `3 1 3 2 2`. After sorting, the pairs are `(1, 2), (2, 4), (2, 5), (3, 1), (3, 3)`. The second loop reads off the people: `2 4 5 1 3`. That is the same order we got by playing all 11 visits by hand, but it took 5 small steps and 1 sort.

The corner cases by hand:

- Needs `4 2 6 2` with `k = 2`: all exact multiples, visits `2 1 3 1`, order `2 4 1 3`.
- Needs `5 6 4` with `k = 5`: visits `1 2 1`. Person 1, with need exactly `k`, goes home in round 1, before person 3. Order `1 3 2`.
- Needs `3 3 3 3 3` with `k = 2`: everybody needs 2 visits, so the order is the queue order `1 2 3 4 5`.
- `k = 1`: visits equal needs, and the order is by need, then by position.

Then a stress test against the literal queue, on small needs where it is fast:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The small tests use `k` from 1 to 4 and needs up to 12, so exact multiples are common. Our solution agreed on all 300. The `a / k + 1` version differed on 107 of them, and the "sort by need" version on 95.

> **Note:** Keep the literal simulation even after you find the formula. It is the best possible checker: it is obviously right, and on small inputs it is fast. The formula is only trusted after it agrees with it on hundreds of random cases.

**Time complexity:** O(`n log n`) for the sort. Computing the visits is O(`n`).

**Space complexity:** O(`n`) for the keys.

Interesting observations:

- **Count the loop before you write it.** The literal queue is correct, but 8·10^13 visits is not a program, it is a wait.
- **Rounds keep the order.** Going to the back never lets anyone overtake, so 1 round looks exactly like the first pass over the queue, minus the people who left.
- **Round up with integers.** `(a + k - 1) / k` is exact, avoids floating point, and handles exact multiples.

How we tested it:

- The literal queue checked small cases with many exact multiples.
- Needs that are exact multiples of `k` catch `a / k + 1`.
- A big need ahead of a smaller 1 in the same round catches "sort by need".
- `k = 1` with needs near 10^9 catches the literal queue (TLE).
- 8·10^4 people check the speed of the sort.

Common mistakes:

- Simulating visit by visit when needs are huge.
- Rounding up with `a / k + 1`.
- Sorting by need instead of by number of visits.
- Using floating point `ceil(a / (double) k)`, which can be wrong when the numbers are large.
- Breaking ties in the wrong direction (by larger position first).

Related problems in this chapter: `parking-gate-log` (a queue driven by events) and `pass-the-parcel-circle` (another circle of people, where the order in which they leave is the answer).

Interview follow-ups:

- **What if we want the visit number at which each person goes home, not just the order?** Person `i` goes home after all full rounds before `v_i`, plus their place in round `v_i`. Count, for each round, how many people are still there; sorting by `v_i` gives it with prefix counts.
- **What if `k` changes every round (`k_1, k_2, ...`)?** Then a person goes home in the first round `r` with `k_1 + ... + k_r ≥ a_i`. Build prefix sums of `k` and binary search each `a_i`.
- **What if the shop closes after `T` visits?** Find the round in which visit `T` falls by counting people per round, and print only the people who finished before it.
- **What if some people are elderly and always served first in each round?** Then inside a round the order is "elderly first, then by position": just add that to the sort key.

**Revision card:** person `i` finishes in round `ceil(a_i / k) = (a_i + k - 1) / k`. Going to the back keeps the relative order, so inside a round the first queue order holds. Sort by (round, position). Traps: the literal queue (TLE), `a / k + 1` (exact multiples), sorting by need.

**When a simulation repeats the same pattern again and again, prove what 1 round does, and jump straight to the end with a formula.**
