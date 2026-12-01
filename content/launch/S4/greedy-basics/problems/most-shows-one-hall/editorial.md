## Problem

**Given `n` shows, each with a start time `s[i]` and an end time `e[i]`, choose the largest number of shows that 1 hall can run without 2 of them overlapping. A show may start exactly when another ends. Print the count and the chosen ids in time order; among several best plans, print the one whose shows end earliest, show by show (smaller id on equal ends).**

```
Input:
7
9 12
2 5
1 3
5 8
3 7
7 10
3 11

Output:
3
3 5 6
```

Show 3 runs from 1 to 3, show 5 from 3 to 7 and show 6 from 7 to 10. They touch but never overlap, so the hall can run all 3. No plan has 4 shows. Other plans of 3 exist, for example `2 4 6`, but `3 5 6` is the one whose shows end earliest, so that is what we print.

## Understand The Problem

Let's not jump to code. Greedy problems punish people who jump, because the first idea that comes to mind is often wrong. Let's first be exact about what we must find.

We have **a set of time slots on 1 line**. We must pick as many as possible so that **no 2 picked slots overlap**. Two slots overlap when one starts before the other ends. The statement adds one detail that changes the code: **touching is allowed**. If show A ends at 7 and show B starts at 7, both can run. So the test for "B can follow A" is `s[B] >= e[A]`, with `>=`, not `>`.

The output has 2 parts:

- **The count `k`.** This is the real question: how many shows at most.
- **The ids, in the order the shows happen.** Not sorted by id, not in input order: in time order.

And because many plans can have `k` shows, the statement fixes **which plan** we print. We compare plans show by show in time order, and the plan whose show ends earlier wins at the first difference; on equal ends, the smaller id wins. This looks like a strange rule at first. We will see that it is exactly the plan that the natural greedy builds, and that is why it was chosen: the checker compares outputs exactly, so the output must be unique.

The shape of the solution, before we know it:

```
read the shows -> decide an order -> walk the shows, take the ones that fit -> print k and the taken ids
```

Right now we do not know the order. Finding it, and proving it right, is the whole problem.

> **Note:** In an interview, ask about touching intervals before you write a single line. "Does a show ending at 7 clash with one starting at 7?" The answer decides `>=` or `>`, and a wrong guess fails silently on many tests.

### Questions about the input

- How many shows? **From 1 to 5 · 10^4.** There is always at least 1 show.
- How big are the times? **From 0 to 10^9.** They fit in a 32-bit `int`, and we only compare them, never add them.
- Can a show have zero length? **No.** `s[i] < e[i]`, so every show takes at least 1 minute.
- Can 2 shows be identical? **Yes.** Then at most 1 of them can run, and the tie rule picks the smaller id.
- Can many shows end at the same time? **Yes.** That is where the id rule matters.
- Is the input sorted? **No.** Shows come in any order.

### Questions about the output

- Is `k` at least 1? **Yes.** Any single show is a valid plan.
- Can several outputs be right? **No.** The tie rule fixes 1 plan.
- In what order are the ids printed? **In time order,** which for a valid plan is the same as the order of end times.

Short questions, but each one shows up in the code: the `>=`, the tie on ids, the order of printing.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** the sample above, 7 shows → `3`, ids `3 5 6`.

**Why this example?** It has touching shows (3 then 5, 5 then 6), a long show (7, from 3 to 11) that overlaps almost everything, and several different plans of 3 shows. It is small enough to draw on paper, and big enough that a wrong rule shows itself.

**Example 2:** shows `1 6`, `5 8`, `7 12` → `2`, ids `1 3`.

**Why this example?** Show 2 is the shortest, only 3 minutes, but it overlaps both other shows. It is built to break the rule "shortest first".

**Example 3:** shows `0 20`, `2 4`, `4 6`, `2 4` → `2`, ids `2 3`.

**Why this example?** Show 1 starts first but lasts 20 minutes. It is built to break the rule "earliest start first". It also has 2 identical shows, 2 and 4, so it tests the id tie rule.

Let's start from index 0 with the plainest idea. **Every subset of shows is a possible plan.** For each subset, sort it by time and check that each show starts at or after the previous one ends. Keep the largest valid subsets, and among them pick the one the tie rule prefers. That is surely correct. On Example 2 there are `2^3 = 8` subsets: `{1, 3}` is valid with 2 shows, `{1, 2}` is not (2 starts at 5, before 1 ends at 6), `{2, 3}` is not (3 starts at 7, before 2 ends at 8), and all 3 together is not. So `k = 2` with ids `1 3`.

Observations:

- **The answer is a set, but the check is in time order.** Once a plan is sorted by time, "no overlap" means each show starts at or after the previous one ends. Only neighbours need checking.
- **A greedy would pick 1 show, throw away everything that clashes with it, and repeat.** The question is which show to pick first.
- **There are several natural rules:** the shortest show, the show that starts first, the show with the fewest clashes, the show that ends first. They cannot all be right.
- **The sorting step would cost O(n log n),** and the walk O(n). If a greedy works, that is the whole cost.

### Brute force

The subset idea in pseudocode:

```
best = none
for every subset S of the shows:
    sort S by (end, id)
    if some show in S starts before the previous one ends: skip S
    compare (size of S, its list of (end, id)) with best; keep the better one
print best
```

It is correct by definition: it looks at every plan. But there are `2^n` subsets. For `n = 50` that is already about 10^15, and our `n` goes up to 5 · 10^4. The brute force is only good for checking the real solution on tiny tests, which is exactly what our `brute.py` does, with `n` up to 14.

So we need a rule that builds 1 plan directly. Let's try the tempting ones, and for each, look for a small case that breaks it. **This is the most important habit of this chapter: before trusting a greedy, try to break it.**

**Tempting rule 1: shortest show first.** A short show uses the least time, so it should leave the most room for others. Sort by length, take each show that does not clash with the ones already taken. On Example 2: show 2 (length 3) comes first and is taken. Show 1 (length 5) clashes with it. Show 3 (length 5) clashes with it. Total: 1 show. **But this gives the wrong answer!** Shows 1 and 3 fit together, so the answer is 2. A short show that sits across the joint of 2 longer shows blocks both of them. The lesson: **short is not the same as harmless**; what matters is where a show sits, not how long it is.

**Tempting rule 2: earliest start first.** The hall should not stand empty, so start the first show as early as possible. On Example 3: show 1 starts at 0 and is taken. It runs until 20, so shows 2, 3 and 4 all clash with it. Total: 1 show. But shows 2 and 3 fit one after the other, so the answer is 2. The lesson: **starting early means nothing if you finish late.** A long show that starts first can eat the whole day.

**Tempting rule 3: fewest clashes first.** Pick the show that overlaps the fewest others. This one survives our 3 examples, and it survives many random tests too, which makes it dangerous. But it is wrong as well: there are known patterns of about a dozen shows where the show with the fewest clashes is not in any best plan. It is also slower and harder to code. We will not spend more time on it; the point is that "it works on my examples" is not a proof.

> **Note:** A counter-example is worth more than a hundred passing tests. When a greedy idea comes to you, spend 2 minutes trying to break it with 3 or 4 items. If you cannot, then look for a proof. If you skip both steps, you are guessing.

**Rule 4: earliest end first.** Pick the show that ends first, take it, throw away every show that starts before it ends, and repeat. Why would this be good? Because the show that ends first **frees the hall as early as possible**. Whatever we do after it, we have the most time left. Let's test it on the 3 examples.

Example 2: the ends are 6, 8 and 12. Take show 1 (ends at 6). Show 2 starts at 5, before 6: skip. Show 3 starts at 7, after 6: take. Total 2, ids `1 3`. Correct.

Example 3: sorted by (end, id) the shows are 2 (ends at 4), 4 (ends at 4), 3 (ends at 6), 1 (ends at 20). Take show 2. Show 4 starts at 2, before 4: skip. Show 3 starts at 4, exactly when show 2 ends: take. Show 1 starts at 0: skip. Total 2, ids `2 3`. Correct, and the id rule came for free from the sort order.

Example 1, from index 0 of the sorted list. Sorted by end: show 3 (1 to 3), show 2 (2 to 5), show 5 (3 to 7), show 4 (5 to 8), show 6 (7 to 10), show 7 (3 to 11), show 1 (9 to 12). Start with `lastEnd = -1`, meaning the hall is free.

- Show 3: starts at 1, `1 >= -1`. Take it. `lastEnd = 3`.
- Show 2: starts at 2, `2 < 3`. Skip.
- Show 5: starts at 3, `3 >= 3`. Take it (it touches show 3). `lastEnd = 7`.
- Show 4: starts at 5, `5 < 7`. Skip.
- Show 6: starts at 7, `7 >= 7`. Take it. `lastEnd = 10`.
- Show 7: starts at 3, `3 < 10`. Skip.
- Show 1: starts at 9, `9 < 10`. Skip.

We took 3 shows: `3 5 6`. Correct. Rule 4 passes every example, including the 2 built to break rules 1 and 2. Now we need to know that it never fails.

### Optimal

**The algorithm:** sort the shows by end time, and on equal ends by smaller id. Walk the sorted list once with `lastEnd`, the end of the last chosen show (start at -1). For each show, if `s >= lastEnd`, take it and set `lastEnd = e`; otherwise skip it. Print how many were taken and their ids in the order taken.

