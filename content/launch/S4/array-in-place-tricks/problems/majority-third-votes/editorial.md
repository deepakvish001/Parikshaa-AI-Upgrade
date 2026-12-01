## Problem

**Given `n` votes, each a member id, print every id that has more than `n / 3` of the votes, in increasing order, or `-1` if no id does.**

```
Input:
8
4 7 4 2 7 4 7 9

Output:
4 7
```

There are 8 slips. 4 and 7 have 3 slips each, and `3 × 3 = 9 > 8`, so both join the committee. 2 and 9 have 1 slip each, far too few.

## Understand The Problem

Let's not jump to code. The task sounds like plain counting, and with a hash map it is. The real lesson here is a different question: **can we find the winners while keeping only a few numbers in memory?** Before that, let's be exact about what "winner" means.

An id **joins** when its number of slips is **more than one third** of `n`. Fractions are a trap in code, so multiply both sides by 3:

```
id joins  <=>  3 * (its slips) > n
```

Exactly one third does not join. With `n = 6`, an id needs 3 slips, because `3 × 2 = 6` is not more than 6. With `n = 7` it also needs 3 slips (`3 × 3 = 9 > 7`, but `3 × 2 = 6` is not). With `n = 8` it needs 3. With `n = 9` it needs 4.

**How many ids can join?** At most 2. If 3 different ids each had more than `n / 3` slips, together they would have more than `n / 3 + n / 3 + n / 3 = n` slips, but there are only `n`. This little fact is the key to the fast method, so keep it in mind.

Here is Sample 1 as a count table:

| id | 4 | 7 | 2 | 9 |
|---|---|---|---|---|
| slips | 3 | 3 | 1 | 1 |
| 3 × slips > 8? | 9 > 8 yes | 9 > 8 yes | 3 no | 3 no |

The shape of the solution, before we know it:

```
read n and the n ids -> find the at most 2 ids with 3 * count > n -> print them sorted, or -1
```

### Questions about the input

- How many slips? **From 1 to 10^5.**
- How large is an id? **From 1 to 10^9.** It fits in a 32-bit `int`. The ids are labels, not small numbers, so we cannot use them as array indexes.
- Can ids repeat? **Of course,** that is the whole point: repeats are votes for the same person.
- Is 0 ever an id? **No,** every id is at least 1. That lets us use 0 to mean "no candidate yet".
- Are the slips in any order? **Any order.** Winners' slips can be scattered, bunched at the start, or all at the end.

### Questions about the output

- How many ids can the answer have? **0, 1 or 2.** Never 3, as shown above.
- In which order? **Increasing.** If the 2 winners are 1000000000 and 1, print `1 1000000000`.
- What if nobody joins? **Print `-1`,** not an empty line.
- What about exactly one third? **Not enough.** `10 20 30 10 20 30` prints `-1`.

> **Note:** The phrase "more than n / 3" decides 2 of the hidden tests. Write the comparison as `3 * count > n` with integers. If you write `count > n / 3` with integer division, it is still right (for whole numbers, `count > n / 3` and `count > floor(n / 3)` say the same thing), but `count >= n / 3` is wrong, and so is `3 * count >= n`.

Now we know exactly what to print. Let's find a way to compute it.

## Coming Up With The Solution

Let's work some examples by hand.

**Example 1:** Sample 1, `4 7 4 2 7 4 7 9` → `4 7`.

**Why this example?** It has 2 winners, the most possible, so a method that can only find 1 winner fails here. The winners' slips are mixed with each other and with 2 single slips.

**Example 2:** `10 20 30 10 20 30` → `-1`.

**Why this example?** Every id has exactly one third. It checks the strict comparison: a solution with `>=` prints `10 20 30`, three ids, which we said is impossible for real winners.

**Example 3:** `1 2 3 4` → `-1`.

**Why this example?** Nobody has more than 1 slip, so nobody joins. But a voting pass (we will see it soon) leaves 4 standing as a "candidate" at the end. A solution that trusts the candidate without counting prints `4`.

**Example 4:** `1 2 3 2 2` → `2`.

**Why this example?** 2 has 3 of 5 slips. It is a small input that exposes a mistake in the order of the checks inside the voting pass, as we will see.

Let's answer Example 1 by hand, starting from the first slip, and simply count:

