## Problem

**Given a gate log of `n` badge numbers `b[1..n]`, each up to `10^9` and with repeats, find the badge that appears the fewest times and print it with its count. On a tie, print the smaller badge number.**

```
Input:
7
500 20 500 9000 20 500 9000

Output:
20 2
```

Badge 500 appears 3 times, badge 20 appears 2 times, and badge 9000 also appears 2 times. The fewest is 2. Two badges share it, 20 and 9000, so the smaller number, 20, wins. We print the badge and its count: `20 2`.

This is a timed checkpoint problem, and the file starts empty. There is no `solve()` waiting for you and no reading code. You write the whole program: read the input, solve, print. That is exactly what a contest gives you, so let's treat it like one.

## Understand The Problem

Before any code, let's pin down what is being counted and what is being compared.

The log is a list of scans. Every scan is one badge number. The same badge can be scanned many times, once for every walk through the gate. So the list has repeats, and **the count of a badge is the number of places in the list where it appears**.

We only care about badges that appear at least once. A volunteer who never came through the gate has no scan, so their badge is not in the log, and it is not a candidate. That matters: the answer can never have the count 0. The smallest possible count is 1.

Among all badges in the log, we want the one with the **smallest count**. If several badges share that smallest count, the tie goes to the **smallest badge number**. Notice what the tie rule does not say: it does not say "the badge seen first", and it does not say "the badge seen last". It talks about the number printed on the badge.

The shape of the program, before we know how to do each part:

```
read n and the n badges -> count every badge -> pick the smallest count (smaller badge on a tie) -> print badge and count
```

> **Note:** When a problem says "on a tie, print the smallest", the tie rule is about the **value**, not about the position in the input. Read the rule twice and write down which one it is before you choose a data structure, because some structures keep the input order and some do not.

### Questions about the input

- How many scans? **From 1 to 10^5.**
- How big is a badge number? **From 1 to 10^9.** That is the key fact of this problem, and we come back to it below.
- Can badges repeat? **Yes, that is the whole point.** A badge can appear up to `n` times.
- Are the scans sorted? **No.** They are in the order the volunteers walked through.

### Questions about the output

- Is there always an answer? **Yes.** `n ≥ 1`, so at least 1 badge is in the log.
- Can the count be larger than 1? **Yes.** If every badge appears at least twice, the answer has a count of 2 or more. In the third sample the only badge appears 4 times, so the answer is `42 4`.
- Can 2 different outputs both be right? **No.** The tie rule fixes the badge.
- Does the count fit in an `int`? **Yes.** It is at most `10^5`. The badge numbers also fit in a 32-bit `int`, since `10^9 < 2^31 - 1`.

These short answers already tell us a lot. Nothing here needs 64-bit numbers. The hard part is not the size of the arithmetic but the size of the **values we have to look up**.

## Coming Up With The Solution

This is a revision checkpoint, so the statement does not tell you which tool to use. Let's read it like a detective and list the clues first.

- **"how many times it appears"**: we need a **count per value**. Whenever a problem asks how often each value occurs, the tool is a **frequency table**.
- **"as large as `10^9`"**: the values are big. A frequency **array** `cnt[value]` would need `10^9` boxes, about 4 GB of memory. So the table cannot be an array indexed by the value. It must be a **hash map** from value to count, which only stores the values that really appear.
- **"the fewest times"** and **"the smallest badge number"**: after counting, we look for a **minimum with a tie-break**. That is a single pass over the table with a careful comparison.
- **`n ≤ 10^5`**: an O(n) or O(n log n) solution is easy; an O(n^2) one may be too slow when most badges are different.

So the clues point to: **hash map of counts, then a minimum with a tie-break**. There is also a second route, **sort first**, which we will meet as an alternative. Let's not jump there yet. Let's work out some cases by hand.

**Example 1:** `500 20 500 9000 20 500 9000` → `20 2`.

**Why this example?** It has a tie at the smallest count. Badge 20 and badge 9000 both appear twice. It checks that we compare badge numbers on a tie, and it is small enough to count in your head.

**Example 2:** `1000000000 7 7 1000000000 3` → `3 1`.

**Why this example?** It has a badge equal to `10^9`, the largest allowed. A program that counts in an array of size `10^6` writes far outside that array here. It also shows that the rarest badge can be the last one in the log.

**Example 3:** `42 42 42 42` → `42 4`.

**Why this example?** There is only 1 distinct badge. The answer's count is `n`, not 1. A program that assumes "some badge appears once" or that starts the best count at a small number fails here.

Let's count Example 1 by hand, from index 0, the way a program would. We keep a small table and update it after every scan:

- Scan 1 is 500. Table: `500 -> 1`.
- Scan 2 is 20. Table: `500 -> 1, 20 -> 1`.
- Scan 3 is 500. Table: `500 -> 2, 20 -> 1`.
- Scan 4 is 9000. Table: `500 -> 2, 20 -> 1, 9000 -> 1`.
- Scan 5 is 20. Table: `500 -> 2, 20 -> 2, 9000 -> 1`.
- Scan 6 is 500. Table: `500 -> 3, 20 -> 2, 9000 -> 1`.
- Scan 7 is 9000. Table: `500 -> 3, 20 -> 2, 9000 -> 2`.

