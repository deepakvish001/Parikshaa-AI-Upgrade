## Problem

**Given 2 boxes, A with `n` sweet codes and B with `m` sweet codes (codes up to `10^9`, with repeats), decide whether every code appears the same number of times in both boxes. Print `YES` if it does; otherwise print `NO` and the smallest code whose counts differ.**

```
Input:
4 4
5 3 5 8
3 8 5 3

Output:
NO 3
```

Box A has code 5 twice, code 3 once and code 8 once. Box B has code 3 twice, code 5 once and code 8 once. Code 8 matches. Codes 3 and 5 do not: 3 appears 1 time against 2, and 5 appears 2 times against 1. The smaller of the 2 bad codes is 3, so we print `NO 3`.

## Understand The Problem

Let's not jump to code. Let's first say exactly when 2 boxes are "twins".

A box is a **bag of codes**: what matters is how many sweets of each code it holds, not the order in which they were packed. So `5 3 5 8` and `8 5 3 5` are the same box. Mathematicians call such a bag a **multiset**.

2 boxes are twins when **every code has the same count in both**. A code that is missing from 1 box has the count 0 there. So a code that is in only 1 box always makes the boxes different.

If they are not twins, we must point at a reason: the **smallest code** whose 2 counts are different. "Smallest" means the smallest code number, not the code that comes first in the input.

The 2 boxes can have **different sizes**, `n ≠ m`. Then they can never be twins, because the counts in A add up to `n` and the counts in B add up to `m`. But we still have to find the smallest bad code, so a different size alone does not finish the job.

The shape of the program, before we know the method:

```
read A and B -> count every code in A and in B -> find codes whose counts differ -> print YES, or NO and the smallest
```

> **Note:** When a problem says "the order does not matter", the input is really a multiset. The 2 standard ways to handle a multiset are a **count table** (hash map or array) and **sorting**, which puts equal values next to each other. Both appear in this problem.

### Questions about the input

- How many sweets in a box? **From 1 to `5 · 10^4`,** and the 2 boxes can differ.
- How big is a code? **From 1 to `10^9`.** Too big to be an array index.
- Can codes repeat inside a box? **Yes.** That is why counts matter, not just which codes appear.
- Are the boxes sorted? **No.**

### Questions about the output

- Is there always an answer? **Yes:** `YES`, or `NO` with a code.
- If several codes differ, which one? **The smallest code number.**
- Can the printed code be missing from 1 box? **Yes.** In the third sample, code 12 is only in box B.
- Does any count need 64 bits? **No.** Counts are at most `5 · 10^4`.

## Coming Up With The Solution

This is a checkpoint problem, so the statement does not name a tool. Let's read the clues.

- **"the same number of times"**: we compare **counts per code**. That is a **frequency table**, one for each box, or a single table for both.
- **"as large as `10^9`"**: the table cannot be an array indexed by the code. It must be a **hash map**, which stores only the codes that appear.
- **"the order of the sweets inside a box does not matter"**: another hint that **sorting** is allowed. Sorting both boxes puts each box in a standard order, and then 2 twin boxes become 2 identical lists.
- **"the smallest code"**: after finding the bad codes, we take a **minimum**. A hash map has no useful order, so we must look at all of them.

So the clues point to 2 routes: **counting in a hash map**, or **sorting both and comparing**. Let's work out cases by hand and then pick.

**Example 1:** A = `5 3 5 8`, B = `3 8 5 3` → `NO 3`.

**Why this example?** Both boxes hold the same **kinds** of sweets: 3, 5 and 8. Only the counts are different. A solution that only checks which codes appear, with 2 sets, says the boxes are twins.

**Example 2:** A = `1000000000 7 7 2 1000000000`, B = `7 1000000000 2 1000000000 7` → `YES`.

**Why this example?** The boxes are twins in a different order. It also has the code `10^9`, the largest allowed, so a counting array of a small size breaks.

**Example 3:** A = `4 9 4`, B = `9 4 4 12` → `NO 12`.

**Why this example?** The boxes have different sizes, and the only bad code, 12, is in box B only. After sorting, A is `4 4 9` and B is `4 4 9 12`: A matches the start of B exactly. A solution that compares the sorted boxes only up to the shorter length finds no difference and wrongly prints `YES`.

Let's run Example 1 by hand with 1 table for both boxes. The idea: **add 1 for every sweet of A, subtract 1 for every sweet of B.** At the end, a code's value is (count in A) minus (count in B), and that is 0 exactly when the counts match.

Start from index 0 of box A:

- A[1] = 5: `5 -> 1`.
- A[2] = 3: `5 -> 1, 3 -> 1`.
- A[3] = 5: `5 -> 2, 3 -> 1`.
- A[4] = 8: `5 -> 2, 3 -> 1, 8 -> 1`.

Now box B, subtracting:

- B[1] = 3: `3 -> 0`.
- B[2] = 8: `8 -> 0`.
- B[3] = 5: `5 -> 1`.
- B[4] = 3: `3 -> -1`.

The table ends as `5 -> 1, 3 -> -1, 8 -> 0`. The codes that are not 0 are 5 and 3. The smallest is 3. Answer `NO 3`.

Observations:

- **1 table is enough.** `+1` for A and `-1` for B keeps both counts in 1 number per code.
- **A value of -1 and a value of 1 are both "bad".** The sign only says which box has more; the question does not care.
- **The smallest bad code can be anywhere in the table,** so we must look at every entry.
- **Different sizes are handled for free:** the extra sweets leave some value not equal to 0.

### Brute force

The plain way counts every code again in both boxes.

```
for every code v that is in A or in B, from small to large:
    ca = number of times v appears in A
    cb = number of times v appears in B
    if ca != cb: print NO v, stop
print YES
```

Going through the codes in increasing order means the first bad code found is the smallest, so it can stop right there.

It is correct, but slow. With `d` different codes it walks both boxes `d` times, about `(n + m) · d` steps. When every code is different, `d` is up to `10^5` and `n + m` is `10^5`, so that is about **10^10 steps**, far beyond 1 second. On small tests it is a fine checker, and it is our `brute.py`.

> **Note:** "For each value, count it in the whole list" hides a second loop inside `count()`. Whenever you see a counting call inside a loop over the same data, ask whether 1 pass with a table can replace it.

### Optimal

**Route 1: 1 hash map.**

1. For every sweet `x` in box A, do `diff[x] += 1`.
2. For every sweet `y` in box B, do `diff[y] -= 1`.
3. Walk the map. Among the codes with `diff[v] ≠ 0`, keep the smallest in `worst`.
4. If no code is bad, print `YES`; else print `NO worst`.

**Why is it correct?** After steps 1 and 2, `diff[v]` equals (count of `v` in A) minus (count of `v` in B) for every code in either box, and codes in neither box are not in the map and have equal counts, 0 and 0. So the bad codes are exactly the keys with a value that is not 0. Step 3 looks at every key and keeps the smallest bad one.

**Route 2: sort both.** Sort A and B. Walk them together with 1 index `k` while `a[k] == b[k]`. Stop at the first place they differ, or when 1 box runs out.

- If both run out together, the boxes are equal as sorted lists, so they are twins: `YES`.
- If they differ at `k`, the answer is `min(a[k], b[k])`. Why? Everything before `k` is equal, so every code smaller than that minimum has all its copies before `k` in both boxes, with equal counts. The minimum itself has 1 more copy in the box where it sits at `k`.
- If only A runs out, every code of A matched, and `b[k]` is a code B has more of. Since B is sorted, it is the smallest such code. The same holds the other way round.

Let's run route 2 on Example 1 and Example 3. Example 1 sorts to A = `3 5 5 8` and B = `3 3 5 8`. At `k = 0` both hold 3. At `k = 1`, A has 5 and B has 3, so we stop: the answer is `min(5, 3) = 3`, the same as the map gave. Example 3 sorts to A = `4 4 9` and B = `4 4 9 12`. The first 3 places match, and then A runs out at `k = 3`. Box B still has `b[3] = 12`, so the answer is 12. If we had stopped at the shorter length and said `YES`, we would have missed it.

Our C solution uses route 2, since C has no built-in hash map. Both routes are fast.

Now the wrong turns.

The first one: "I'll put the codes of each box in a set and compare the sets." On Example 3 this even finds 12. **But this gives the wrong answer!** On Example 1 both sets are `{3, 5, 8}`, so the program prints `YES`. A set forgets **how many** copies there are, and here the copies are the whole question. The lesson: **a set answers "is it there?"; a count map answers "how many?". Pick the one that matches the question.**

The second wrong turn is in route 1, step 3: "the first key in the map with a value not 0 is the answer." In Python a `dict` walks the keys in the order they were first added, so this prints the first bad code of box A, not the smallest. In Example 1 that is 5, not 3. In C++ and Java the order of a hash map is not even predictable. **Always take the minimum over all bad keys.**

The third wrong turn is in route 2: comparing the sorted boxes with `for k in 0 .. min(n, m) - 1` and printing `YES` if no place differs. That ignores the case where 1 box is longer. In Example 3 the loop checks `4 4 9` against `4 4 9` and prints `YES`, while box B still has a 12. After the loop, if `n ≠ m`, the answer is the next code of the longer box.

**C++: 1 `unordered_map`, then the smallest bad key.**

```cpp
unordered_map<int, int> diff;
diff.reserve(2 * (n + m));
for (int i = 0; i < n; i++) diff[a[i]]++;
for (int j = 0; j < m; j++) diff[b[j]]--;
int worst = -1;
for (auto& [v, d] : diff) {
    if (d != 0 && (worst == -1 || v < worst)) worst = v;
}
if (worst == -1) cout << "YES\n";
else cout << "NO " << worst << "\n";
```