Note that walking the sorted list does the same as "take the earliest-ending show, remove every show that clashes, repeat". A skipped show starts before `lastEnd`, so it clashes with a chosen show; it would have been removed anyway. And the first show we reach that starts at or after `lastEnd` is exactly the earliest-ending show still left.

**Why is it correct? The exchange argument.** Take any best plan `O`, with its shows in time order: `o1, o2, ..., ok`. Let `g1` be the first show our greedy takes, the show with the smallest end time overall. Then `e[g1] <= e[o1]`, because no show ends earlier than `g1`. Now **swap `o1` for `g1`** in the plan `O`. Does anything clash? `o2` starts at or after `e[o1]`, and `e[g1] <= e[o1]`, so `o2` also starts at or after `e[g1]`. Nothing else changed. So the new plan is still valid, and it has the same `k` shows. **We have a best plan that starts with the greedy choice.**

Now repeat the same thought on what is left. After taking `g1`, the remaining problem is "the most shows among those that start at or after `e[g1]`". The rest of the best plan, `o2, ..., ok`, is a valid plan for that smaller problem, and the greedy's next pick is again the earliest-ending show in it. The same swap works again. Step by step, we turn the best plan into the greedy plan without ever making it smaller. So the greedy plan has `k` shows too: **it is a best plan.**

There is a second way to say the same thing, called **"greedy stays ahead"**. Let the greedy's shows be `g1, g2, ...` and any valid plan's shows be `o1, o2, ...`, both in time order. Claim: for every `j`, `e[gj] <= e[oj]`, the greedy's `j`-th show ends no later than the other plan's `j`-th show. For `j = 1` it is true, since `g1` ends first of all. If it is true for `j`, then `o(j+1)` starts at or after `e[oj] >= e[gj]`, so `o(j+1)` was still available when the greedy picked its `(j+1)`-th show, and the greedy picks the earliest end among the available ones, so `e[g(j+1)] <= e[o(j+1)]`. The greedy is never behind. If the other plan had more shows than the greedy, its extra show would start after the other plan's last show ends, hence after the greedy's last show ends, and the greedy would have taken it. So the other plan cannot be longer.

The "stays ahead" claim also explains the tie rule. The greedy's `j`-th end is the smallest possible `j`-th end over all valid plans. So among all best plans, the greedy plan is the one whose shows end earliest, show by show, exactly as the statement asks. And when 2 available shows end at the same time, our sort puts the smaller id first, so the greedy takes the smaller id. **The rule in the statement describes the greedy's own output.**

> **Note:** The exchange argument has 3 steps you can reuse in every greedy problem: (1) take any best solution, (2) find the first place where it differs from the greedy, (3) swap in the greedy's choice and show the solution is still valid and not worse. If step 3 fails, you have probably found your counter-example.

Let's come back to the touching detail, because it is a classic bug. If we write `s > lastEnd`, then in Example 1 show 5 (starts at 3) is skipped after show 3 (ends at 3). The walk then takes show 4 and show 1, and prints `3 4 1`: still 3 shows here, but not the plan the statement asks for. On the 2 shows `0 5` and `5 10` it is worse: it takes only 1 show instead of 2. The statement says touching shows do not clash, so the test is `s >= lastEnd`.

And one more trap at the end: printing. The chosen ids come out in time order, because we take them along the sorted list. If you sort them by id "to make the output neat", the order is wrong. In Example 1 the time order `3 5 6` happens to be sorted, but in a case like shows `10 12`, `0 2`, `5 7` the answer is `2 3 1`, not `1 2 3`.

**C++: sort with a lambda, then 1 walk.**

```cpp
vector<array<int, 3>> shows(n);  // {start, end, id}
for (int i = 0; i < n; i++) {
    cin >> shows[i][0] >> shows[i][1];
    shows[i][2] = i + 1;
}
sort(shows.begin(), shows.end(), [](const array<int, 3>& a, const array<int, 3>& b) {
    if (a[1] != b[1]) return a[1] < b[1];  // earlier end first
    return a[2] < b[2];                    // same end: smaller id first
});
int lastEnd = -1;
vector<int> chosen;
for (const auto& sh : shows) {
    if (sh[0] < lastEnd) continue;  // starts before the hall is free
    chosen.push_back(sh[2]);
    lastEnd = sh[1];
}
```

`vector<array<int, 3>>` keeps the 3 numbers of a show together in 1 block of memory, which is fast to sort. The lambda says exactly what the statement says: end first, then id.

**Java: the same with `int[][]` and a comparator.**

