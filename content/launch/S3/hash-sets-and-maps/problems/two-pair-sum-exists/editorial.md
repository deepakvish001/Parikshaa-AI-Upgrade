## Problem

**A ledger has `n` entries, positive or negative. Find 4 different entries `i < j` and `k < l` with `a_i + a_j = a_k + a_l`, so that the 2 pairs share no entry, and print `YES` with them. If no such entries exist, print `NO`.**

```
Input:
5
1 5 5 9 2

Output:
YES
2 3 1 4
```

Entries 2 and 3 are 5 and 5, which total 10. Entries 1 and 4 are 1 and 9, which also total 10. The 4 indices 2, 3, 1 and 4 are all different, so this is a valid answer. Notice the trap that comes earlier: entries 1, 2 (1 + 5) and entries 1, 3 (1 + 5) both total 6, but they share entry 1, so they do not count.

## Understand The Problem

Let's not jump to code. First let's be sure what is asked.

Break the statement into parts:

- **2 pairs.** A pair is 2 entries `i < j`. We need 2 pairs, `(i, j)` and `(k, l)`.
- **Equal totals.** `a_i + a_j` must equal `a_k + a_l`.
- **No shared entry.** All 4 indices must be different. 2 pairs like `(1, 2)` and `(1, 3)` are not allowed, even if their totals match.
- **Any answer.** If there are several answers, we may print any of them. A checker program reads our 4 indices and tests them.
- **Or `NO`.** If no 2 such pairs exist, we print `NO`.

The shape of the solution, before we know it:

```
read n entries -> walk through all pairs, remembering each total -> stop at the first total that matches a pair with no shared entry -> print YES and the 4 indices, or NO
```

> **Note:** When a problem accepts "any valid answer", a checker judges your output instead of comparing it with 1 fixed answer. That gives you freedom, but your answer must still follow every rule exactly: here `i < j`, `k < l`, 4 different indices from 1 to `n`, and equal totals.

### Questions about the input

- How many entries? **From 1 to 1000.** The number of pairs is `n(n − 1) / 2`, which is 499500 for `n = 1000`. Looking at every pair once is fine. Looking at every **pair of pairs** is about 1.25 · 10^11 checks, which is far too slow.
- How big is an entry? **From −2 · 10^9 to 2 · 10^9.** Each entry fits in a 32-bit `int`, whose limit is 2147483647. But a total of 2 entries can be 4 · 10^9 or −4 · 10^9, which does not fit. **Totals need 64 bits**: `long long` in C++, `long` in Java.
- Can entries repeat? **Yes.** Repeats are what make the "shared entry" trap appear.
- Can `n` be smaller than 4? **Yes**, and then the answer is always `NO`, because 4 different entries do not exist.

### Questions about the output

- What do we print? `YES` and 4 indices, or `NO`.
- Is it unique? **No.** Any valid answer is accepted. The `YES` or `NO` part is unique, though: either an answer exists or it does not.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at small cases by hand first.

**Example 1:** `3 9 4 8 1 7` → `YES 1 2 3 4`.

**Why this example?** It has many answers: 3 + 9 = 4 + 8 = 12, 3 + 8 = 4 + 7 = 11, 9 + 1 = 3 + 7 = 10, and more. It shows that "any valid answer" really matters. Our program may print a different one from a friend's program, and both are right.

**Example 2:** `1 5 5 9 2` → `YES 2 3 1 4`.

**Why this example?** It has a match that does **not** count. The pairs `(1, 2)` and `(1, 3)` both total 6, because entries 2 and 3 are equal. They share entry 1. A program that stops at the first equal total prints this wrong pair of pairs. The real answer comes 2 pairs later.

**Example 3:** `1 2 4 8` → `NO`.

**Why this example?** All 6 pair totals are different: 3, 5, 9, 6, 10 and 12. The program has to look at every pair before it can say `NO`. This is the slowest case for any method, and our biggest tests are built like this.

### Brute force

The direct way: try every pair `(i, j)` against every later pair `(k, l)`, and check the 2 rules.

```
pairs = all (i, j) with i < j
for each pair p = (i, j):
    for each later pair q = (k, l):
        if i, j, k, l are 4 different indices and a[i] + a[j] == a[k] + a[l]:
            print YES, i, j, k, l and stop
print NO
```