- slip 1 is 4: count(4) = 1.
- slip 2 is 7: count(7) = 1.
- slip 3 is 4: count(4) = 2.
- slip 4 is 2: count(2) = 1.
- slip 5 is 7: count(7) = 2.
- slip 6 is 4: count(4) = 3.
- slip 7 is 7: count(7) = 3.
- slip 8 is 9: count(9) = 1.

Then compare each count with `n = 8`: 4 and 7 have `3 × 3 = 9 > 8`. The answer is `4 7`.

Observations:

- **At most 2 ids can win.** Any solution only has to find 2 names, not a whole table.
- **Counting is easy if we can remember every id.** The hard part is memory, not time.
- **Slips of 3 different ids "cancel" fairly.** If we throw away 3 slips with 3 different ids, every id loses at most 1 slip, while `n` drops by 3. A winner loses at most 1 out of more than a third, so it stays a winner of the smaller pile. This is the idea behind the fast method.
- **The answer must be checked against real counts.** Any shortcut that guesses candidates needs a second look.

### Brute force

For each slip, count how many slips carry the same id by scanning the whole list again. If `3 × count > n`, remember the id (once). Sort and print.

```
winners = empty
for i = 0 .. n-1:
    count = number of j with v[j] == v[i]
    if 3 * count > n and v[i] not in winners: add v[i]
sort winners, print them or -1
```

It is clearly correct: it computes the true count of every id that appears. It uses O(1) extra space (the list of winners has at most 2 ids).

How slow is it? `n` slips, and each one scans `n` slips: `n^2 = 10^10` comparisons for `n = 10^5`. The C++ version runs for about 5 seconds against a 1 second limit, so it gets Time Limit Exceeded on the large tests. It is a good checker for small inputs.

Where is the waste? The count of id 4 is computed 3 times, once for each of its slips, and every count walks all `n` slips.

### Better

Count every id once. Walk the slips with a hash map `count[id]++` (C++ `unordered_map`, Java `HashMap`), then go over the map and keep the ids with `3 × count > n`. Or sort a copy of the slips and count runs of equal ids, which is O(n log n). For Sample 1 the map ends as `{4: 3, 7: 3, 2: 1, 9: 1}`, and 4 and 7 pass.

This is O(n) time (O(n log n) with sorting) and O(n) extra space, and **it passes every test here.** Tests cannot measure extra memory, so if you only need an accepted answer, this is enough.

But the interview question that follows is always: "Can you do it in **O(1) extra space**, with 1 or 2 passes over the votes?" That is the majority vote idea from the lesson, and this problem is its `n / 3` form.

### Optimal

Recall the `n / 2` majority vote from the lesson. Keep 1 candidate and 1 counter. A slip for the candidate adds 1; a slip for anyone else removes 1; when the counter is 0, the next slip becomes the new candidate. It works because pairs of different slips cancel, and an id with more than half the slips cannot be cancelled away completely.

**For `n / 3`, cancel in groups of 3.** Since at most 2 ids can win, keep **2 candidates**, `c1` and `c2`, with counters `k1` and `k2`. Think of the 2 counters as 2 piles of slips waiting on a table. For each new slip `x`:

1. If `x == c1`, put it on pile 1: `k1++`.
2. Else if `x == c2`, put it on pile 2: `k2++`.
3. Else if pile 1 is empty (`k1 == 0`), `x` takes slot 1: `c1 = x`, `k1 = 1`.
4. Else if pile 2 is empty (`k2 == 0`), `x` takes slot 2: `c2 = x`, `k2 = 1`.
5. Else `x` is a third, different id: throw away `x` and 1 slip from each pile, `k1--`, `k2--`.

Step 5 throws away 3 slips with 3 different ids. That is the fair cancel from the observations. At the end, `c1` and `c2` are the only ids that **can** be winners. They are not always winners, so we **verify**: walk the slips again, count the real slips of `c1` and of `c2`, and keep each one with `3 × count > n`.

```
c1 = 0, k1 = 0, c2 = 0, k2 = 0
for x in votes:
    if x == c1:      k1 += 1
    elif x == c2:    k2 += 1
    elif k1 == 0:    c1 = x; k1 = 1
    elif k2 == 0:    c2 = x; k2 = 1
    else:            k1 -= 1; k2 -= 1
winners = [c for c in (c1, c2) if c != 0 and 3 * count(c) > n]
print sorted winners, or -1
```

