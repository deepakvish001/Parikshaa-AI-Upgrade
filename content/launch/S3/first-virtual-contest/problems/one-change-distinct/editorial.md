## Problem

**For each tray of `n` bangles with designs from 1 to `m`, you may swap at most 1 bangle for a bangle of any design from 1 to `m`. Print the largest number of different designs the tray can show.**

```
Input:
3
5 10
3 1 3 3 7
4 9
2 5 8 6
1 1
1

Output:
4
4
1
```

The first tray shows 3 designs: 1, 3 and 7. Design 3 appears 3 times, so we take 1 of those away and put in design 2: now 4 designs show. The second tray already shows 4 different designs. Any swap takes 1 design away while it brings 1 in, so 4 is the best. The third tray has 1 bangle and the stock has 1 design: 1.

## Understand The Problem

**Reading the statement.** This is problem B3 of the practice set. The task is short, and the code is short too. The whole difficulty is in the cases, so let's read slowly.

In our own words: we have a list of `n` numbers, each from 1 to `m`. We may change at most 1 of them to any number from 1 to `m`. We want as many different numbers in the list as possible, and we print that count.

The phrases that matter:

- **"at most 1 bangle".** We may also change nothing. So the answer is never smaller than the number of different designs the tray shows now.
- **"any design from 1 to `m`".** The new design is not free: it must be 1 of the `m` designs in stock. If all `m` designs are already on the tray, there is nothing new to bring.
- **"in its place".** The tray keeps `n` bangles. So the tray can never show more than `n` different designs, whatever we do.
- **"`m` up to 10^9".** We cannot make an array of size `m` to mark the designs. A design number is just a label, and we must count labels with a set, a map, or by sorting.
- **"the sum of `n` is at most 2 · 10^5".** 1 pass over each tray, or 1 sort, is fine. Trying every swap is not.

Let's give the main quantity a name. Let `d` be the number of different designs on the tray now. In sample 1, `d = 3` for `3 1 3 3 7`, and `d = 4` for `2 5 8 6`.

Two upper limits are clear at once. The tray has `n` bangles, so the answer is at most `n`. The stock has `m` designs, so the answer is at most `m`. And 1 swap changes 1 bangle, so the count can grow by at most 1: the answer is at most `d + 1`. The question is when it reaches `d + 1`.

> **Note:** In a short contest problem, write down every bound you can see before you write code: here `n`, `m` and `d + 1`. Very often the answer is "the smallest bound", and the proof is checking that you can always reach it.

## Coming Up With The Solution

> **Note:** Set B, problem B3. Suggested time: 15 minutes. If you are still stuck when that time runs out, move on and come back after the set; read the hints only when you upsolve.

Small examples by hand, each with 1 lesson.

**Example 1:** `n = 5`, `m = 10`, tray `3 1 3 3 7`. Answer 4.

**Why this example?** It is the normal case. `d = 3`. Design 3 appears 3 times, so taking 1 of them away loses nothing: designs 1, 3 and 7 still show. Many designs from 1 to 10 are not on the tray, for example 2. Put in a 2, and the count becomes `d + 1 = 4`.

**Example 2:** `n = 4`, `m = 9`, tray `2 5 8 6`. Answer 4.

**Why this example?** No design repeats, so `d = n = 4`. Whichever bangle we take away, its design disappears from the tray, because it was the only copy. Then we bring in 1 design. In the best case it is new, and the count goes down by 1 and up by 1: still 4. So when `d = n`, no swap helps.

**Example 3:** `n = 3`, `m = 2`, tray `1 2 1`. Answer 2.

**Why this example?** Design 1 repeats, so taking 1 of its copies away is free. But the stock has only designs 1 and 2, and both are on the tray. Whatever we bring in is already there. So `d = m = 2`, and no swap helps. This example is not among the samples, and it is the 1 that catches the most common wrong solution.

So a swap raises the count exactly when 2 things hold at the same time:

1. **We can remove a bangle without losing its design.** That needs a design that appears at least 2 times. Some design repeats exactly when `d < n`.
2. **We can bring in a design that is not on the tray.** That needs a design from 1 to `m` that is missing. Some design is missing exactly when `d < m`.

If both hold, the answer is `d + 1`. If either fails, the answer is `d`.

Why can the count never go up by 2? The tray loses 1 bangle and gains 1 bangle. The lost bangle can only remove a design or change nothing. The new bangle can only add a design or change nothing. So 1 swap changes the count by -1, 0 or +1. A change of +1 needs the removal to cost nothing and the addition to bring something new: exactly conditions 1 and 2. A change of -1 happens when we remove the only copy of a design and bring in a design that is already there. We never want that, and "at most 1" lets us skip the swap instead.

Edge cases, before any code:

