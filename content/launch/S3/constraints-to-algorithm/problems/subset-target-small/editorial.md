## Problem

**There are `n` unpaid invoices with amounts `a_1, …, a_n`. Print YES if some non-empty set of them adds up to exactly `T`, and NO otherwise.**

```
Input:
4 10
6 5 5 2

Output:
YES
```

The 2 invoices of 5 paise add up to 10, so the payment of 10 could pay exactly those 2. It does not matter that other sets fail. One matching set is enough for YES.

## Understand The Problem

Let's not jump to a solution. Let's read the limits first. In this problem they almost hand us the method.

> **Note:** In an interview, a limit like "n ≤ 20" is a strong hint. Say it out loud: "n is tiny, so trying all 2^n subsets is about 10^6 cases, which is fine." Then the interviewer knows you read the limits, and you can talk about the details.

Break the statement into parts:

- **Some non-empty set of invoices.** We may pick any group of invoices, from 1 invoice up to all of them. The order does not matter.
- **Each invoice at most once.** We can't pick the same invoice twice. Two invoices with the same amount are still 2 separate invoices, and we may pick both.
- **Adds up to exactly T.** Not at most T. The total must be equal to T.
- **YES or NO.** We don't need to say which invoices. We only need to know whether a matching set exists.

The shape of the solution, before we know it:

```
can_pay(a, T) -> "YES" if some non-empty subset of a has total T, else "NO"
```

### Questions about the input

- How many invoices? **From 1 to 20.** This is the key number.
- How big is one amount? **From 1 to 10^9.** One amount fits in a 32-bit `int`, which reaches about 2.1 · 10^9.
- How big is T? **From 1 to 2 · 10^10.** That does not fit in an `int`. It needs a 64-bit type: `long long` in C++ and `long` in Java.
- Can amounts repeat? **Yes.** The first sample has 2 invoices of 5.

### Questions about the output

- What if 2 different sets both work? **Still just YES.** We print 1 word.
- Can the empty set count? **No.** It has total 0, and T is at least 1, so it never matches anyway.
- How big can a subset total get? All 20 invoices at 10^9 make 2 · 10^10. That is also the largest possible T.

## Coming Up With The Solution

Let's try a few cases by hand.

**Example 1:** amounts `6 5 5 2`, T = 10 → YES, because 5 + 5 = 10.

**Why this example?** It is the sample. It also has a trap. The largest invoice, 6, is not part of the answer. A method that starts with the biggest amount will get stuck.

**Example 2:** amounts `2 4 8`, T = 7 → NO.

**Why this example?** There are only 7 non-empty sets: 2, 4, 8, 2 + 4 = 6, 2 + 8 = 10, 4 + 8 = 12 and 2 + 4 + 8 = 14. None is 7. Every amount is even, so every total is even, and 7 is odd. A NO answer needs us to be sure that **no** set works.

**Example 3:** amounts `10^9 10^9 10^9`, T = 3 · 10^9 → YES.

**Why this example?** All 3 invoices are needed, and the total 3 · 10^9 is above the `int` limit of 2147483647. A solution that adds in `int` fails here.

**Example 4:** amounts `5 4 3`, T = 7 → YES, because 4 + 3 = 7.

**Why this example?** Again the largest amount, 5, is a dead end: after 5 we need 2 more, and no invoice is 2. Small cases like this are where shortcuts break.

Observations:

- Each invoice is either in the set or not. So with n invoices there are 2 · 2 · … · 2 = 2^n possible sets, counting the empty one.
- The order of picking does not matter. Only which invoices are in.
- Totals can be far larger than any single amount, so the type matters.

### Brute force

The most direct idea: try every set. A neat way to list all sets is a **bitmask**. Number the invoices 0 to n − 1. A number `mask` from 0 to 2^n − 1 has n bits. If bit i is 1, invoice i is in the set.

For n = 3 the masks are:

```
mask  bits   set          total for amounts 2 4 8
1     001    {0}          2
2     010    {1}          4
3     011    {0, 1}       6
4     100    {2}          8
5     101    {0, 2}       10
6     110    {1, 2}       12
7     111    {0, 1, 2}    14
```

Mask 0 is the empty set, which we skip. The code:

```
for mask from 1 to 2^n - 1:
    total = 0
    for i from 0 to n - 1:
        if bit i of mask is 1:
            total = total + a[i]
    if total == T: print YES and stop
print NO
```

Now the question of this chapter: is this fast enough? Count the steps. There are 2^n − 1 masks, and for each one the inner loop runs n times. For n = 20 that is about 2^20 · 20 = 1048576 · 20 ≈ 2.1 · 10^7 steps.

Look at the table from the lesson: "n up to 20 to 25 → O(2^n) or O(2^n · n), try every subset". Our n is 20, exactly that row. 2.1 · 10^7 is well below the rough budget of 10^8 steps per second. So **trying every subset is an accepted solution**, not just a check. In C++ it takes a few tens of milliseconds.

