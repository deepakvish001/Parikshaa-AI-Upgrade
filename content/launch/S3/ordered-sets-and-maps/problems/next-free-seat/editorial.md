## Problem

**A hall has seats 1 to `n` in a row, all free at the start. `q` people come one by one, and each wants seat `s`. Give each person the smallest free seat that is `≥ s`, mark it taken, and print it, or print `NONE` if every seat from `s` to `n` is taken.**

```
Input:
5 6
2 2 5 4 3 1

Output:
2
3
5
4
NONE
1
```

The 2nd person also wants seat 2, but it is gone, so they move right to seat 3. The 5th person wants seat 3, and seats 3, 4 and 5 are all taken.

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** A person only moves **right**, towards bigger seat numbers. A free seat on the left of `s` does not help them. That is why the 5th person gets `NONE` even though seat 1 is still free.

Break the statement into parts:

- **The free seats** start as 1, 2, …, n. Seats are taken and never given back.
- **Each request** asks for the smallest free seat that is at least `s`: the ceiling of `s` among the free seats.
- **Taking a seat** removes it, so the next request cannot get it again.

The shape of the solution:

```
free seats in a sorted set -> ceiling(s) -> print it and erase it
```

### Questions about the input

- How many seats and requests? **1 to 10^5 each.**
- What is `s`? **A seat number from 1 to n.**
- Can there be more requests than seats? **Yes.** Once the hall is full, every request prints `NONE`.

### Questions about the output

- One line per request, in order: a seat number, or the word `NONE`.

## Coming Up With The Solution

Let's seat some people by hand.

**Example 1:** the sample above → `2 3 5 4 NONE 1`.

**Why this example?** It has a request that must move right (the 2nd), a request that gets its own seat after a bigger seat went (the 4th), a `NONE` while the hall still has a free seat on the left (the 5th), and a late request for the far left (the 6th).

**Example 2:** 1 seat, 2 requests for seat 1 → `1`, `NONE`.

**Why this example?** The smallest hall. The 2nd request proves the seat was really taken.

**Example 3:** 3 seats, requests `3 2 1` → `3`, `2`, `1`.

**Why this example?** Nobody has to move. A program that walks right is fast here, which hides its slowness.

Observations:

- We need 2 operations on the free seats: "find the smallest one `≥ s`" and "remove it". A sorted set does both in O(log n).
- A plain array of taken flags can remove in O(1), but finding the next free seat means walking.

### Brute force

Keep a `taken` flag per seat. For each request, start at `s` and walk right while the seat is taken.

```
for each request s:
    seat = s
    while seat <= n and taken[seat]: seat += 1
    if seat > n: print NONE
    else: taken[seat] = true; print seat
```

This is correct, but think of the worst case: every request wants seat 1. The k-th person walks over k − 1 taken seats, so the total is 0 + 1 + … + (n − 1), about n² / 2 = 5 · 10^9 steps for n = 10^5. In C++ that took about 3.5 seconds when we tried it, against a limit of 1 second.

### Optimal

Keep the free seats in an ordered set. For each request, ask for the ceiling of `s`, then erase it.

```
free = ordered set {1, 2, ..., n}
for each request s:
    it = the smallest element >= s in free
    if there is none: print NONE
    else: print it; erase it from free
```

Each request costs O(log n), so all of them cost O(q log n). Building the set costs O(n).

- **C++:** `set<int> freeSeats;`. `freeSeats.lower_bound(s)` is the first free seat `≥ s`, which is exactly the ceiling. If it equals `end()`, there is none. `freeSeats.erase(it)` removes that seat in O(1) amortised, because we already hold the iterator. Insert 1 to n with the hint `freeSeats.end()`: sorted input then builds the tree in O(n).
- **Java:** `TreeSet<Integer> freeSeats`. `freeSeats.ceiling(s)` returns the seat or `null`. Keep it in an `Integer`, check for `null`, then call `freeSeats.remove(seat)`.

Now the tempting wrong turn. A student finds the seat with `ceiling(s)`, prints it, and forgets the second step. **But this gives the wrong answer!** Without `remove`, seat 2 stays in the set, so the 2nd person in example 1 also gets seat 2. Every later answer can then be a seat that is already taken.

> **Note:** "Find" and "take" are 2 separate calls on a set. `lower_bound` and `ceiling` only look; they never change the set. Only `erase` and `remove` take the seat away.

Let's check the optimal steps on example 1. The free set starts as {1, 2, 3, 4, 5}.

- `s = 2`: the ceiling is 2. Print 2; the set is {1, 3, 4, 5}.
- `s = 2`: the ceiling is 3. Print 3; the set is {1, 4, 5}.
- `s = 5`: print 5; the set is {1, 4}.
- `s = 4`: print 4; the set is {1}.
- `s = 3`: nothing in {1} is `≥ 3`. Print `NONE`.
- `s = 1`: print 1; the set is empty.

> **Note:** Erase through the iterator you already have, `freeSeats.erase(it)`, rather than `freeSeats.erase(seat)`. Both are correct, but erasing by value searches the tree a second time.

## Writing The Solution

Sanity checks first:

- Is every seat given out at most 1 time?
- Does a request move only to the right?
- Does a full hall, or a full right side, print `NONE` without a crash?

[[code-tabs]]

C++ uses `set<int>` with `lower_bound` and `erase(it)`. Java uses `TreeSet<Integer>` with `ceiling`, a `null` check and `remove`. Python, JavaScript and C have no sorted set. They use a fact of this problem: seats are taken and never given back. So `jump[x]` stays `x` while seat `x` is free, and a taken seat points further right. Following the jumps from `s` reaches the smallest free seat `≥ s`, and seat n + 1 means `NONE`. Each search shortens the path it walked (path compression), so the chains stay short.

## Testing / Reflection

Let's run the code on the first sample. Watch the jumps grow as seats are taken.

[[visual:next-seat-dry-run]]

**Time complexity:** O(n + q log n) with the set: O(n) to build it, then 1 ceiling and 1 erase per request. The brute force walk was O(n · q) in the worst case.

**Space complexity:** O(n) for the free seats.

Interesting observations:

- **Store what you search for.** We keep the free seats, not the taken ones, because the question is about the next free seat.
- **lower_bound is the ceiling.** In C++ the smallest element `≥ s` needs no step back, unlike the floor.
- **A quick sample can hide a slow program.** Example 3 runs fast with the walk; only the test where everyone wants seat 1 shows the n² / 2 cost.

Common mistakes:

- Finding the seat but not erasing it, so 2 people share it.
- Walking seat by seat from `s`, which is too slow when many people want the same area.
- Using a Java `ceiling` result as an `int` before checking for `null`.

Related problems in this chapter: `floor-price-lookup` (the floor instead of the ceiling, on a set that never changes) and `booking-conflict-check` (neighbours in a sorted set decide whether a new booking fits).

Interview follow-ups:

- **What if people can also leave, so a seat becomes free again?** Insert it back into the set. The jump array no longer works, because it cannot point left again, but the set handles it in O(log n).
- **What if a person takes the nearest free seat on either side?** Look at `lower_bound(s)` and the element just before it, and pick the closer one.

**Revision card:** smallest free seat `≥ s`, then take it: C++ `it = freeSeats.lower_bound(s)` and `erase(it)`, Java `ceiling(s)` with a `null` check and `remove`. O(n + q log n). A walk from `s` is O(n · q) (TLE); forgetting the erase gives a seat 2 times (WA).

**Find with lower_bound or ceiling, then erase: a seat given out must leave the set.**
