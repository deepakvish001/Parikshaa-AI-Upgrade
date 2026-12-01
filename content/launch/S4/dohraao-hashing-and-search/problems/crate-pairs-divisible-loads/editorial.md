## Problem

**Given `n` crate loads and a block size `k`, put crates on pallets of exactly 2, each crate at most once, so that every pallet's total load is a multiple of `k`. Print the largest number of pallets.**

```
Input:
7 4
13 7 8 5 20 6 10

Output:
3
```

The remainders of the loads by 4 are `1 3 0 1 0 2 2`. The crates 8 and 20 (`8 + 20 = 28 = 7 · 4`) make a pallet, 6 and 10 (`16`) make a pallet, and 13 and 7 (`20`) make a pallet. The crate 5 is left: its only possible partner, 7, is already used. 3 pallets.

## Understand The Problem

This is a timed checkpoint problem: the statement tells a story about crates and a crane, and you must find the tool yourself. First let's pin down the rules.

- A pallet holds **exactly 2 crates**. Never 1, never 3.
- A pallet is accepted when the **sum** of its 2 loads is a multiple of `k`, that is, the sum divided by `k` leaves remainder 0.
- Each crate goes on **at most 1** pallet. Some crates may stay behind.
- We want the **largest number of pallets**, not the number of pairs that would work. These are very different: in Sample 1 the crate 7 fits with both 13 and 5, so 2 different pairs "work", but 7 can only go on 1 pallet.

Here is Sample 1 with remainders:

| crate | 13 | 7 | 8 | 5 | 20 | 6 | 10 |
|---|---|---|---|---|---|---|---|
| load % 4 | 1 | 3 | 0 | 1 | 0 | 2 | 2 |

**Why remainders?** The sum `a + b` is a multiple of `k` exactly when `(a % k + b % k)` is 0 or `k`. Adding a multiple of `k` to a load never changes whether it fits: 13 behaves exactly like 1, and 20 exactly like 0. So for this problem a crate is just its remainder.

> **Note:** "Count the pairs whose sum is divisible by `k`" and "make as many pallets as possible" are 2 different questions. The first counts every working pair; the second must not reuse a crate. Read which one is asked before you reach for a formula from an earlier problem.

The shape of the solution, before we know it:

```
read n, k and the loads -> group the crates by remainder -> pair the groups up -> print 1 number
```

### Questions about the input

- How many crates? **From 1 to `2 · 10^5`.**
- How big is `k`? **From 1 to `10^9`.** So an array indexed by remainder, of size `k`, may not fit in memory.
- How big is a load? **From 1 to `10^9`.** The sum of 2 loads can reach `2 · 10^9`, just below the largest `int`, `2,147,483,647`. It still fits, with little room to spare. We will not need sums at all.
- Can `k = 1`? **Yes.** Then every sum is a multiple of 1, and the answer is `n / 2` rounded down.
- Can loads repeat? **Yes.** Equal loads are different crates.

### Questions about the output

- What is printed? **1 integer, the largest number of pallets.**
- Can it be 0? **Yes,** for example with 1 crate, or when no 2 remainders fit.
- How large? **At most `n / 2 = 10^5`.** That fits in an `int`, but we keep it in a 64-bit variable anyway; it costs nothing.

## Coming Up With The Solution

The chapter is a review of hashing, sorting, binary search and greedy, and the statement does not say which one. Let's read the clues.

- **"a multiple of `k`"** → only remainders by `k` matter. "Divisible by `k`" in a statement almost always means: replace every number by its remainder.
- **"total of its 2 crates"** → a pair condition on remainders: `r` and `(k - r) % k` fit together. That is the **complement** idea: for a remainder `r`, its partner remainder is fixed.
- **"`k` up to `10^9`"** with only `2 · 10^5` crates → at most `2 · 10^5` different remainders, so we count them in a **hash map**, not in an array of size `k`.
- **"the largest number of pallets"**, **"each crate at most once"** → a maximum matching, which sounds hard. But we will see that the remainder groups split the problem into tiny independent pieces, and each piece has an obvious best answer.

Let's work some examples by hand first.

**Example 1:** Sample 1, `k = 4`, loads `13 7 8 5 20 6 10` → `3`.