- `n = 1`: then `d = 1 = n`, so the answer is 1.
- `m = 1`: every bangle is design 1, `d = 1 = m`, the answer is 1.
- All designs different and `m > n`: `d = n`, the answer is `n`.
- Every design of the stock on the tray, with repeats: `d = m < n`, the answer is `m`.
- `d = n = m`: the tray is already a full set of the stock.
- Design numbers near 10^9: they are labels, not sizes.

### Brute force

Do exactly what the statement allows. Count the designs with no swap. Then for every bangle `i`, and every possible new design `v`, make the swap and count the different designs.

```
best = number of different values in a
for i in 0 .. n-1:
    for v in useful designs:
        b = a with b[i] = v
        best = max(best, number of different values in b)
print best
```

Which designs are useful? We cannot try all `m` of them when `m = 10^9`. But all designs that are not on the tray act the same: each one is new. So it is enough to try every design on the tray and 1 missing design, the smallest one. Our `brute.py` does this.

It is plainly correct, and it is very slow. There are `n` bangles, up to `d + 1` designs to try, and each count costs `O(n)`. For `n = 2 · 10^5` that is far beyond any time limit. We keep it for the stress test.

### Optimal

We already have the whole argument. Let's write it as a proof that the answer is exactly `min(d + 1, n, m)`.

**Upper bound.** We showed 3 limits: the answer is at most `n` (the tray size), at most `m` (the stock size), and at most `d + 1` (1 swap adds at most 1 design). So the answer is at most `min(d + 1, n, m)`.

**We can always reach it.** Note that `d ≤ n` and `d ≤ m` always hold: we cannot show more designs than there are bangles, or more than there are in stock.

- If `d < n` and `d < m`, then `d + 1 ≤ n` and `d + 1 ≤ m`, so `min(d + 1, n, m) = d + 1`. Some design repeats, and some design is missing. Swap 1 copy of the repeated design for the missing design: the count becomes `d + 1`.
- Otherwise `d = n` or `d = m`. Then `min(d + 1, n, m) = d`, because `d` is already 1 of the limits and is not above the others. No swap is needed: the tray shows `d` now.

So the answer is `min(d + 1, n, m)`. 1 line, once `d` is known.

**Counting `d`.** This is the only real work. 3 good ways:

- **A hash set.** Insert every design; `d` is the size of the set. `O(n)` on average. In C++ `unordered_set<int>`, in Java `HashSet<Long>` or `HashSet<Integer>`, in Python `len(set(a))`.
- **Sorting.** Sort the tray, then count the positions where a value differs from the 1 before it. `O(n log n)`. In C++ `sort` and then `unique`, which returns the end of the distinct part.
- **A boolean array of size `m`.** This only works when `m` is small. Here `m` is up to 10^9: an array of 10^9 bytes is about 1 GB, far over the memory limit. Even allocating it would crash or be killed.

The sort is the safest choice in a contest: it has no worst case and needs no hashing. We use it in C++ and C. We use a set in Java, Python and JavaScript, because it is 1 short line there.

Let's check the samples with the formula.

- `3 1 3 3 7`, `n = 5`, `m = 10`: `d = 3`. `min(4, 5, 10) = 4`.
- `2 5 8 6`, `n = 4`, `m = 9`: `d = 4`. `min(5, 4, 9) = 4`.
- `1`, `n = 1`, `m = 1`: `d = 1`. `min(2, 1, 1) = 1`.

Now the wrong turns. Each one is a natural first idea.

**Wrong turn 1: "if something repeats, the answer is `d + 1`".** The first thing most people see is the repeat. So they write `min(d + 1, n)`: if there is a repeat, add 1. It passes every sample. **But this gives the wrong answer!** On `1 2 1` with `m = 2` it prints 3. There are only 2 designs in the whole stock, so the tray can never show 3. The bound `m` was in the statement, but no sample needed it. This is the dangerous kind of wrong solution: green on the samples, WA on the hidden tests.

**Wrong turn 2: "add 1, but never more than `m`".** Another contestant notices the stock and writes `min(d + 1, m)`. It forgets the other condition: a bangle must be removed. On `2 5 8 6` with `m = 9` it prints 5. But the tray has only 4 bangles, and every one of them is the only copy of its design. Sample 1 catches this one, so it costs you only a failed sample, not a penalty.

**Wrong turn 3: counting `d` with a list instead of a set.** For each bangle, look through all designs seen so far to check whether its design came before. In Python this is `if x not in seen: seen.append(x)` with a list `seen`; in C++ or Java it is 2 nested loops. It is correct, but it costs up to `n · n / 2` steps when most designs differ. For a tray of 1.4 · 10^5 different designs that is about 10^10 steps: TLE in every language.

> **Note:** When a formula has several bounds, write a test where each bound is the one that decides the answer. Here that means 3 tests: 1 where `d + 1` wins, 1 where `n` wins, and 1 where `m` wins. 2 of the 3 are not in the samples.