Let's walk Sample 1, `4 7 4 2 7 4 7 9`:

| slip | rule | c1, k1 | c2, k2 |
|---|---|---|---|
| 4 | slot 1 empty, take it | 4, 1 | -, 0 |
| 7 | slot 2 empty, take it | 4, 1 | 7, 1 |
| 4 | matches c1 | 4, 2 | 7, 1 |
| 2 | third id: cancel | 4, 1 | 7, 0 |
| 7 | matches c2 | 4, 1 | 7, 1 |
| 4 | matches c1 | 4, 2 | 7, 1 |
| 7 | matches c2 | 4, 2 | 7, 2 |
| 9 | third id: cancel | 4, 1 | 7, 1 |

The candidates are 4 and 7. The verify pass counts 3 real slips for each, and `3 × 3 = 9 > 8`, so both join. Look at the fifth row: `k2` was 0, but `c2` was still 7, and the slip 7 matched it. A counter of 0 does not erase the name; it only means the slot may be taken by the next new id.

**A wrong turn: keep only 1 candidate.** The `n / 2` code is in our hands from the lesson, so it is tempting to run it as is and then check the single candidate against `n / 3`. On Sample 1 that pass goes: 4 (k=1), 7 (k=0), 4 (k=1), 2 (k=0), 7 (k=1), 4 (k=0), 7 (k=1), 9 (k=0), and the candidate is 7. It has 3 slips, so the program prints `7`. **But this gives the wrong answer!** The answer is `4 7`. One slot can carry at most one name, and there can be 2 winners. **Lesson: the number of candidates must match the number of possible winners: 1 for `n / 2`, 2 for `n / 3`, and in general `k - 1` for `n / k`.**

**A second wrong turn: the order of the checks.** The 5 rules above look like they could go in any order. Suppose we check "is slot 1 empty?" before "does `x` match `c2`?":

```
if x == c1:      k1 += 1
elif k1 == 0:    c1 = x; k1 = 1     # checked too early
elif x == c2:    k2 += 1
...
```

Run Example 4, `1 2 3 2 2`. Slip 1 takes slot 1. Slip 2 takes slot 2. Slip 3 cancels: `k1 = 0`, `k2 = 0`. Slip 2 again: it does not match `c1 = 1`, and slot 1 is empty, so it **takes slot 1**, even though it is already `c2`. Now both slots hold 2. The last slip 2 adds to slot 1. The verify pass finds 3 real slips for `c1 = 2` and 3 for `c2 = 2`, and the program prints `2 2`. **But this gives the wrong answer!** The answer is `2`. Worse, in other inputs the copy blocks a slot, and a real second winner never gets a place. **Lesson: always check both "matches" before both "empty slot" rules. An id that is already a candidate must go to its own pile, never into the other slot.**

Example 2, `10 20 30 10 20 30`, shows the other side of the verify pass. 10 takes slot 1, 20 takes slot 2, and 30 cancels both piles to 0. The next 10 still matches `c1 = 10`, because a counter of 0 keeps the name, and the next 20 matches `c2 = 20`. The last 30 cancels both piles to 0 again. The pass ends with candidates 10 and 20, both with counter 0. The verify pass counts 2 real slips for each, and `3 × 2 = 6` is not more than 6, so neither joins and the answer is `-1`. The candidates were only suspects, and here both were innocent. Notice also that 30 has exactly as many slips as 10 and 20 but is not even a candidate: the pass never promises to name every id with a third, only every id with **more** than a third.

**A third wrong turn: skip the verify pass.** After the voting pass the 2 survivors look like winners, so why count again? Run Example 3, `1 2 3 4`. Slip 1 takes slot 1, slip 2 takes slot 2, slip 3 cancels both to 0, slip 4 takes slot 1 with `k1 = 1`. Printing every candidate with a counter above 0 gives `4`. **But this gives the wrong answer!** Nobody has more than 1 slip, so the answer is `-1`. The voting pass promises only one thing: **if** a winner exists, it is among `c1` and `c2`. It says nothing when no winner exists, and nothing about which of the 2 is real. **Lesson: the voting pass finds suspects; the counting pass decides.**