**Why this example?** It has all 3 kinds of groups: remainder 0 (pairs inside itself), remainder 2 = `k / 2` (also pairs inside itself), and the pair of groups 1 and 3, where group 1 has 2 crates and group 3 only 1. One crate must stay behind.

**Example 2:** Sample 2, `k = 5`, loads `5 10 15 3 2 7` → `2`.

**Why this example?** `k` is odd, so there is no `k / 2` group. Group 0 has 3 crates, an odd number: only 1 pallet, not 3 / 2 rounded up, and not 3.

**Example 3:** Sample 3, `k = 10`, loads `4 6 6 4 5 5 5` → `3`.

**Why this example?** Group 5 = `k / 2` has 3 crates. Its crates pair with each other, so it gives `3 / 2 = 1` pallet. A solution that treats it like 2 groups "5 and 5" would say `min(3, 3) = 3`.

**Example 4:** `k = 7`, loads `3 3 3 3` → `0`.

**Why this example?** Every crate has remainder 3, and 3 needs 4. The group is big, but it cannot pair inside itself, because `3 + 3 = 6` is not a multiple of 7. Only 0 and `k / 2` pair with themselves.

Let's solve Example 1 by hand, from the first crate, the way Suresh might at the shed.

- Crate 13 (remainder 1). Who fits? A partner needs remainder 3. The first such crate is 7. Pallet `{13, 7}`.
- Crate 8 (remainder 0). A partner needs remainder 0. The next such crate is 20. Pallet `{8, 20}`.
- Crate 5 (remainder 1). A partner needs remainder 3, and 7 is taken. No pallet.
- Crate 6 (remainder 2). A partner needs remainder 2. The next one is 10. Pallet `{6, 10}`.

3 pallets. Observations from the hand run:

- **A crate of remainder `r` fits exactly the crates of remainder `(k - r) % k`.** Nothing else. So the crates split into groups by remainder, and a group only ever deals with its 1 partner group.
- **The groups come in 3 kinds.** A group `r` with a different partner group `k - r` (here 1 and 3). The group 0, whose partner is itself. And, when `k` is even, the group `k / 2`, whose partner is also itself.
- **Inside a pair of groups, any crate fits any crate.** All crates of remainder 1 fit all crates of remainder 3. So the only limit is how many there are on each side: `min(cnt[1], cnt[3])`.
- **Inside a self group, any 2 crates fit.** So `c` crates give `c / 2` pallets, rounded down.

**Recap.** The question "the largest matching" looked hard, but the hand run shows the crates are not tangled at all: they fall into separate groups, and in each group the best is plain counting.

**Why is that the largest possible?** Look at any valid set of pallets. A pallet that uses a crate of group 1 must use a crate of group 3 as its other crate. So the pallets between groups 1 and 3 number at most `cnt[1]` and at most `cnt[3]`: at most `min(cnt[1], cnt[3])`. A pallet inside group 0 uses 2 crates of group 0, so there are at most `cnt[0] / 2` of them. These limits are about different crates, so they add up: no set of pallets beats

```
cnt[0] / 2  +  cnt[k / 2] / 2 (k even)  +  sum over r < k - r of min(cnt[r], cnt[k - r])
```

And we can reach every limit at the same time, because inside a group pair every crate fits every crate. So this sum is exactly the answer.

**A wrong turn first.** The partner of remainder `r` "is `k - r`", so the hand writes `s = k - r`. For `r = 1, 2, 3` with `k = 4` this gives 3, 2, 1, all correct. For `r = 0` it gives `s = 4`, and no crate has remainder 4, so the crates 8 and 20 never pair. On Example 1 that prints 2. **But this gives the wrong answer!** The answer is 3. A remainder is always below `k`, so the partner of 0 is 0. **Lesson: write the partner as `(k - r) % k`, and test a case with loads that are multiples of `k`.**

**A second wrong turn.** With the partner fixed, the loop becomes "for every remainder `r`, add `min(cnt[r], cnt[partner])`". On Example 1 that adds `min(2, 1) = 1` at `r = 1` and again `min(1, 2) = 1` at `r = 3`, and `min(2, 2) = 2` at `r = 2`. **But this gives the wrong answer!** The groups 1 and 3 are counted twice, once from each side, and group 2 is paired with "itself" as if it were 2 groups, giving 2 pallets from 2 crates. **Lesson: visit each pair of groups once (only `r < k - r`), and handle the self groups 0 and `k / 2` with `cnt / 2`.**