> **Note:** Exponential is not a dirty word. O(2^n) is hopeless for n = 60, but for n = 20 it is only about 10^6. Read n first, then decide whether a method is slow.

How fast does 2^n grow? Each extra invoice doubles the work:

```
n     2^n            2^n * n
10    1024           about 10^4
20    1048576        about 2 * 10^7
25    33554432       about 8 * 10^8
30    about 10^9     about 3 * 10^10
40    about 10^12    far too slow
```

So the setter picked 20 on purpose. At 20 every-subset passes easily. At 30 it would not. Notice how sharp the edge is: 10 more invoices make the work about 1000 times bigger.

Now 2 tempting shortcuts. Both look cleverer than trying everything, and both are wrong or too slow.

**Shortcut 1: take the largest invoices first.** Sort the amounts from big to small. Walk through them, and take each invoice that still fits into what is left of T. It is fast and feels natural, the way you pay with coins. **But this gives the wrong answer!** On Example 1, amounts 6, 5, 5, 2 and T = 10: it takes 6, so 4 is left. 5 does not fit, the other 5 does not fit, and 2 fits, so 2 is left. It ends with 2 paise unpaid and prints NO. The right answer is YES, from 5 + 5. On Example 4 it takes 5, then neither 4 nor 3 fits the 2 left, and it prints NO again.

Greedy picking works for some coin systems, like 1, 2, 5, 10 rupees, because those values are chosen so that it works. Invoice amounts are arbitrary numbers, and then taking the biggest first can lock you out of the real answer. Once you take 6, you can never get back to 5 + 5.

**Shortcut 2: a table of all reachable totals.** A textbook method for subset sums keeps an array `reachable[s]` for every total s from 0 to T, and fills it invoice by invoice. It runs in n · T steps with T + 1 slots of memory. That is great when T is small, say 10^4. Here T can be 2 · 10^10. The table alone would need 2 · 10^10 bytes, about 20 GB, while the memory limit is 256 MB. And n · T would be 4 · 10^11 steps. The method is right, but the limits rule it out. **The size of T, not n, decides which method works**, so read both limits.

### Optimal

The bitmask brute force already passes. We can still make it simpler and faster with one observation: many sets share most of their invoices, so we keep re-adding the same amounts.

Build the list of all subset totals step by step. Start with the list [0], the total of the empty set. When a new invoice x comes in, every old set can either skip x or take x. Skipping keeps the old total. Taking adds x. So the new list is the old list followed by the old list with x added to every total:

```
sums = [0]
for each invoice x:
    size = length of sums
    for i from 0 to size - 1:
        append sums[i] + x to sums
answer YES if T is in sums, else NO
```

Let's run it on Example 2, amounts 2, 4, 8 and T = 7:

```
start:        [0]
after x = 2:  [0, 2]
after x = 4:  [0, 2, 4, 6]
after x = 8:  [0, 2, 4, 6, 8, 10, 12, 14]
```

The list has 2^3 = 8 totals, one for each set, including 0 for the empty set. 7 is not in it, so the answer is NO. For Example 1 the last list contains 10 (from 5 + 5), so the answer is YES.

Why is every set in the list exactly once? After the first k invoices, the list has one total for each of the 2^k ways to choose among those k. The next invoice doubles that: each old choice appears once without x and once with x. That is exactly the 2^(k + 1) choices among the first k + 1 invoices. So after all n invoices, the list holds all 2^n subset totals.

How much work is that? Each total is made by **1** addition, from a total that already exists. There are 2^n totals, so the building costs 2^n − 1 additions, about 10^6. Searching for T costs another 2^n steps. So the method is O(2^n) time, n times less than the bitmask method's O(2^n · n). The price is memory: we keep all 2^n totals, 1048576 numbers of 8 bytes each, about 8 MB. That is fine with 256 MB.

The empty set is in the list as the total 0. Since T ≥ 1, it can never match, so we don't need to remove it.

**Which type?** A total can reach 20 · 10^9 = 2 · 10^10, and T can be that big too. An `int` stops at 2147483647. Already 3 invoices of 10^9 give 3 · 10^9, which is past that limit. In C++ and Java, if the totals are `int`, they wrap around. Then two things go wrong. A real total above 2^31 is stored as some other number, so a large T is never found and the code says NO. Worse, a wrapped total can land exactly on a small T. For example, 5 · 10^9 in a 32-bit `int` becomes 5 · 10^9 − 2^32 = 705032704. So for 5 invoices of 10^9 and T = 705032704, an `int` version prints YES, though no set really adds up to it. So `T`, the amounts and the totals are all `long long` in C++ and `long` in Java. In Java, reading T with `Integer.parseInt` would fail too, so the reference reads it as a `long`.

> **Note:** Check the type of a total, not of one item. Each amount fits in `int`, but a sum of 20 of them does not. The question to ask is "what is the largest value this variable can hold?"