Why is it correct? Every possible answer is a pair of pairs, and the loops try every pair of pairs once. The check is exactly the rule of the problem. So it prints `YES` exactly when an answer exists.

How fast is it? There are about `n^2 / 2` pairs, so about `(n^2 / 2)^2 / 2 = n^4 / 8` pairs of pairs. For `n = 1000` that is about 1.25 · 10^11. When the answer is `NO`, all of them are checked. That is far too slow. We keep it to check small tests.

### Optimal

**The idea: remember each total.** Instead of comparing every pair with every other pair, walk through the pairs once. For each pair, ask 1 question: "have I seen this total before?" A hash map from total to pair answers that in O(1) on average.

We walk the pairs in a fixed order: `j` from 1 to `n`, and for each `j`, `i` from 1 to `j − 1`. For each pair `(i, j)` with total `s`:

- If `s` is not in the map, store `first[s] = (i, j)`.
- If `s` is in the map with the pair `(k, l)`, check if `(k, l)` and `(i, j)` share an entry. If not, print `YES k l i j` and stop. If they do share one, **do nothing** and go on.

```
first = empty map           # total -> the first pair that had it
for j in 1 .. n:
    for i in 1 .. j - 1:
        s = a[i] + a[j]
        if s not in first:
            first[s] = (i, j)
        else:
            (k, l) = first[s]
            if k, l, i, j are 4 different indices:
                print YES, k, l, i, j and stop
print NO
```

Why this order, with `j` outside? When the walk reaches entry `j`, it has already seen every pair among the entries before `j`. So after row `j` the walk has fully solved the smaller problem made of the first `j` entries. That makes the walk easy to reason about, and we will use it again in a follow-up at the end.

Let's run it on Example 2, `1 5 5 9 2`:

- `j = 2`, `i = 1`: total 1 + 5 = 6. New. Store `first[6] = (1, 2)`.
- `j = 3`, `i = 1`: total 1 + 5 = 6. Stored with `(1, 2)`. Shared entry 1. Go on.
- `j = 3`, `i = 2`: total 5 + 5 = 10. New. Store `first[10] = (2, 3)`.
- `j = 4`, `i = 1`: total 1 + 9 = 10. Stored with `(2, 3)`. Indices 2, 3, 1 and 4 are all different. Print `YES 2 3 1 4`.

The output is valid. Note that we never stored the second pair with total 6.

**The big question: is 1 stored pair per total enough?** When a new pair clashes with the stored pair, we throw the new pair away. Could we lose an answer that way? Maybe a later pair would match the pair we threw away, but not the stored one?

Let's prove that this never happens. Fix 1 total `s`, and suppose some 2 pairs with total `s` share no entry, so an answer with total `s` exists. Let `e = (k, l)` be the first pair with total `s` in our walk. It is the one we store, and it is never replaced. There are 2 cases.

**Case 1: some pair `f` with total `s` shares no entry with `e`.** `f` comes after `e` in the walk, because `e` is the first pair with total `s`. When the walk reaches `f`, it looks up `s`, finds `e`, sees that they share nothing, and stops with an answer. (It may even stop earlier, at some other answer, which is also fine.)

**Case 2: every other pair with total `s` touches `e`.** We will show this case is impossible. An answer with total `s` exists, so there are 2 pairs `f` and `g` with total `s` that share no entry. Neither of them is `e` itself: if `f` were `e`, then `g` would share nothing with `e`, which is case 1. So both touch `e`, and each touches exactly 1 of `k` and `l`, because a pair that holds both `k` and `l` is `e` itself. They cannot touch the same one, say `k`, because then they would share `k`. So one touches `k` and the other touches `l`. Write `f = (k, x)` and `g = (l, y)`. Since `f` and `g` share nothing, `x` and `y` are different, and neither is `k` or `l`.

Now use the totals:

```
a[k] + a[x] = s = a[k] + a[l]     so   a[x] = a[l]
a[l] + a[y] = s = a[k] + a[l]     so   a[y] = a[k]
```

Then `a[x] + a[y] = a[l] + a[k] = s`. So the pair `(x, y)` also has total `s`. And `(x, y)` shares no entry with `e = (k, l)`. That puts us in case 1, which contradicts case 2.