**Why does a real winner always survive?** Let `W` be an id with more than `n / 3` slips. Every cancel (rule 5) throws away 3 slips with 3 different ids, so the number of cancels is at most `n / 3`, and each cancel removes at most 1 slip of `W`. Every slip of `W` that is not thrown away sits on the pile of a slot whose name is `W` (rules 1 to 4 only put a slip on a pile of its own id, and a slot only changes its name when its pile is empty). `W` has more than `n / 3` slips and loses at most `n / 3` of them, so at least 1 slip of `W` is still on a pile at the end, and that pile's slot is named `W`. So `W` is `c1` or `c2`.

**Why is the output correct?** By the argument above every winner is a candidate, and the verify pass keeps exactly the candidates whose real count passes `3 × count > n`. So the kept ids are exactly the winners. Sort them, at most 2, and print, or print `-1`.

**C++.**

```cpp
int c1 = 0, k1 = 0, c2 = 0, k2 = 0;
for (int x : votes) {
    if (x == c1) k1++;
    else if (x == c2) k2++;
    else if (k1 == 0) { c1 = x; k1 = 1; }
    else if (k2 == 0) { c2 = x; k2 = 1; }
    else { k1--; k2--; }
}
vector<int> winners;
for (int c : {c1, c2}) {
    if (c == 0) continue;
    long long real = 0;
    for (int x : votes) if (x == c) real++;
    if (3 * real > n) winners.push_back(c);
}
sort(winners.begin(), winners.end());
```

The ids are at least 1, so 0 is a safe "no candidate" value: no slip ever matches it, and `c != 0` skips an unused slot. `real` is a `long long` so that `3 * real` never overflows; with `n ≤ 10^5` an `int` would also be fine, but the habit protects you when `n` grows.

**Java.**

```java
int c1 = 0, k1 = 0, c2 = 0, k2 = 0;
for (int x : votes) {
    if (x == c1) k1++;
    else if (x == c2) k2++;
    else if (k1 == 0) { c1 = x; k1 = 1; }
    else if (k2 == 0) { c2 = x; k2 = 1; }
    else { k1--; k2--; }
}
List<Integer> winners = new ArrayList<>();
for (int c : new int[]{c1, c2}) {
    if (c == 0) continue;
    long real = 0;
    for (int x : votes) if (x == c) real++;
    if (3 * real > n) winners.add(c);
}
Collections.sort(winners);
```

Comparing `int` values with `==` is safe here because `votes` is an `int[]` and `c1`, `c2` are `int`. If you keep ids in a `List<Integer>`, compare with `.equals` or unbox first: `==` on two `Integer` objects compares references and fails for ids above 127.

**Complexity boxes.** Brute force: O(n^2) time, O(1) space. Better: O(n) time with a hash map (O(n log n) with sorting), O(n) space. Optimal: 2 passes, O(n) time, O(1) extra space. We cannot beat O(n) time: any slip we skip could be the one that pushes an id over a third.

## Writing The Solution

Sanity checks before you submit:

- Are the 2 "matches" checks before the 2 "empty slot" checks?
- Does a slot with counter 0 keep its name, so a later slip can still match it?
- Is there a verify pass that counts the real slips of both candidates?
- Is the comparison strict, `3 * count > n`?
- Is an unused slot (still 0) skipped in the verify pass?
- Are the winners printed in increasing order, and `-1` when there are none?

**Test it against the brute force.** A stress loop with `n` up to 10 and ids from a pool of only 3 or 4 values finds every mistake above within a few hundred tries: small pools make counts close to `n / 3`, which exposes `>=`, and they make cancels and empty slots happen often, which exposes the check order and the missing verify. Random big pools almost never do, because then nobody is a winner and most wrong programs print `-1` by luck. That is why the hidden tests include hand-made orders, such as a slip pattern that empties slot 1 right before a vote for the candidate in slot 2.

**About the output line.** Build the line once: either the winners joined by single spaces or `-1`. A trailing space is usually ignored by checkers, but a missing `-1` or a missing newline is not.

[[code-tabs]]

All 5 reference programs use the same 5 rules in the same order and the same verify pass. The C version sorts its at most 2 winners with 1 compare-and-swap. The JavaScript version keeps the ids as plain numbers, which hold every id up to 10^9 exactly, and sorts with `(a, b) => a - b`, because the default `sort` compares numbers as text and would put 1000000000 before 9.

## Testing / Reflection

Let's run the code on Sample 1 and watch the 2 slots: each slip either joins a pile, takes an empty slot, or cancels 1 slip from each pile. Then the verify pass counts the 2 survivors.

