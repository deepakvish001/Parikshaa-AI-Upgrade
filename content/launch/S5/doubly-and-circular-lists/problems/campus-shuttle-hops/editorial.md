## Problem

**`n` stops sit on a ring road, given as a circular list by `next[p]`. An express ride starts at stop `a` and makes `t` halts, each `s` stops ahead of the last. For each ride, print the code of the stop of its last halt.**

```text
Input                    Output
5                        7
11 42 7 30 25            42
3 5 4 2 1                25
3
1 2 3
2 1 5
4 999999999 999999998
```

The ring is `1 → 3 → 4 → 2 → 5 → 1`. Ride 1 makes `2 · 3 = 6` hops from stop 1 and ends at stop 3 (code 7). Ride 2 makes 5 hops, one full round, and ends at stop 2 (code 42). Ride 3 makes almost `10^18` hops, but only the remainder after whole rounds matters: it ends at stop 5 (code 25).

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here two questions matter most: "is the ring in number order?" and "how big can a ride be?"

Let's break the statement into its **key parts**:

- The stops form **one circle**, and the order around the circle is given by `next`, **not** by the stop numbers.
- A ride is `t` halts of `s` stops each, so it moves `s · t` stops in total.
- Moving `n` stops on a circle of `n` stops brings you **back to the same stop**.
- We print the **code** of the last stop, not its number.
- There are up to `1.5 · 10^4` rides on the same circle.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<long long> findStops(int n, const vector<int>& code, const vector<int>& nxt,
                            const vector<array<long long, 3>>& queries) {
    // walk the circle once and remember the order
    // answer each ride with arithmetic
}
```

We don't know every line yet. But we know it gets the whole circle and all the rides, and returns one code per ride.

### Questions about the input

- Can `n` be 1? **Yes.** The only stop links to itself, and every ride ends there.
- Is `next` always one circle through all stops? **Yes**, the statement promises it.
- Can two stops have the same code? **No.** Codes are all different.
- How big are `s` and `t`? **Up to 10^9 each.**
- How many rides? **Up to 1.5 · 10^4.**

### Questions about the ride

- Does the ride count the start stop as a halt? **No.** Each halt is `s` stops **after** the previous one.
- How many stops does a ride move in total? **`s · t`**, up to `10^18`.
- Does it matter which way round the shuttle goes? **Yes.** Always along `next`.

### Questions about the output

- One line per ride? **Yes**, `q` lines in the order of the rides.
- The code or the stop number? **The code**, `code[p]`.
- Can the answer be the start stop? **Yes**, whenever `s · t` is a multiple of `n`.

> **Note:** "`s` and `t` fit in an `int`, so `s * t` is fine" is the trap of this problem. Each number fits; their product does not. Always ask about the biggest value your code **computes**, not only the biggest value it reads.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. We use the circle of the first sample, `1 → 3 → 4 → 2 → 5 → 1`.

```text
start 1, s = 2, t = 3:   1 -> 4 -> 5 -> 3          (halts at 4, 5, 3)
```

**Why this example?** It shows that a ride of `t` halts is just `s · t = 6` single steps along the circle: `1, 3, 4, 2, 5, 1, 3`. After 5 steps we are back at 1, so 6 steps is the same as 1 step.

```text
start 2, s = 1, t = 5:   2 -> 5 -> 1 -> 3 -> 4 -> 2
```

**Why this example?** Exactly one full round. The ride ends where it started. This is the "multiple of `n`" case: `5 mod 5 = 0`.

```text
start 3, s = 1, t = 1 on the circle 1 -> 3 -> 2 -> 1 (sample 2)
index order says: after 3 comes 1        (wrong)
next[] says:      after 3 comes 2        (right)
```

**Why this example?** It catches the most natural shortcut, "the stops go 1, 2, 3 in order". They don't. The circle is the links, not the numbers.

We will use the first sample for the hand run: it has a ride with a remainder, a ride of whole rounds, and a ride whose `s · t` overflows 32 bits.

Some observations:

- On a circle of `n` stops, moving `m` stops and moving `m mod n` stops end at the same place.
- `(s · t) mod n` equals `((s mod n) · (t mod n)) mod n`. After the reduction, both factors are below `3 · 10^4`, so the product is below `9 · 10^8`: it fits even in 32 bits.
- Every ride works on the **same** circle. Anything we learn about the circle once can serve all the rides.
- A stop's place on the circle (0, 1, 2, ... counted from stop 1) turns "walk `m` steps" into "add `m` to the place".

### Brute force

The most direct idea is to follow the shuttle exactly: `t` halts, `s` links each.

```python
p = a
for _ in range(t):
    for _ in range(s):
        p = nxt[p]
```

It is correct, and hopeless: one ride can be `10^18` steps. The first fix is the circle observation: walk only `(s · t) mod n` links.

```python
p = a
for _ in range((s * t) % n):
    p = nxt[p]