So whenever an answer with total `s` exists, case 1 holds, and the walk finds an answer. This is true for every total `s`, so the walk prints `YES` whenever any answer exists. When it prints `YES`, the answer is valid by the check. So the method is correct.

Here is the proof at work on the entries `2 7 7 2`. The walk stores `(1, 2)` with total 9. Then `(1, 3)` also totals 9, shares entry 1, and is thrown away. `(2, 3)` stores 14 and `(1, 4)` stores 4. Then `(2, 4)` totals 9 and shares entry 2, so it is thrown away too. We have thrown away `f = (1, 3)`, which touches `k = 1`, and `g = (2, 4)`, which touches `l = 2`, and they share nothing. Did we lose the answer `f`, `g`? No. The proof says `a[3] = a[2] = 7` and `a[4] = a[1] = 2`, so the pair `(3, 4)` also totals 9 and shares nothing with `(1, 2)`. The very next pair of the walk is `(3, 4)`, and it prints `YES 1 2 3 4`.

> **Note:** This proof is the heart of the problem. It is why we can store just 1 pair per total, and why we can ignore a clash instead of storing a list of pairs for each total. A shorter rule to remember: if 2 pairs with the same total share an entry, the other 2 entries are equal.

Let's check the proof on Example 2. For the total 6, the stored pair is `(1, 2)`, and `(1, 3)` touches it. Is there an answer with total 6? We would need a pair `(2, y)` with `a[y] = a[1] = 1`, but no other entry is 1. So no answer with total 6 exists, and throwing `(1, 3)` away loses nothing. For the total 10, the answer `(2, 3)` and `(1, 4)` is found directly.

**Early exit.** We stop at the first answer. When the answer is `NO`, we must look at all 499500 pairs, and that is the worst case. When an answer exists, we usually stop much sooner. In 1 of our random tests with 1000 entries spread over the full range, the walk stops at `j = 453`, after about 10^5 of the 499500 pairs. That is the "birthday paradox" at work: among many random totals, 2 equal ones appear long before the totals run out. For entries with many repeats, the first answer comes after only a few pairs.

**How fast is it?** At most `n(n − 1) / 2` pairs, each with 1 lookup and maybe 1 store, each O(1) on average. So O(n^2) on average, about 5 · 10^5 map operations for `n = 1000`, against 1.25 · 10^11 for the brute force. The map can hold up to 499500 totals, so the space is O(n^2).

Why "on average"? A hash map spreads keys over buckets. Inputs made on purpose to put many keys in 1 bucket could slow it down. Such anti-hash inputs, and the custom hashes that stop them, are a topic for a later chapter. Our tests are ordinary data.

**64-bit totals.** The entries fit in `int`, but `2 · 10^9 + 2 · 10^9 = 4 · 10^9` does not. So the sum is computed in 64 bits. In C++ we store the entries as `long long`, so `a[i] + a[j]` is a 64-bit addition. In Java we store them as `long`. If the entries were `int`, we would have to write `(long) a[i] + a[j]`, so the widening happens **before** the addition.

**C++: `unordered_map<long long, int>`, packed pairs.**

```cpp
unordered_map<long long, int> first;   // total -> k * n + l
first.reserve((size_t)n * (n - 1) / 2 + 1);
long long s = a[i] + a[j];
auto it = first.find(s);
if (it == first.end()) { first.emplace(s, i * n + j); continue; }
int k = it->second / n, l = it->second % n;
```

We read with `find`, never with `first[s]`, because `first[s]` would insert a missing total with the pair `(0, 0)`, which looks like a real pair. We store a pair as 1 `int`, `k * n + l`, and unpack it with `/` and `%`. That is smaller and faster than a `pair<int, int>` value. `k * n + l` is less than 10^6, so it fits easily. `reserve` makes room for all totals at once, so the map never rehashes during the walk.

**Java: `HashMap<Long, Integer>`.**

```java
HashMap<Long, Integer> first = new HashMap<>(n * (n - 1) + 2);
long s = a[i] + a[j];
Integer got = first.get(s);
if (got == null) { first.put(s, i * n + j); continue; }
int k = got / n, l = got % n;
```