Now we walk over the 3 entries and keep the best. 500 with 3 is the best so far. 20 with 2 has a smaller count, so it becomes the best. 9000 with 2 has the same count, but `9000 > 20`, so it does not replace 20. The answer is `20 2`.

Observations:

- **Counting and choosing are 2 separate steps.** We cannot pick the rarest badge while the counts are still growing, because a badge that looks rare after 3 scans can appear again later.
- **The table only needs the badges that appear.** At most `n` different badges exist, so the table has at most `10^5` entries, even though badge numbers go up to `10^9`.
- **The tie rule needs both numbers in the comparison:** the count first, then the badge.

### Brute force

The plainest idea needs no table at all. For every different badge, walk the whole log again and count how often it appears.

```
best = none
for every different badge v, in increasing order:
    c = 0
    for every scan x in the log:
        if x == v: c = c + 1
    if best is none or c < bestCount:
        best = v, bestCount = c
print best, bestCount
```

Going through the badges in increasing order and replacing only on a strictly smaller count gives the smaller badge on every tie for free.

It is correct, but how slow is it? With `d` different badges it does `d` walks of `n` steps, so `n · d` comparisons. In the worst case every badge is different, `d = n = 10^5`, and that is **10^10 comparisons**. That is far beyond what 1 second allows. On the small tests it is a fine checker, and it is our `brute.py`.

> **Note:** "For every value, count it again" is the slow pattern behind many timeouts. The fix is always the same: walk the input **once** and update a count as you go. That turns `n · d` into `n`.

### Optimal

The fix is a frequency table. Since badge numbers are too big for an array index, we use a **hash map**: a structure that stores pairs `badge -> count` and finds, adds or updates a pair in O(1) on average, whatever the size of the key.

1. Walk the log once. For each scanned badge `b`, add 1 to `seen[b]`. If `b` is new, its count starts at 0, so it becomes 1.
2. Walk the map once. Keep `best` and `bestCount`. A pair `(b, c)` replaces the best when `c < bestCount`, or when `c == bestCount` and `b < best`.
3. Print `best` and `bestCount`.

What should `bestCount` start at? It must be larger than any real count, so that the first pair always replaces it. A count is at most `n`, so `n + 1` works. (`INT_MAX` also works.) Starting at 0 would be a bug: no count is smaller than 0, so the best would never change.

Now the wrong turn that catches many people. In step 2 it is tempting to write only `if (c < bestCount)`. In Example 1 that even gives the right answer, because 20 happens to come before 9000 in the walk. **But this gives the wrong answer!** Take the log `3000 2000 1000 1000 2000 3000`. All 3 badges appear twice. In Python, a `dict` remembers the order in which keys were first added, so the walk meets 3000 first and keeps it, and the program prints `3000 2`. The right answer is `1000 2`. In C++ and Java the order of an `unordered_map` or `HashMap` is not even predictable, so a program that relies on it may pass on one machine and fail on another. The lesson: **a hash map has no useful order. If the tie rule needs an order, write it into the comparison.**

**Why is it correct?** After step 1, `seen[b]` is exactly the number of scans equal to `b`, for every badge `b` in the log, and the map has no other keys. Step 2 looks at every pair once. The comparison orders pairs first by count, then by badge, and keeps the smallest pair seen so far. So after the walk, `best` is the smallest badge among those with the smallest count. That is the definition of the answer.

There is a second good route: **sort first**. Sort the badges. Equal badges then sit next to each other in runs, and the length of each run is that badge's count. Walk the runs from left to right; since they come in increasing badge order, replacing only on a strictly smaller count keeps the smaller badge on a tie. This takes O(n log n) and needs no hash map, which is why our C solution uses it. Its classic bug is the **last run**: if you close a run only when a different badge follows it, the run at the end of the array is never compared. In `10 20 10 20 30 30 20 10`, sorted to `10 10 10 20 20 20 30 30`, the rarest badge is 30, the very last run, and the buggy loop prints `10 3`.

The third trap is the one the clue about `10^9` warned us about. An earlier chapter counted values with an array, `cnt[value]++`, and that worked because the values were small, up to 1000 or `10^5`. Here an array of `10^9 + 1` ints is 4 GB. A smaller array, say of `10^6 + 1` boxes, compiles and passes tiny tests, but on the badge 1000000000 it writes far outside the array. In C++ that is undefined behaviour and usually a crash. **Check the range of the values before you use them as an index.**

**C++: count with `unordered_map`, then pick with a 2-part comparison.**

```cpp
unordered_map<int, int> seen;
seen.reserve(2 * n);
for (int i = 0; i < n; i++) seen[badges[i]]++;
int best = 0, bestCount = n + 1;
for (auto& [b, c] : seen) {
    if (c < bestCount || (c == bestCount && b < best)) {
        best = b;
        bestCount = c;
    }
}
cout << best << " " << bestCount << "\n";
```

`seen[b]++` creates the entry with the value 0 the first time `b` is used, then adds 1. `reserve(2 * n)` makes room for every badge up front, so the map does not have to grow again and again while we fill it.