**Can we stop early?** Yes: we could check each new total as we make it and stop when we see T. For YES cases that saves time. For NO cases we must build everything anyway, so the worst case stays O(2^n). The reference keeps the 2 phases separate, because it is easier to read.

**A third way: recursion.** You can also write a function `go(i, total)` that decides about invoice i. It calls `go(i + 1, total)` to skip the invoice and `go(i + 1, total + a[i])` to take it. When i reaches n, it checks whether total equals T. The calls form a tree with 2^n leaves, one leaf for each set, so it also costs O(2^n) and needs only O(n) memory for the call stack. It is the same idea as the doubling list, written top-down. All 3 versions pass at n = 20, and choosing between them is a matter of taste. Pick the one you can write without bugs under time pressure.

## Writing The Solution

Sanity checks before the code:

- Is T read and stored as a **64-bit** number? It can be 2 · 10^10.
- Are the subset totals **64-bit** too?
- Does the inner loop run over the **old** size only? If it used the growing length, it would keep adding x to totals that already include x, and never stop.
- Is the empty set harmless? Yes, because T ≥ 1.

[[code-tabs]]

The C++ and Java code is the same line by line. C++ uses a `vector<long long>` with `push_back`, after `reserve(1 << n)` so it never has to move. Java uses a `long[]` of size 2^n and a variable `size` that doubles after each invoice. In Python the list grows with `append`, and integers never overflow. In JavaScript the totals stay below 2^53, so plain `Number` is exact, stored in a `Float64Array`.

> **Note:** Saving `size` before the inner loop is the whole trick. The loop adds x only to the totals that existed before x came in. That is what "each invoice at most once" means in code.

## Testing / Reflection

Let's run the code on invoices 2, 3 and 4 with T = 9, and watch the list of totals double.

[[visual:invoices-dry-run]]

After invoice 2 the list is 0, 2. After invoice 3 it is 0, 2, 3, 5. After invoice 4 it is 0, 2, 3, 5, 4, 6, 7, 9. That is 8 totals, one for each set. The last total, 9, comes from taking all 3 invoices: 2 + 3 + 4 = 9. So the answer is YES.

**Time complexity:** O(2^n): about 10^6 additions and 10^6 comparisons for n = 20. The bitmask brute force is O(2^n · n), about 2 · 10^7 steps, and passes too.

**Space complexity:** O(2^n) for the list of totals, about 8 MB. The bitmask version needs only O(1).

Interesting observations:

- **n chose the method.** n ≤ 20 puts us in the "every subset" row of the table. A table over totals was ruled out by the other limit, T ≤ 2 · 10^10.
- **Clever can be wrong.** Largest-first is faster than trying everything, but it is not correct for arbitrary amounts.
- **Doubling reuses work.** Each new total is an old total plus 1 amount, so no total is computed from scratch.

How we tested it:

- The bitmask brute force checked every small case, with n up to 12.
- Cases built so that largest-first fails catch the greedy shortcut. Example 1 is one of them.
- Cases with many amounts near 10^9 and T past 2^31 catch `int` totals, and one case where a wrapped total lands exactly on T catches a false YES.
- Large values of T crash the table-of-totals method, which would need gigabytes.

Common mistakes:

- Taking the largest invoices first.
- Keeping T or the totals in `int`.
- Building a table with T + 1 slots when T is huge.
- Letting the inner loop run over the growing list, so one invoice is added many times.

Related problems in this chapter: `triple-sum-small` (another problem where n is small enough that trying everything is the answer) and `square-tiles-count` (where n is huge, so the limits point to O(1) instead).

Interview follow-ups:

- **What if n is 40?** 2^40 is about 10^12: too slow. Split the invoices into 2 halves of 20. List all 2^20 totals of each half, sort one list, and for each total s of the other half, binary search for T − s. This is called **meet in the middle**, and it costs about 2^20 · 20 steps.
- **What if the amounts are small, say T ≤ 10^5, and n is 1000?** Then 2^n is impossible, but the table of reachable totals is perfect: n · T = 10^8 simple steps and 10^5 slots. The limits switched, so the method switches.
- **How do we print which invoices were paid?** Use the bitmask version and print the bits of the mask that matched. With the doubling list, the index of T in the list is itself that mask: bit j of the index tells whether invoice j was taken.
- **How many sets add up to T?** Count the matches instead of stopping at the first. With the doubling list, that is the number of times T appears in it.

**Revision card:** n ≤ 20 → 2^n ≈ 10^6 subsets, so try them all: bitmask (2^n · n) or doubling list (2^n). Totals reach 2 · 10^10: use `long long` / `long`. Largest-first fails on 6, 5, 5 with T = 10. A table over totals needs T slots: only for small T.

**When n is tiny, try everything. When T is tiny, tabulate the totals. Read both limits before you choose.**