Here `get` and a `null` check are the natural way: `null` means "total not seen". We keep the result in an `Integer`, not an `int`, so that a `null` does not throw an exception. Every total is boxed into a `Long` and every packed pair into an `Integer`. For up to 499500 entries this costs some tens of megabytes and a few hundred milliseconds, which is fine here. The starting size `n * (n − 1) + 2` is about twice the number of totals, so the map never needs to grow.

**Python: a `dict` of tuples.** Python integers do not overflow, so the sums are exact. The reference stores the pair as a tuple `(i, j)`, which reads more clearly. For 499500 entries it uses roughly 90 MB, inside the limit.

**JavaScript: a `Map` with `Number` keys.** Totals are at most 4 · 10^9 in size, far below 2^53, so `Number` keys are exact.

**C: sort instead of hash.** The C reference lists all pairs with their totals, sorts them by total, and looks at each group of equal totals. By the proof above, a group has an answer exactly when some pair in it shares nothing with the group's first pair. So 1 pass over each group is enough. That is O(n^2 log n).

### The tempting wrong turns

**Wrong turn 1: stop at the first equal total.** The map makes it tempting to print as soon as a total repeats:

```cpp
auto it = first.find(s);
if (it != first.end()) { print YES with it->second and (i, j); stop; }
```

**But this gives the wrong answer!** On Example 2 it stops at the pair `(1, 3)`, whose total 6 matches the stored `(1, 2)`, and prints `YES 1 2 1 3`. Entry 1 is used twice, so the checker rejects it. Worse, on an input like `5 5 5` it prints `YES` even though the true answer is `NO`: all 3 pairs total 10, but any 2 of them share an entry.

**Wrong turn 2: add in `int`.** Each entry fits in an `int`, so `int s = a[i] + a[j]` looks safe. It is not, and the bug here is sneaky. In Java, `int` addition wraps around: a true total `t` becomes `t − 2^32` when it passes 2147483647, or `t + 2^32` when it drops below −2147483648. 2 totals whose true values differ by exactly 2^32 = 4294967296 then become **equal**. Our tests contain such pairs. For example, 1931681838 + 1940708047 = 3872389885, which wraps to −422577411. And −1986153290 + 1563575879 = −422577411 exactly. The `int` program sees 2 equal totals and prints `YES`, but the true totals 3872389885 and −422577411 are far apart, and the right answer is `NO`. In C++ the same code is signed overflow, which is undefined behaviour.

**Wrong turn 3: 4 nested loops.** The brute force is correct, but about 1.25 · 10^11 checks when the answer is `NO` is far too slow. Our biggest tests are built so that every pair total is different, which forces the full search.

**Wrong turn 4: store every pair for every total.** It feels safer to keep a list of all pairs per total and compare a new pair with all of them. It is correct, but it is slower and needs more memory, and the proof shows it is never needed. 1 pair per total is enough.

> **Note:** When you design a map, ask what the value must hold. Here the key is a total and the value is just 1 pair, the first one. Proving that 1 pair is enough made the solution both simpler and faster.

## Writing The Solution

The plan is clear, so the code is short. Sanity checks first:

- Are the totals computed in 64 bits (`long long` entries in C++, `long` in Java)?
- Is the map read without inserting (`find` in C++, `get` with a `null` check in Java, `get` in Python)?
- Is the stored pair kept forever, never replaced by a later clashing pair?
- Does the check compare all 4 indices: `k` with `i` and `j`, and `l` with `i` and `j`?
- Are the indices printed from 1, with `k < l` and `i < j`?
- Does a small `n` (below 4) print `NO` without any special case?

[[code-tabs]]

The C++ and Java code match line by line: read the entries as 64-bit numbers, 2 loops over `j` and `i`, a lookup, a store or a check, and an early return with the answer. Both pack a pair into 1 `int`. Python stores a tuple. JavaScript uses a `Map`. C sorts all pairs by total instead of hashing.

> **Note:** Nothing here depends on the order of keys inside the map. `unordered_map` and `HashMap` have no defined iteration order, and our answer comes from the order of the walk, not from the map. That is also why our program always prints the same answer for the same input.

## Testing / Reflection

Let's run the code on Example 2, `1 5 5 9 2`. Watch the clash at the total 6, which is ignored, and the clash at the total 10, which is the answer.