```

Now one ride costs at most `n - 1` steps. But there are `q` rides: up to `1.5 · 10^4 · 3 · 10^4 = 4.5 · 10^8` steps in total. That is too slow in Python and Java, and risky even in C++, because each step jumps to a random place in memory.

### Optimal

The rides all use the same circle, so let's **walk the circle once** and write down its order. Start at stop 1 and follow `next`. Because the list is circular, there is no `null` to stop at. We use the **stopping rule** of circular lists: stop when we are back where we started.

```python
order = []
p = 1
while True:
    pos[p] = len(order)
    order.append(p)
    p = nxt[p]
    if p == 1:
        break
```

This is a do-while: the body runs first for stop 1, and the check comes after the step. A plain `while p != 1` loop would stop before doing anything, because `p` starts at 1.

Now `order` is the circle laid out in a row, and `pos[p]` is the place of stop `p` in that row. A ride from `a` that moves `m` stops ends at

```text
order[(pos[a] + m) mod n]
```

with `m = ((s mod n) · (t mod n)) mod n`. Each ride is now O(1).

Let's run the first sample by hand. First the walk:

```text
p    pos[p]   order so far        next[p]
1    0        [1]                 3
3    1        [1, 3]              4
4    2        [1, 3, 4]           2
2    3        [1, 3, 4, 2]        5
5    4        [1, 3, 4, 2, 5]     1   back at 1: stop
```

Five stops, five places, and the loop ends exactly when the link points back to stop 1. Now the rides, with `codes` 11, 42, 7, 30, 25 for stops 1 to 5:

```text
ride                      s mod 5  t mod 5  m   pos[a]  place  stop  code
a=1 s=2 t=3               2        3        1   0       1      3     7
a=2 s=1 t=5               1        0        0   3       3      2     42
a=4 s=999999999 t=999999998  4     3        2   2       4      5     25
```

For ride 3, `999999999 mod 5 = 4` and `999999998 mod 5 = 3`, so `m = 12 mod 5 = 2`. Stop 4 is at place 2; place 4 is stop 5, code 25. The output `7, 42, 25` matches.

Let's also check sample 2, where the circle is `1 → 3 → 2 → 1`. The walk gives `order = [1, 3, 2]`, `pos[1] = 0`, `pos[3] = 1`, `pos[2] = 2`. Ride `3 1 1` moves 1: place `1 + 1 = 2`, stop 2, code 6. Ride `2 2 2` moves `4 mod 3 = 1`: place `(2 + 1) mod 3 = 0`, stop 1, code 5. The output `6, 5` matches.

A wrong turn worth seeing: "`s` and `t` are below `2^31`, so I'll keep them in `int`, and fix negative remainders with `+ n`".

```java
int moves = ((s * t) % n + n) % n;
```

In Java, `999999999 * 999999998` in `int` wraps around to some number between `-2^31` and `2^31 - 1`. Its remainder is the remainder of a **different** number. Here are the real numbers. The true product is `999999997000000002`, and its remainder modulo 5 is 2. The 32-bit product wraps to `-191651326`; Java's `%` gives `-1`, and the `+ n` fix turns it into 4. So the wrong code moves 4 places instead of 2: from place 2 it reaches place `(2 + 4) mod 5 = 1`, which is stop 3, and prints code 7 instead of 25. The `+ n` trick makes the number look valid, so there is no crash, just a wrong stop. **Lesson: reduce first (`s % n`, `t % n`), or multiply in 64 bits; never let a product wrap and then try to repair it.**

A second wrong turn: skipping the walk and using the index order, `stop = (a - 1 + m) mod n + 1`. It passes when the circle happens to be `1 → 2 → ... → n → 1`, and fails on almost every other circle, including both samples.

### Why the reduction is allowed

The step `(s · t) mod n = ((s mod n) · (t mod n)) mod n` is worth one line of proof, because the whole solution rests on it. Write `s = n · x + s'` and `t = n · y + t'`, where `s'` and `t'` are the remainders. Then

`s · t = n · (n · x · y + x · t' + y · s') + s' · t'`.

The first part is a multiple of `n`, so it does not change the remainder. What is left is `s' · t'`, and its remainder modulo `n` is the answer. The same argument shows that adding the start place, `pos[a]`, can be done before or after the reduction: `(pos[a] + m) mod n` is all we need.

Why do we care about doing it in this order? Because it keeps every number small. `s'` and `t'` are below `n ≤ 3 · 10^4`, so `s' · t'` is below `9 · 10^8`. No intermediate value is ever close to `2^31`. In Python this does not matter (its integers never overflow), but writing the same formula in every language keeps the code honest.

### How slow is "slow"?

It helps to put numbers on the three ideas, because they differ by huge factors:

- Follow every hop: up to `10^18` steps for **one** ride. Even at `10^9` steps per second, that is about 30 years.
- Walk `(s · t) mod n` steps per ride: at most `3 · 10^4` steps per ride, `4.5 · 10^8` for all rides. In C++ that may finish in about a second; in Python it takes minutes.
- Walk the circle once, then jump: `3 · 10^4` steps for the walk and a handful of operations per ride. Well under a millisecond of real work.

The middle idea is the one a careful learner usually writes first, and it is correct. The tests are designed so that it passes the small groups and is too slow on the large ones in the slower languages. The fix is not a cleverer walk but **no walk at all** per ride.

### Why the stopping rule works here

The statement promises that following `next` from stop 1 visits every stop once and returns to 1. So the walk makes exactly `n` steps, and the moment `p` becomes 1 again, every stop has its place. If the input could have a circle that does not pass through stop 1 (a "rho" shape, a tail into a loop), this loop would run forever; that is why the validator checks the promise. In your own code, when you are not sure, add a counter and stop after `n` steps.

> **Note:** The rule "stop when you are back at the start" needs the start to be **on** the circle. Stop 1 is, because every stop is.

### Singly or doubly?

This chapter is about doubly and circular lists, and this ring is circular but only singly linked: each stop knows the stop **after** it, not the one before. That is enough, because the shuttle only goes forward. The walk needs one link per step. If the problem also had rides going backwards, we would not need a `prev` array either: the recorded `order` already lets us step back by subtracting from the place. This is a pattern worth remembering. **Once you have laid a circle out in an array, the array can play both arrows**, `next` as `+ 1` and `prev` as `- 1`, both modulo `n`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the walk a do-while, so stop 1 is recorded before the check? Yes.
- Do we follow `next[p]`, never `p + 1`? Yes.
- Do we reduce `s` and `t` modulo `n` **before** multiplying? Yes. In C, C++ and Java we also keep them in 64-bit types, because they are read as `10^9`.
- Do we take the final place modulo `n`? Yes: `pos[a] + m` can be up to `2n - 2`.
- Do we print the **code** of the stop, not its number? Yes.
- Does `n = 1` work? The walk records stop 1 and stops; every `m` is 0; the answer is `code[1]`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the walk records the circle once, and then each ride is a single jump in the recorded order.

[[visual:shuttle-dry-run]]

### What is the time complexity?

The walk visits each stop once: `O(n)`. Each ride is a few `%` operations and one array read: `O(1)`. The time complexity is `O(n + q)`, about `4.5 · 10^4` simple steps, compared with up to `4.5 · 10^8` for the walk-per-ride brute force.

### What is the space complexity?

Two arrays of size `n`, `order` and `pos`: `O(n)`.

### Interesting observations

- This is the classic trade of a list for an array: a list is good for walking and changing; an array is good for jumping. When the circle never changes, one walk turns it into an array, and then every jump is O(1).
- The direction matters. If the shuttle went the other way, we would use `(pos[a] - m) mod n`, and in C++ and Java a negative remainder needs `+ n` (here that fix is correct, because the number did not overflow).
- We could start the walk at any stop, not only stop 1; the places would shift, but the differences, which are all we use, stay the same.

### Common mistakes

- Walking all `s · t` steps, or even `(s · t) mod n` steps per ride, when there are many rides.
- Multiplying `s · t` in 32 bits: it overflows long before `10^18`.
- Using the index order `1, 2, ..., n` instead of `next`.
- Writing the walk as `while (p != 1)` with `p = 1` at the start: the loop body never runs.
- Printing the stop number instead of its code.
- Forgetting the final `mod n` on `pos[a] + m`: the place can go past `n - 1` and read outside the array.

### Edge cases our tests check

`n = 1`, `n = 2`, `s` and `t` at `10^9`, rides that are whole rounds, a circle in index order and in reverse index order, products just above `2^31` and `2^32`, the largest and smallest codes as answers, and `1.5 · 10^4` rides on a circle of `3 · 10^4` stops.

### Interview follow-ups

- "Now stops can be closed (removed) between rides." The array is no longer valid after a removal. With few removals you can rebuild it; with many, you need a structure that supports "k-th alive element", such as a Fenwick tree over the places. The circular list alone gives O(1) removal but O(n) jumps.
- "Print every halt of a ride, not only the last." That is `t` lines per ride, so `t` must be small; each halt is `order[(pos[a] + i · s) mod n]`.
- "The shuttle goes the other way on Sundays." Use `(pos[a] - m + n) mod n`, or walk a `prev` array built from `next` in one pass.

- "Which stop is reached most often over all the rides?" Count the answers in an array of size `n` indexed by place; one pass at the end finds the largest count. Still `O(n + q)`.

**Reflection: a circular list has no end to stop at, so we stop at the start; and once a structure stops changing, walking it once to make an array turns every long walk into one index.**
