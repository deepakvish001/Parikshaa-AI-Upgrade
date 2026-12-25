## Problem

**After every introduction, count the greetings owed between students of one circle but different hostels.**

```text
Input       Output
5 4         0
4 4 9 4 7   2
1 2         6
3 4         14
1 3
5 1
```

The totals are 0, 2, 6 and 14. Only pairs that cross a hostel border count, and each of them counts twice.

## Understand The Problem

- A circle is a connected group built by the introductions so far.
- Two students from different hostels in one circle owe 2 greetings.
- A repeated introduction, direct or not, changes nothing.

> **Note:** The total can pass 2^31 − 1, so use a 64-bit number.

## Coming Up With The Solution

### Example 1: two mixed circles

Circle A has 3 students from hostels 1, 1, 2. Circle B has 2 students from hostels 2, 3. Joining them gives 3 · 2 = 6 new pairs. Hostel 1 is only in A. Hostel 2 has 1 student on each side, so 1 pair is inside one hostel. New cross pairs: 5, so 10 new greetings.

**Why this example?** The shared hostel here is not the hostel of everybody, so you must look at every hostel the two sides share.

### Brute force

After each introduction, search all circles again and count. That is about m · n steps, billions at the limits.

### Optimal

Use union-find. Each circle keeps a map from hostel to number of members. When circles x and y join, all size(x) · size(y) pairs are new. Subtract the same-hostel ones: for every hostel in the smaller map, multiply its count with the count of that hostel in the larger map. Add the smaller map into the larger one. An entry is moved only into a map at least as large, so the number of distinct hostels around it at least doubles when it has to move for a new one, and the total work stays near n log n. Print twice the running number of pairs.

## Writing The Solution

Read the input, call `greetingCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:canteen-introductions-cross-ho-run]]

The time complexity is O((n + m) log n) expected and the extra space is O(n).

Common mistake: pouring one circle into the other without comparing sizes. A new student meeting a huge circle then copies the whole circle, again and again.

**When groups merge and you need counts by type, always walk the smaller side.**