**C++ details.** `n` fits in `int`, and `m` is at most 10^9, which also fits. We still read `m` and the designs into `long long`, which costs nothing and keeps us safe if a limit changes. `min({d + 1, (long long)n, m})` needs all 3 arguments to have the same type, or it does not compile. `unique` only moves the distinct values to the front, and its result minus `begin()` is `d`.

**Java details.** `Math.min` takes 2 arguments, so nest it: `Math.min(d + 1, Math.min(n, m))`. Read the input with a fast reader: up to 2 · 10^5 numbers. If you sort an `int[]` instead of using a set, remember that `Arrays.sort` on primitives can be slowed down by a specially built input on some judges; a `HashSet` or a sort of `Integer` objects avoids that.

**Python details.** `len(set(a))` is the whole count. Read everything with `sys.stdin.buffer.read().split()` and print once at the end.

## Writing The Solution

A checklist before typing:

- Is `d` counted without an array of size `m`?
- Does the answer use all 3 bounds: `d + 1`, `n` and `m`?
- Is the set (or the sorted array) made fresh for every tray?
- Is there exactly 1 line per tray?

[[code-tabs]]

Every version counts `d` for the current tray only, so nothing carries over from 1 tray to the next. In C++ the vector is declared inside the loop. In Java the `HashSet` is created inside the loop. If you keep a global set to save time, you must clear it for every tray, and forgetting that is a classic multi-test bug.

## Testing / Reflection

Let's watch the Python code on sample 1.

[[visual:bangle-swap-dry-run]]

For `3 1 3 3 7` the set has 3 elements, so `d = 3`, and `min(4, 5, 10) = 4`. For `2 5 8 6` the set has 4 elements, `d = n = 4`, and the formula gives 4: the bound `n` decides. For the tray `1` with `m = 1`, `d = 1`, and the bounds `n` and `m` both give 1.

First run the 3 samples. Then the 3 bound tests from the note above:

- `1 2 1` with `m = 2`: the bound `m` decides. Answer 2.
- `7 6 5 4 3` with `m = 7`: the bound `n` decides. Answer 5.
- `50 50 50` with `m = 100`: `d + 1` decides. Answer 2.

Then the stress test: the brute force against our solution on many tiny trays with `n` and `m` up to 8. Small `m` matters: with `m = 10^9` the bound `m` would never be reached, and the stress test would never meet wrong turn 1.

```
for i in $(seq 1 300); do
  echo "$i 50 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

For time: the largest file has 2 · 10^5 numbers. The C++ solution sorts them in about 0.02 seconds. The Python solution builds 1 set in about 0.1 seconds. The list counting from wrong turn 3 does not finish within the limit.

**Time complexity:** O(n log n) per tray with sorting, or O(n) on average with a hash set; O(sum of `n`) over all trays with a set.

**Space complexity:** O(n) for the designs of 1 tray.

Interesting observations:

- **Bounds first.** The answer was the smallest of 3 obvious bounds. Writing the bounds down turned a "think about swaps" problem into a 1-line formula.
- **A swap is a removal plus an addition.** Each half has its own condition: the removal must be free (a repeat), and the addition must be new (a missing design).
- **Labels are not sizes.** Design numbers up to 10^9 are just names. Count them with a set or a sort, never with an array indexed by the value.

Common mistakes:

- Forgetting the bound `m` (wrong turn 1).
- Forgetting the bound `n`, the case with no repeat (wrong turn 2).
- An array of size `m + 1` for `m = 10^9`: memory limit or a crash.
- Counting `d` with a list or 2 nested loops: TLE.
- A global set that is not cleared between trays.

Related problems in this set: `run-length-check` (problem B2, just before this one) and `two-seat-boats` (problem B4, the next problem).

Interview follow-ups:

- **What if up to `k` swaps are allowed?** Each swap can turn 1 extra copy into 1 missing design. There are `n - d` extra copies and `m - d` missing designs. So the answer is `d + min(k, n - d, m - d)`, which is `min(d + k, n, m)`.
- **What if the new design must come from a given list of designs in stock, not from all of 1 to `m`?** Then the condition "some design is missing" becomes "some design of the list is not on the tray". Put the tray in a set and check the list against it.
- **What if we must also print which bangle to swap and for which design?** Find any design that appears 2 times (with a map from design to its first index) and the smallest missing design (walk 1, 2, 3, ... until a design is not in the set; at most `n + 1` steps).

The penalty trap for this problem in a live contest: wrong turn 1. All 3 samples pass with `min(d + 1, n)`, and the hidden tests have trays that already show every design of a small stock. Before you submit, test 1 tray where `m` is smaller than `n` and every design is used.

**Write down every bound first: the answer is often the smallest bound, and the proof is that you can always reach it.**