### Brute force

The plain way follows the hand run: go through the crates in order, and let each unpaired crate take the first later unpaired crate that fits.

```
used = all false
pallets = 0
for i = 1 .. n:
    if used[i]: continue
    for j = i + 1 .. n:
        if not used[j] and (w[i] + w[j]) % k == 0:
            used[i] = used[j] = true
            pallets += 1
            break
print pallets
```

Is a greedy like this really correct? Here it is, for the reason above: a crate only ever competes with crates of its own group for crates of the partner group, and every crate of a group fits every crate of the partner group. Taking "the first partner" never blocks a better choice, because all partners are equally good. The greedy stops only when one side of each group pair is used up, so it reaches `min(cnt[r], cnt[k - r])` and `cnt / 2`. (We also checked it against a full search over all matchings on thousands of tiny inputs.) In C++ and Java the sum `w[i] + w[j]` can reach `2 · 10^9`, which still fits in an `int`, but only just; the code keeps the loads in 64 bits anyway, a safe habit.

How slow is it? When a crate finds no partner, it scans every later crate. In the worst case no crate has a partner at all, for example every load leaves remainder 1 with `k = 1000`. Then crate `i` scans `n - i` crates, about `n^2 / 2 = 2 · 10^10` checks for `n = 2 · 10^5`. Our C++ version runs for more than 10 seconds on such tests against a 1 second limit. Even on plain random loads with `k = 1000` it takes over 3 seconds, because a crate usually has to scan hundreds of others before it meets its partner remainder.

**Watching the greedy on Example 3.** Loads `4 6 6 4 5 5 5`, `k = 10`. Crate 4 takes the first 6. The next unused crate is the second 6; it scans and takes the second 4. Crate 5 (the first) takes the second 5. The third 5 scans to the end and finds nothing. 3 pallets: `min(2, 2) = 2` from groups 4 and 6, and `3 / 2 = 1` from group 5, exactly the bound. The greedy did not need to be clever; it only needed every crate of a group to be as good as any other.

Where is the waste? Every scan asks the same question, "is there an unused crate of remainder `s`?", and answers it by looking at crates one by one. Counting the crates per remainder answers it at once.

### Optimal

**Step 1: count the remainders.** For every crate, `r = w % k`, and `cnt[r] += 1` in a hash map. (A sorted map works too; it costs `O(log n)` per step.)

**Step 2: pair the groups.** For every remainder `r` in the map, let `s = (k - r) % k`.

- If `r == s`, the group pairs with itself: add `cnt[r] / 2`. This happens for `r = 0`, and for `r = k / 2` when `k` is even.
- If `r < s`, the group pairs with the group `s`: add `min(cnt[r], cnt[s])`, where a missing `s` counts as 0.
- If `r > s`, skip it: this pair of groups was already counted at `s`.

Let's walk Example 1. The map is `{0: 2, 1: 2, 2: 2, 3: 1}`.

| r | s = (4 - r) % 4 | case | adds | pallets |
|---|---|---|---|---|
| 0 | 0 | self | 2 / 2 = 1 | 1 |
| 1 | 3 | r < s | min(2, 1) = 1 | 2 |
| 2 | 2 | self | 2 / 2 = 1 | 3 |
| 3 | 1 | r > s | skip | 3 |

3 pallets, as by hand.

Example 2, `k = 5`, map `{0: 3, 2: 2, 3: 1}`: `r = 0` adds `3 / 2 = 1`; `r = 2` has `s = 3`, adds `min(2, 1) = 1`; `r = 3` has `s = 2`, skipped. Total 2.

Example 3, `k = 10`, map `{4: 2, 5: 3, 6: 2}`: `r = 4` has `s = 6`, adds `min(2, 2) = 2`; `r = 5` has `s = 5`, adds `3 / 2 = 1`; `r = 6` is skipped. Total 3.

Example 4, `k = 7`, map `{3: 4}`: `r = 3` has `s = 4`, adds `min(4, 0) = 0`. Total 0.

**C++.**

