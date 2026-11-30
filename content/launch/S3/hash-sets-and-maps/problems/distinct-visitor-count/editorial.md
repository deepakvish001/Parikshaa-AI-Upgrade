## Problem

**The library's entry log has `n` member card ids, one for every time someone walked in. Print how many different members came.**

```
Input:
9
503 117 503 862 117 117 940 862 503

Output:
4
```

The log has 9 entries, but only 4 different ids: 503, 117, 862 and 940. Each member counts once, however often they came in.

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** "Different members" means "different ids". It does not mean "members who came only once". Member 503 came 3 times and still counts as 1 member.

Break the statement into parts:

- **Read the ids** in the order they were logged.
- **Keep each id once**, however many times it appears.
- **Print how many ids you kept.**

The shape of the solution:

```
log of ids -> a set that keeps each id once -> the size of the set
```

### Questions about the input

- How many entries? **1 to 10^5.**
- How big is an id? **1 to 10^9.** That fits in an `int`, which goes up to about 2.1 · 10^9.
- Are the ids in any order? **No.** They are in the order people walked in.

### Questions about the output

- One integer: the number of different ids. It is at least 1, because the log has at least 1 entry.

## Coming Up With The Solution

Let's count some logs by hand.

**Example 1:** 503 117 503 862 117 117 940 862 503 → `4`.

**Why this example?** The same ids come back far apart, not next to each other. Any idea that only looks at neighbours will miss that 503 at the start and 503 at the end are the same member.

**Example 2:** 42 → `1`.

**Why this example?** The smallest log: 1 entry, 1 member.

**Example 3:** 1000000000 1000000000 1000000000 7 7 1000000000 → `2`.

**Why this example?** Ids at the top of the range, and no id comes only once. Member 1000000000 shows up in 2 separate runs, and it is still 1 member.

Observations:

- We need to answer "have I counted this id already?" for every entry.
- The order of the entries does not matter for the answer. Shuffle the log and the count stays the same.
- A container that refuses to store a value 2 times gives the answer as its size. That is exactly a set.

### Brute force

For each position `i`, check every earlier position `j`. If no earlier position has the same id, this is the first visit of a new member, so count it.

```
count = 0
for i = 0 .. n-1:
    if no j < i has a[j] == a[i]: count = count + 1
print count
```

This is correct. But when all ids are different, it does about n² / 2 comparisons: 5 · 10^9 for 10^5 entries. That is far too slow.

### Optimal

Put every id into a hash set and print its size.

```
seen = empty set
for each id v: add v to seen
print size of seen
```

Adding to a hash set and looking up in it are O(1) on average. The set hashes the id to a slot and checks only that slot. If the id is already there, nothing changes. In the worst case many ids land in one slot and an operation costs O(n), but that needs a specially built input. A later chapter deals with those. On normal data the whole program is O(n).

- **C++:** `unordered_set<int> seen;` then `seen.insert(v)` for each id and print `seen.size()`. `insert` on an id that is already there does nothing. Our code also uses `seen.count(v)` to tell new ids from repeats; `count` only reads and never adds.
- **Java:** `HashSet<Integer> seen = new HashSet<>();` with `seen.add(v)` and `seen.size()`. Each `int` is boxed into an `Integer` object. That costs some memory and time, but 10^5 ids is no problem.

Now the tempting wrong turn. "A new member starts wherever the id changes", so a quick program counts the places where `a[i] != a[i - 1]`, plus 1. **But this gives the wrong answer!** That idea only works when equal ids sit next to each other, which is true after a sort. On example 1 the id changes 7 times, so it prints 8 instead of 4.

> **Note:** "Count the changes" is a correct method for a **sorted** list. It is how our C solution works: C has no hash set in its library, so it sorts the ids first in O(n log n) and then counts the changes.

The second wrong turn is about the container. In Python, a student writes `seen = []` and checks `if v not in seen`. The answer is right, but `in` on a list walks the whole list. With 10^5 different ids that is about 5 · 10^9 steps. Changing `[]` to `set()` makes each check O(1) on average.

> **Note:** Before you write `x in container`, ask what that costs. For a list it is O(n). For a hash set it is O(1) on average.

A third mix-up is reading "different" as "came only once". Counting the ids whose count is exactly 1 gives 1 on example 1 (only 940) and 0 on example 3.

## Writing The Solution

Sanity checks first:

- Is each id counted once, however many times it appears?
- Is the container a hash set, not a list?
- Does a log with 1 entry print 1?

[[code-tabs]]

C++ uses `unordered_set<int>` with `count` and `insert`, then prints the size. Java uses `HashSet<Integer>`. Python uses a `set`. JavaScript uses a `Set` of numbers, which is exact here because ids are at most 10^9. C sorts with `qsort` and counts the changes.

## Testing / Reflection

Let's run the code on the first sample. Watch the set grow only when an id is new, and stay the same when an id comes back.

[[visual:distinct-visitors-dry-run]]

**Time complexity:** O(n) on average: 1 set operation per entry. The brute force was O(n²); the sort in C is O(n log n).

**Space complexity:** O(d), where `d` is the number of different ids, at most `n`.

Interesting observations:

- **The answer does not depend on the order of the log.** That is a hint that a set, which has no order, is enough.
- **A set's size is a count you get for free.** You never need a separate counter.
- **Sorting is the other road to the same answer.** It is slower by a log factor but needs no hashing.

Common mistakes:

- Counting changes between neighbours without sorting.
- Using a list and `in`, which is O(n) per check.
- Counting only the ids that appear once.

Related problems in this chapter: `first-repeat-ticket` (the same set, but you stop at the first id that is already in it) and `frequency-of-frequencies` (a map that counts how often each id comes).

Interview follow-ups:

- **What if the ids were at most 10^6?** Then a plain array `bool visited[1000001]` works: no hashing at all, and every check is O(1) in the worst case too.
- **What if the log were too big to keep in memory?** An exact answer needs to remember every different id. If an estimate is enough, there are sketches that use a few kilobytes and are off by about 2 percent.

**Revision card:** count different ids: put each id into `unordered_set<int>` / `HashSet<Integer>` and print the size. O(n) average. Counting changes without a sort (WA), a list with `in` (TLE), and counting ids that came once (WA) all fail.

**A set keeps each id once, so its size is the answer.**