[[visual:twin-dry-run]]

The pair `(1, 2)` stores the total 6. The pair `(1, 3)` finds 6 again, but shares entry 1, so the walk goes on and nothing is stored. The pair `(2, 3)` stores the total 10. The pair `(1, 4)` finds 10 with `(2, 3)`, and the 4 indices are different. We print `YES` and `2 3 1 4`.

**Time complexity:** O(n^2) on average. At most `n(n − 1) / 2` = 499500 pairs for `n = 1000`, each with 1 map lookup and at most 1 store, each O(1) on average. The brute force needs about 1.25 · 10^11 checks.

**Space complexity:** O(n^2) for the map, at most 1 entry per different total.

Interesting observations:

- **Turn pairs of pairs into single pairs.** The brute force compares pairs with pairs. The map lets each pair ask 1 question about the past instead, which drops a factor of about `n^2`.
- **A clash means equal values.** If 2 pairs with the same total share an entry, their other entries are equal. That 1 line is the whole proof that 1 stored pair is enough.
- **Overflow can create false matches.** Usually overflow gives a wrong number. Here it does something worse: it makes 2 different totals look equal.
- **The stored pair is always the earliest.** Because nothing is ever replaced, the map is easy to reason about: for each total it holds the first pair of the walk, and the proof only needs that.
- **A checker changes how you test.** Our output may differ from another correct program's output, so the tests check the rules, not 1 fixed answer.

How we tested it:

- The brute force, which tries every pair of pairs, checked every small test. The checker accepted its answers even when they differed from the reference's.
- "Sidon" tests have 1000 entries whose pair totals are all different, so the answer is `NO` and every pair must be looked at. They catch the 4-loop method with TLE.
- "Wrap" tests have entries near ±2 · 10^9 with 2 pairs whose true totals differ by exactly 2^32. They catch the `int` total with a false `YES`.
- "Trap" tests have entries `x, y, y` with otherwise different totals. The only equal totals share the entry `x`, so the answer is `NO`. They catch the program that stops at the first equal total.
- "Late" tests plant 1 answer that uses the last entry, so the walk must go almost to the end.
- Tests with many repeated values, and tests with fewer than 4 entries, check the small cases.

Common mistakes:

- Accepting 2 pairs that share an entry.
- Adding 2 entries in 32 bits.
- Replacing the stored pair with a later one and then forgetting to check the right one.
- In C++, reading the map with `first[s]`, which inserts a fake pair `(0, 0)`.
- In Java, unboxing a `null` from `get` into an `int`.
- Printing indices from 0, or printing `k > l`.

Related problems in this chapter: `pair-sum-count` (count pairs with a given total, a map from value to count) and `subarray-sum-count` (a map from prefix total to count, the same "look up the past" walk).

Interview follow-ups:

- **What if `n` is huge, like 2 · 10^5, but entries are small, say `0 ≤ a_i ≤ V`?** Then there are only `2V + 1` possible totals. Without an answer, each value appears at most 3 times, and each total can have at most 3 pairs, because pairs that all touch each other form a star or a triangle. So once the first `m` entries give more than `3(2V + 1)` pairs, an answer must exist among them, and the walk, which finishes all pairs of the first `m` entries before it reads entry `m + 1`, finds it by then. The walk stops after O(V) pairs, whatever `n` is.
- **What if you need all answers, or the number of answers?** Then 1 pair per total is not enough. Store a count, or a list, per total, and handle the shared-entry cases with care.
- **What if the 2 pairs may share an entry?** Then the first repeated total is an answer, and the problem is much easier.
- **What if you need `a_i + a_j = a_k − a_l`?** Rewrite it as `a_i + a_j + a_l = a_k`, or store sums in 1 map and differences in another, and look one up in the other.
- **What if someone builds the input to slow your map down?** That is the anti-hash topic of a later chapter.

**Revision card:** walk all pairs `j` from 1 to `n`, `i < j`; map total → first pair; on a clash, answer if the 4 indices differ, else ignore the new pair; 1 stored pair is enough, because a shared entry forces equal values and then the other 2 entries form an answer of their own; totals in 64 bits; O(n^2) on average.

**Let each pair ask the map 1 question about the past, keep only the first pair for each total, and add in 64 bits.**