```cpp
map<long long, long long> cnt;
for (long long x : w) cnt[x % k]++;
long long pairs = 0;
for (auto& [r, c] : cnt) {
    long long s = (k - r) % k;
    if (r == s) {
        pairs += c / 2;
    } else if (r < s) {
        auto it = cnt.find(s);
        long long other = (it == cnt.end()) ? 0 : it->second;
        pairs += min(c, other);
    }
}
```

`cnt.find(s)` is used instead of `cnt[s]`, because `cnt[s]` would insert a new key into the map while we loop over it. With a `std::map` that insert does not break the loop, but it is a bad habit: with an `unordered_map` an insert during the loop can rehash the table and break the loop.

**Java.**

```java
TreeMap<Long, Integer> cnt = new TreeMap<>();
for (long x : w) cnt.merge(x % k, 1, Integer::sum);
long pairs = 0;
for (Map.Entry<Long, Integer> e : cnt.entrySet()) {
    long r = e.getKey();
    int c = e.getValue();
    long s = (k - r) % k;
    if (r == s) {
        pairs += c / 2;
    } else if (r < s) {
        int other = cnt.getOrDefault(s, 0);
        pairs += Math.min(c, other);
    }
}
```

`getOrDefault` only reads, so the map does not change while we loop. A `HashMap` works the same way; the `TreeMap` only makes the dry run visit the remainders in order.

**Another way, with sorting instead of a map.** Sort the `n` remainders. Equal remainders now stand together in runs, so 1 pass gives each run's length `cnt[r]`. To find `cnt[s]` for the partner, binary search the sorted array twice with the closed template: the first index with value `≥ s`, and the first index with value `> s`. The difference is the count. Our C solution does exactly this, because C has no built-in hash map. It costs `O(n log n)`, still far inside the limit.

**Why not sort the loads and use 2 pointers?** Many pairing problems ("pair the lightest with the heaviest so that each pair stays under a limit") are solved by sorting and walking 2 pointers inward. That works when the condition is monotone: if the lightest crate cannot go with the heaviest, it cannot go with anyone. Divisibility is not monotone. With `k = 4` and sorted loads `1 2 3 6`, the pair `1 + 6 = 7` fails, but neither pointer has a reason to move: 1 fits 3 (`1 + 3 = 4`), and 6 fits 2 (`6 + 2 = 8`), both in the middle. The order of the loads says nothing about who fits whom. Only the remainders do. Sorting helps here only as a way to group equal remainders, as in the C solution.

**Complexity boxes.** The brute force is O(n^2). Counting is O(n) with a hash map, and pairing visits each remainder once. We must read all `n` loads, so we cannot beat O(n).

## Writing The Solution

The code is short once the 3 kinds of groups are clear. Sanity checks first:

- Is the partner `(k - r) % k`, so that 0 pairs with 0?
- Is each pair of groups counted once (`r < s`), not twice?
- Do the self groups (`r == s`) add `cnt / 2`, rounded down, not `cnt`?
- Is a missing partner group read as 0, without inserting into the map during the loop?
- Does `k = 1` work? Every remainder is 0, so the answer is `n / 2`.
- Does an odd `k` work? Then no `r` has `r == s` except 0.

**About the input size.** The largest tests have `2 · 10^5` loads, about 800 KB. C++ uses `ios::sync_with_stdio(false)` with `cin.tie(nullptr)`, and Java uses the small `In` class instead of `Scanner`. In Java a `HashMap<Long, Integer>` boxes every key; for `2 · 10^5` crates that is fine, and the limits were chosen with that in mind.

**About `%` and negative numbers.** All loads here are positive, so `w % k` is between 0 and `k - 1` in every language. If loads could be negative, C++ and Java would give a negative remainder (`-3 % 4 == -3`), and you would need `((w % k) + k) % k`. Python's `%` is already non-negative for positive `k`. It is worth remembering for the follow-ups.

**Test it against the brute force.** A small script that makes random loads with `n` up to 10 and `k` up to 8, runs both programs and stops at the first difference, finds the `k - r` bug (any 2 multiples of `k`), the `min(c, c)` bug (any even `k` with 2 crates of remainder `k / 2`) and the double count (almost any input) within a few tries. For the greedy itself, a full search over all matchings on inputs with up to 10 crates confirms that it is optimal.

[[code-tabs]]

The Python, C++, Java and JavaScript versions all do the same 2 passes: count the remainders, then visit the remainders and add the right amount for each kind of group. The C version sorts the remainders and binary searches the partner counts. In JavaScript every load and `k` is at most `10^9`, so plain numbers and `%` are exact.