**Java: the same with `HashMap` and `merge`.**

```java
HashMap<Integer, Integer> seen = new HashMap<>(2 * n);
for (int i = 0; i < n; i++) seen.merge(badges[i], 1, Integer::sum);
int best = 0, bestCount = n + 1;
for (Map.Entry<Integer, Integer> e : seen.entrySet()) {
    int b = e.getKey(), c = e.getValue();
    if (c < bestCount || (c == bestCount && b < best)) {
        best = b;
        bestCount = c;
    }
}
System.out.println(best + " " + bestCount);
```

`merge(b, 1, Integer::sum)` puts 1 for a new badge, and adds 1 to the old count otherwise. We copy the key and the value into plain `int` variables before comparing. Comparing two `Integer` objects with `==` compares references, not numbers, and goes wrong for values above 127.

## Writing The Solution

The file is blank, so the program is all yours. Sanity checks before you submit:

- Do you read `n` first, then exactly `n` badges?
- Does the table use a hash map (or sorting), not an array indexed by a badge up to `10^9`?
- Does every badge get its count from 1 pass over the log?
- Does `bestCount` start above every real count, such as `n + 1`?
- Does the comparison use the count first and the badge number second?
- In the sorted version, is the last run compared too?
- Do you print 2 numbers on 1 line: the badge, then the count?

[[code-tabs]]

The Python, C++, Java and JavaScript programs count with a hash map (`dict`, `unordered_map`, `HashMap`, `Map`) and then walk it once with the 2-part comparison. The C program sorts with `qsort` and walks the runs, because C has no built-in hash map. All of them read the input fast: Java uses the `In` reader with `BufferedReader`, since `10^5` numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the program on Example 1 and watch the table fill up and the best change.

[[visual:badge-count-dry-run]]

The 7 scans build the table `500 -> 3, 20 -> 2, 9000 -> 2`. Then the walk makes 500 the best, replaces it with 20, and leaves 20 in place when 9000 only ties. The program prints `20 2`.

**Time complexity:** O(n) on average. The first pass does `n` map updates, each O(1) on average, and the second pass looks at each of at most `n` entries once. For `n = 10^5` that is about `2 · 10^5` operations, against `10^10` for the brute force. The sorted version is O(n log n), about `1.7 · 10^6` comparisons, also fast.

**Space complexity:** O(d), where `d ≤ n` is the number of different badges. The map stores 1 entry per different badge, never `10^9` boxes.

Interesting observations:

- **The range of the values chooses the container.** Values up to `10^5`: an array works. Values up to `10^9`: use a hash map, or sort.
- **Count first, choose later.** A choice made during the counting pass can be overturned by a later scan.
- **A tie rule belongs in the comparison**, not in the iteration order of a container.
- **The minimum starts above every real value:** here `n + 1`, since no badge appears more than `n` times.
- **Sorting is a frequency table in disguise:** runs of equal values have the lengths of their counts.

How we tested it:

- The brute force, which counts every badge again, checked every small test.
- Logs with badges above `10^6`, up to `10^9`, catch a counting array that is too small.
- Logs where several rare badges tie and the largest of them is seen first catch a tie decided by input order.
- Logs where the largest badge is the only rarest one catch a sorted loop that forgets the last run.
- Logs where every badge is the same give the count `n`; logs where every badge is different give the count 1.
- Logs of `10^5` scans check the speed.

Common mistakes:

- Indexing an array by a badge number up to `10^9`.
- Breaking a tie by the order of the map or the input instead of by the badge number.
- Starting `bestCount` at 0, so it never changes.
- In the sorted version, not comparing the last run.
- Picking the rarest badge during the counting pass.
- Comparing `Integer` objects with `==` in Java.

Related problems in this chapter: `same-sweets-two-boxes` (2 frequency tables compared value by value), `one-swap-to-sorted-shelf` (a sorted copy as the key tool) and `matching-letter-tiles-pairs` (counting signatures in a map).

Interview follow-ups:

- **What if you must print every badge with the smallest count, in increasing order?** Do the same 2 passes to find the smallest count, then a third pass collects the badges with that count, and a sort of that short list orders them.
- **What if the log is a stream too large to keep in memory?** Keep only the map, not the list. Its size depends on the number of different badges, not on the number of scans.
- **What if the badges were in the range 1 to 1000?** Then a plain array `cnt[1001]` is simpler and faster than a hash map, and walking it from 1 upward gives the smaller badge on ties automatically.
- **What if you need the rarest badge after every scan?** The counts change all the time, so you would keep a structure ordered by `(count, badge)`, such as a `set` of pairs, and update it on every scan.
- **What if someone sends inputs designed to make your hash map slow?** In C++ you can use a custom hash with a random seed, or switch to the sorting route, which has no bad inputs.

**Revision card:** values up to `10^9` → hash map `value -> count`, 1 pass; then 1 walk with `c < bestCount || (c == bestCount && b < best)`, `bestCount` starting at `n + 1`; O(n). Or sort and count runs, including the last run.

**When the values are too big to be an index, let a hash map do the counting, and let the comparison, not the container, decide the tie.**