[[visual:third-votes-dry-run]]

4 and 7 take the 2 slots, the slips 2 and 9 each cancel 1 slip from both piles, and the pass ends with candidates 4 and 7. Both have 3 real slips, and `3 × 3 = 9 > 8`, so `4 7` is printed.

**Time complexity:** O(n). The voting pass looks at each slip once, and the verify pass walks the slips at most 2 more times (once per candidate). For `n = 10^5` that is a few hundred thousand simple steps, against 10^10 for the brute force.

**Space complexity:** O(1) extra: 4 integers in the voting pass and at most 2 winners. The slips themselves are kept for the verify pass. If the votes come as a stream that can be read 2 times (a file, say), even the list is not needed.

Interesting observations:

- **The number of winners bounds the memory.** More than `n / k` allows at most `k - 1` winners, so `k - 1` slots are enough. For `n / 2` that is 1 slot, for `n / 3` it is 2.
- **Cancelling 3 different slips is fair to everyone.** Each id loses at most 1 slip, while the pile shrinks by 3. Winners stay winners of the smaller pile.
- **The voting pass is a filter, not a judge.** It guarantees that winners are among the candidates. It cannot guarantee the opposite, which is why the verify pass exists.
- **A zero counter is not an empty name.** `c2` can be 7 with `k2 = 0`, and a slip 7 still matches it. Keeping the matches first is what makes that work.
- **The O(1) space is the interview point.** A hash map is simpler and passes here; the voting method is what you show when asked for constant extra space.

How we tested it:

- The brute force (a plain count of every id) checked every small test.
- 2 winners at the largest `n`, in random order, in blocks, and placed after all the other slips at the end.
- 3 ids with exactly a third each (`n` divisible by 3) catch `>=`.
- 1 id with exactly `n / 3 + 1` next to 1 id with exactly `n / 3` checks the edge of the rule from both sides.
- All-distinct slips and random slips from a large pool leave candidates that are not winners, which catches a missing verify pass.
- A pattern that empties slot 1 just before a slip for the candidate in slot 2 catches the wrong check order.
- Ids near 10^9 and the smallest and largest ids together check the reading and the increasing order.
- 10^5 slips catch the O(n^2) count-every-slip method.

Common mistakes:

- Printing the candidates without the verify pass.
- Using `>=` (or `count >= n / 3`) instead of strictly more than a third.
- Keeping 1 candidate, as in the `n / 2` problem.
- Checking an empty slot before checking whether the slip matches the other candidate, so both slots hold the same id.
- Clearing the candidate's name when its counter reaches 0.
- Forgetting to sort the 2 winners, or printing an empty line instead of `-1`.

Related problems in this chapter: `majority-vote-candidate` (the `n / 2` form with 1 candidate), `three-colour-flags` (another one-pass, constant-space method that sorts 3 kinds of values) and `first-missing-positive-shelf` (another problem where the O(1) extra space version is the interview point and an extra array also passes).

Interview follow-ups:

- **What about more than `n / 4`, or `n / k` in general?** Keep `k - 1` candidates and counters. A slip that matches none and finds no empty slot decreases all `k - 1` counters. Verify each candidate. Time O(n · k), space O(k).
- **What if the votes arrive as a stream you can read only once?** Then you cannot verify exactly in O(1) space. The voting pass still gives the only possible winners; to confirm them you need a second pass or extra memory, and you should say so.
- **What if a winner is guaranteed to exist?** For `n / 2` the verify pass can then be skipped. For `n / 3` "at least 1 winner exists" is not enough: you still do not know which of the 2 candidates is real, so you still count.
- **What if you also need each winner's number of votes?** The verify pass already counts them; print them next to the ids.
- **Can the voting pass be done in parallel?** Yes: split the slips, run the pass on each part, then merge the candidate lists by running the same rules with weights (a candidate with counter `k` acts like `k` slips). The verify pass is a plain parallel count.

**Revision card:** at most 2 winners for `n / 3`; keep `(c1, k1)`, `(c2, k2)`; matches first, then empty slots, else cancel both; then count `c1` and `c2` again and keep `3 × count > n`; print sorted or `-1`; O(n) time, O(1) extra space.

**A majority vote never proves who won: it only tells you who could have won, and a second honest count decides.**