## Testing / Reflection

Let's run the code on Sample 1. We watch the map fill with remainders, and then each kind of group add its pallets.

[[visual:crate-pairs-dry-run]]

The map ends as `0: 2, 1: 2, 2: 2, 3: 1`. Group 0 gives 1 pallet, groups 1 and 3 give `min(2, 1) = 1`, and group 2 gives 1. In all 3.

**Time complexity:** O(n) expected with a hash map (O(n log n) with a sorted map or with sorting), against about `2 · 10^10` checks for the scanning brute force at `n = 2 · 10^5`.

**Space complexity:** O(n) for the map, at most 1 entry per crate. It never depends on `k`, which matters because `k` can be `10^9`.

**What the answer looks like at the limits.** With `2 · 10^5` crates that all have remainder 0, the answer is `10^5`, the most possible. With `199999` crates of remainder `k / 2`, an odd count, the answer is `99999` and 1 crate waits. With `2 · 10^5` crates of remainder 1 and `k = 1000`, the answer is 0, the slowest case for the scanning brute force. All 3 are in the hidden tests.

Interesting observations:

- **"Divisible by `k`" is a remainder problem.** Once every number is its remainder, the pair condition is "`r` meets `(k - r) % k`".
- **A matching problem fell apart into counting.** The compatibility of crates has a very special shape: whole groups fit whole groups. That is why a greedy works and why a formula exists.
- **2 groups are special.** 0 and `k / 2` are their own partners. Every bug in this problem lives in one of them or in counting a group pair twice.
- **The map size depends on `n`, not on `k`.** With `k` up to `10^9` an array of size `k` is out of the question, but at most `n` different remainders occur.
- **The brute force is a correct greedy.** It is slow only because it searches for partners crate by crate.

How we tested it:

- The greedy brute force checked every small test, and an exhaustive search checked the greedy on tiny inputs.
- Loads that are multiples of `k` (and `k = 1`) catch the `k - r` partner.
- Even `k` with a `k / 2` group of odd and even size catches `min(c, c)`.
- Almost every sample catches counting the groups twice.
- Groups with very different sizes (many crates of remainder 1, few of `k - 1`) check the `min`.
- `2 · 10^5` crates with no partners, or with few, catch the O(n^2) scan.

Common mistakes:

- Writing the partner as `k - r`, so remainder 0 never pairs.
- Treating `k / 2` as 2 groups and adding `min(c, c) = c`.
- Adding `min(cnt[r], cnt[k - r])` for every `r`, counting each group pair twice.
- Counting "pairs that work" (`cnt[r] · cnt[k - r]`) instead of pallets, from a different problem.
- Using an array of size `k`, which fails for `k = 10^9`.
- Putting the loads in a set, so 2 crates with the same load become 1 crate.

Related problems in this chapter: `matching-letter-tiles-pairs` (2 halves that must complete a fixed whole, looked up in a map), `least-frequent-badge` (a plain count map) and `trim-k-outliers` (another problem where sorting and counting replace trying every choice).

Interview follow-ups:

- **What if the loads can be negative?** Use `((w % k) + k) % k` in C++ and Java, then the same counting.
- **What if every crate must go on a pallet: can all of them?** Check that every group pair has `cnt[r] == cnt[k - r]` and that the self groups have even counts.
- **What if a pallet takes 3 crates?** Then the condition is `r1 + r2 + r3 ≡ 0 (mod k)`, and the groups no longer pair up so simply; for small `k` it becomes a counting problem over triples of remainders.
- **What if crates have values and you want the largest total value of loaded crates?** Inside a group pair, sort both sides by value and pair the most valuable ones first; the groups are still independent.
- **What if you must print which crates go together?** Keep, for each remainder, a list of crate indexes instead of a count, and pop from the 2 lists.

**Revision card:** remainder `r = w % k`; partner `(k - r) % k`; count in a map; `r < s` adds `min(cnt[r], cnt[s])`; `r == s` (0 and `k / 2`) adds `cnt / 2`; O(n).

**When a pair must add up to a multiple of `k`, think in remainders: each remainder has exactly 1 partner remainder, so count the groups and pair them, with special care for the 2 groups that are their own partners.**