```java
int[][] shows = new int[n][];
for (int i = 0; i < n; i++) {
    int s = in.nextInt(), e = in.nextInt();
    shows[i] = new int[] {s, e, i + 1};  // {start, end, id}
}
Arrays.sort(shows, (x, y) -> x[1] != y[1] ? Integer.compare(x[1], y[1]) : Integer.compare(x[2], y[2]));
int lastEnd = -1, k = 0;
int[] chosen = new int[n];
for (int[] sh : shows) {
    if (sh[0] < lastEnd) continue;  // starts before the hall is free
    chosen[k++] = sh[2];
    lastEnd = sh[1];
}
```

`Arrays.sort` on an `int[][]` is an object sort, a stable merge sort. It is a bit slower than sorting an `int[]`, but for 5 · 10^4 shows it is far inside the limit. `Integer.compare` avoids the old trick `x[1] - y[1]`, which can overflow for large values.

## Writing The Solution

If the examples and the proof are clear, this part is short. Sanity checks first:

- Does the sort compare the end first and the id second?
- Does `lastEnd` start below every possible start time (here -1, since times are at least 0)?
- Is the test `s >= lastEnd`, so touching shows both run?
- Is `lastEnd` updated to the end of the show just taken, not to its start?
- Are the ids printed in the order they were taken, and 1-based?
- Is the count printed on its own line before the ids?

[[code-tabs]]

This is the blank-file problem of the chapter, so you wrote the reading and printing yourself. All 5 programs read `n` and the pairs, sort by (end, id), walk once and print. The C++ and Java versions build the whole output in a string first and print it once, because the second line can hold 5 · 10^4 ids.

## Testing / Reflection

Let's run the code on Example 1 and watch each show be taken or skipped.

[[visual:hall-dry-run]]

The sorted order is 3, 2, 5, 4, 6, 7, 1. Shows 3, 5 and 6 are taken; each of the others starts before the hall is free. The touches at 3 and at 7 are both allowed.

**Time complexity:** O(n log n) for the sort, plus O(n) for the walk. For `n = 5 · 10^4` that is under 10^6 basic steps, against `2^n` subsets for the brute force.

**Space complexity:** O(n) for the shows and the chosen ids.

Interesting observations:

- **Greedy means: take the best-looking choice now and never undo it.** Here the best-looking choice is the show that frees the hall first.
- **Most natural greedy rules are wrong.** Shortest first and earliest start first both fail on 3 or 4 shows. Always try to break a rule before you trust it.
- **The exchange argument is the proof tool.** Swap the first show of a best plan for the greedy's choice; nothing breaks, so the greedy choice is safe.
- **"Stays ahead" gives the tie rule for free.** The greedy's `j`-th show ends no later than any other plan's `j`-th show, so its plan is the earliest-ending one.
- **The sort carries the tie rule.** Sorting by (end, id) is all it takes to make the output unique.

How we tested it:

- The brute force, trying every subset, checked every small test (up to 14 shows).
- Tests with short shows across the joints of longer ones break "shortest first".
- Tests with a long show that starts first break "earliest start first".
- Chains of shows that touch exactly break `s > lastEnd`.
- Many shows with the same end time, and identical shows, check the id rule.
- Tests where the time order differs from the id order catch printing sorted ids.
- Large tests with 5 · 10^4 shows, some with times up to 10^9, check speed and a long output line.

Common mistakes:

- Sorting by length or by start time instead of by end time.
- Using `>` where touching is allowed.
- Updating `lastEnd` with the start of the chosen show.
- Forgetting the id on equal ends, so the output depends on the sort's mood.
- Printing the ids sorted by id, or 0-based.
- Comparing with `x[1] - y[1]` in Java, which can overflow.

Related problems in this chapter: `tempo-load-most-units` (another "sort, then take greedily" problem, with a simpler proof), `cheapest-pairing-of-rates` (an exchange argument on pairs instead of intervals), and `chai-stall-change` (a greedy that must choose which notes to give back).

Interview follow-ups:

- **What if we only need the count?** The same walk; just count instead of storing ids.
- **What if there are 2 halls?** The simple greedy no longer works as is. You need to keep track of when each hall is free and give each show to the right one; that comes with heaps in a later stage.
- **What if each show has a value, and we want the largest total value instead of the most shows?** Then greedy fails (a single very valuable long show can beat many short ones), and the tool is dynamic programming, in stage S7.
- **What if we must cancel the fewest shows instead?** That is the same problem seen from the other side: the fewest cancels is `n - k`.
- **What if touching shows did clash?** Change `>=` to `>`. Everything else, including the proof, stays the same.

**Revision card:** sort by (end, id); `lastEnd = -1`; take a show when `s >= lastEnd`, then `lastEnd = e`; print the count and the ids in the order taken; proof: swap the first show of a best plan for the earliest-ending show; O(n log n).

**A greedy is only as good as its proof: break the tempting rules with tiny counter-examples, then let an exchange argument show that the earliest-ending show is always a safe first choice.**
