## Problem

**The gate scanner records `n` ticket numbers in order. Print the first ticket that is scanned a second time, judged by when that second scan happens. If no ticket comes back, print `NONE`.**

```
Input:
8
4410 9027 3315 9027 4410 7781 3315 4410

Output:
9027
```

9027 is scanned again at scan 4. 4410 comes back only at scan 5, and 3315 at scan 7. So 9027 is the first copy the guard sees.

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** "First" here means the first **second scan**, not the ticket whose first scan was earliest. In the sample, 4410 was scanned before 9027, but 9027 came back first.

Break the statement into parts:

- **Walk the scans in order**, from scan 1 to scan `n`.
- **At each scan, ask one question:** "Have I seen this number before?"
- **The first time the answer is yes, stop** and print that number.
- **If the walk ends with no yes, print `NONE`.**

The shape of the solution:

```
scans in order -> "seen before?" for each one -> the first yes, or NONE
```

### Questions about the input

- How many scans? **1 to 10^5.**
- How big is a ticket number? **1 to 10^18.** That is far past an `int`, which stops near 2.1 · 10^9. In C++ use `long long`, in Java `long`.
- Can a ticket appear 3 or more times? **Yes.** Only its second scan matters for us.

### Questions about the output

- One line: a ticket number, or the word `NONE`.

## Coming Up With The Solution

Let's work some examples by hand.

**Example 1:** 4410 9027 3315 9027 4410 7781 3315 4410 → `9027`.

**Why this example?** 4410 is scanned 3 times, more than any other ticket. A program that prints the most frequent ticket says 4410. But the guard meets the copy of 9027 first, at scan 4.

**Example 2:** 12 7 5 31 → `NONE`.

**Why this example?** Every number is new, so the walk ends with no repeat. The program must still print something: the word `NONE`.

**Example 3:** 1000000000000000000 25 999999999999999999 1000000000000000000 → `1000000000000000000`.

**Why this example?** The numbers have 18 and 19 digits. An `int` cannot hold them, and the 2 big numbers differ only in the last digit.

Observations:

- We need to remember every number scanned so far. A list remembers them, but checking a list means walking all of it.
- We never need the order of the old numbers, only "is `x` among them?". That is the exact question a hash set answers.
- The moment we find a repeat we can stop. Scans after it cannot change the answer.

### Brute force

For each scan `j`, look back at every earlier scan `i`. The first `j` that matches some earlier `i` gives the answer.

```
for j = 0 .. n-1:
    for i = 0 .. j-1:
        if a[i] == a[j]: print a[j] and stop
print NONE
```

This is correct, but slow. When no ticket repeats, it does about n² / 2 comparisons. For 10^5 scans that is 5 · 10^9 comparisons, and in C++ it takes about 2 seconds on our tests. The limit is 1 second.

### Optimal

Keep a hash set `seen`. For each scan, ask the set; if the number is not there, add it.

```
seen = empty set
for each t in order:
    if t is in seen: print t and stop
    add t to seen
print NONE
```

A hash set answers "is `t` in me?" in O(1) time on average. It turns the number into a slot with a hash function and looks only at that slot. In the worst case many numbers can land in one slot and a lookup becomes O(n). That needs carefully built inputs, and a later chapter shows how to defend against them. On normal data, the whole walk is O(n).

- **C++:** `unordered_set<long long> seen;`. Ask with `seen.count(t)`, which returns 0 or 1 and never adds anything. Then `seen.insert(t)`. Calling `seen.reserve(2 * n)` first saves the set from growing again and again.
- **Java:** `HashSet<Long> seen = new HashSet<>();` with `seen.contains(t)` and `seen.add(t)`. Each `long` is boxed into a `Long` object. That costs memory and time, but 10^5 objects is fine.

Now the tempting wrong turn. "The answer is the ticket that repeats", so a quick program counts every ticket with a map and prints the most frequent one. **But this gives the wrong answer!** In example 1 it prints 4410, because 4410 has 3 scans. The question is about time: which copy reaches the gate first. Counts cannot tell you that.

> **Note:** A count map forgets **when** things happened. If the question has the word "first" in it, walk the input in order and stop at the first event.

The second wrong turn is the type. A student writes `int t` for the ticket. In C++ the extra digits are cut off: only the low 32 bits stay. Then 7 and 4294967303 (that is 7 + 2^32) look like the same ticket, and the program reports a repeat that never happened. In Java, `Integer.parseInt` on a 19-digit number throws an exception.

> **Note:** Java's `StreamTokenizer` reads every number as a `double`. A `double` keeps about 15 to 16 exact digits, so 999999999999999999 and 10^18 can come out equal. For big `long` values, read the digits yourself.

JavaScript has the same problem. A `Number` is exact only up to 2^53, about 9 · 10^15. So our JavaScript keeps each ticket as a string. The input has no leading zeros, so 2 equal tickets are always the same text.

## Writing The Solution

Sanity checks first:

- Is the ticket a 64-bit type (`long long`, `long`)?
- Does the lookup come **before** the insert? If you insert first, every ticket finds itself.
- Does the program stop at the first repeat?
- Is `NONE` printed when the loop ends with no repeat?

[[code-tabs]]

C++ uses `unordered_set<long long>` with `count` and `insert`. Java reads each `long` digit by digit and uses `HashSet<Long>`. Python uses a `set` of `int`. JavaScript uses a `Set` of strings. C has no hash set in its library, so it builds a small one: a table of 2^19 slots with open addressing.

## Testing / Reflection

Let's run the code on the first sample. Watch `seen` grow by 1 ticket per scan until 9027 arrives a second time.

[[visual:first-repeat-dry-run]]

**Time complexity:** O(n) on average: each scan does 1 lookup and at most 1 insert, each O(1) on average. The brute force was O(n²).

**Space complexity:** O(n) for the set.

Interesting observations:

- **A set stores answers to "seen before?", nothing else.** No counts, no positions. That is all this problem needs.
- **Stopping early is free speed.** With a repeat at scan 4, we never read past scan 4.
- **The order of lookup and insert matters.** Ask first, then add.

Common mistakes:

- Printing the most frequent ticket instead of the first repeat.
- Keeping tickets in an `int`, or reading them through a `double`.
- Comparing every pair of scans: O(n²).

Related problems in this chapter: `distinct-visitor-count` (the same set, but you count what is in it at the end) and `duplicate-within-k` (a repeat counts only when the 2 scans are close).

Interview follow-ups:

- **What if we want the ticket whose first scan is earliest among all repeated tickets?** Then one walk is not enough. First count every ticket with a map, then walk again and print the first ticket whose count is at least 2. In example 1 that gives 4410.
- **What if memory is tight?** Sort a copy of (number, position) pairs. Equal numbers become neighbours, and for each number the second position is the time of its repeat. Take the smallest. That is O(n log n) with no hash set.

**Revision card:** first repeat: walk in order, `if (seen.count(t))` stop, else `seen.insert(t)`. 64-bit tickets (`long long`, `long`, strings in JS). Most frequent is a different question (WA); comparing all pairs is O(n²) (TLE); `int` cuts the number (WA).

**Ask the set first, add second, and stop at the first yes.**