`worst = -1` means "no bad code yet". Codes are at least 1, so -1 can never be a real code.

**Java: the same with `HashMap.merge`.**

```java
HashMap<Integer, Integer> diff = new HashMap<>(2 * (n + m));
for (int i = 0; i < n; i++) diff.merge(a[i], 1, Integer::sum);
for (int j = 0; j < m; j++) diff.merge(b[j], -1, Integer::sum);
int worst = -1;
for (Map.Entry<Integer, Integer> e : diff.entrySet()) {
    int v = e.getKey(), d = e.getValue();
    if (d != 0 && (worst == -1 || v < worst)) worst = v;
}
if (worst == -1) System.out.println("YES");
else System.out.println("NO " + worst);
```

`merge(key, -1, Integer::sum)` works for a new key too: it simply stores -1. Unpacking into `int v` and `int d` avoids comparing `Integer` objects.

## Writing The Solution

Sanity checks before you submit:

- Do you read `n` and `m`, then exactly `n` codes and then exactly `m` codes?
- Do you count with a hash map (or sort), not with an array indexed by codes up to `10^9`?
- Do you compare **counts**, not just which codes appear?
- Do you take the **smallest** bad code, looking at all of them?
- In the sorted route, do you handle the case where 1 box runs out first?
- Is the output exactly `YES`, or `NO`, a space, and the code?

[[code-tabs]]

The Python, C++, Java and JavaScript programs use 1 map with `+1` and `-1`, then a full walk for the smallest bad code. The C program sorts both boxes with `qsort` and walks them together, with the 3 endings described above. Java reads with the `In` reader, since `10^5` numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the program on Example 1 and watch the map go up for box A and down for box B.

[[visual:twin-boxes-dry-run]]

Box A pushes code 5 up to 2 and codes 3 and 8 up to 1. Box B brings 3 down to -1, 8 down to 0 and 5 down to 1. The bad codes are 3 and 5, the smallest is 3, and the program prints `NO 3`.

**Time complexity:** O(n + m) on average for route 1: 1 map update per sweet, and 1 walk over at most `n + m` keys. Route 2 is O((n + m) log(n + m)) for the 2 sorts. For `n + m = 10^5`, both are a tiny fraction of the `10^10` steps of the brute force.

**Space complexity:** O(n + m) for the map, or for the 2 sorted arrays.

Interesting observations:

- **"Order does not matter" means multiset.** Compare counts, or compare sorted copies.
- **1 signed table replaces 2 tables.** `+1` and `-1` leave 0 exactly where the counts match.
- **A set is the wrong tool when copies matter.**
- **A hash map has no order;** the smallest bad key needs a full walk.
- **Different lengths prove "not twins" but not the answer.** We still need the smallest bad code.

How we tested it:

- The brute force, which counts every code again, checked every small test.
- Boxes with the same kinds of sweets but different counts catch the set comparison.
- Boxes where a large bad code comes first in box A, and the smallest bad code later, catch "first difference found".
- Boxes where the smaller one, after sorting, matches the start of the larger one catch the forgotten length check.
- Codes up to `10^9` catch a small counting array.
- Boxes of `5 · 10^4` sweets each check the speed.

Common mistakes:

- Comparing sets of codes instead of counts.
- Printing the first bad code the map shows instead of the smallest.
- Stopping the sorted comparison at the shorter length.
- Printing only `NO` without the code.
- Indexing an array by a code up to `10^9`.

Related problems in this chapter: `least-frequent-badge` (1 frequency table and a minimum with a tie rule), `matching-letter-tiles-pairs` (comparing words by their letter counts) and `one-swap-to-sorted-shelf` (comparing a list with its sorted copy).

Interview follow-ups:

- **What if you must print every bad code, in increasing order?** Collect all keys with a value that is not 0, then sort that list. In the sorted route, keep walking with 2 pointers instead of stopping.
- **What if the codes are only from 1 to 1000?** A plain array of 1001 counts is simpler and faster, and walking it upward finds the smallest bad code first.
- **What if box B arrives as a stream and you cannot keep it?** Build the map from box A, then subtract each sweet of B as it arrives. The memory depends only on box A.
- **What if you only need YES or NO?** You can stop early when `n ≠ m`. Otherwise the same map works; or compare the 2 sorted lists with `==`.
- **What if 2 boxes are twins when each code's counts differ by at most 1?** Check `|diff[v]| ≤ 1` instead of `diff[v] == 0`, still in 1 pass.

**Revision card:** multiset equality → 1 hash map, `+1` for A, `-1` for B; twins iff every value is 0; else the smallest key with a value not 0, from a full walk; O(n + m). Or sort both and stop at the first difference, `min(a[k], b[k])`, or the next code of the longer box.

**When the order does not matter, compare counts, not positions and not sets: a signed count of 0 means "same", and anything else is a witness.**
