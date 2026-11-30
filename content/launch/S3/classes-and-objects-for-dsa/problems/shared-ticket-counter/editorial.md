## Problem

**A mela in Indore has `k` ticket counters. Each counter sells tickets one at a time. Answer 3 kinds of operations: `inc i` (counter i sells one ticket), `get i` (print how many tickets counter i has sold) and `total` (print how many tickets all counters together have sold).**

```
Input:
3 9
inc 2
inc 2
inc 1
get 2
total
get 3
inc 3
get 1
total

Output:
2
3
0
1
4
```

Counter 2 sells 2 tickets and counter 1 sells 1. So `get 2` prints 2 and `total` prints 3. Counter 3 has sold nothing yet, so `get 3` prints 0. After counter 3 sells one, the total is 4.

## Understand The Problem

Let's read slowly and ask questions first.

> **Note:** In an interview, count the operations before you design anything. "How many counters, how many operations, and which operation is asked most?" decides the whole design here.

Break the statement into parts:

- **Each counter has its own count.** Selling at counter 2 does not change counter 1.
- **There is also one number for the whole mela:** the total. It belongs to no single counter.
- **Only `get` and `total` print.** `inc` prints nothing.

The shape of the solution:

```
inc i  -> nothing
get i  -> count of counter i
total  -> sum of all counts
```

### Questions about the input

- How many counters? **1 to 10^5.** Counters are numbered from 1 to k.
- How many operations? **1 to 10^5.**
- Is there always something to print? **Yes**, at least one `get` or `total`.

### Questions about the output

- How big can a count be? At most q, so **10^5**. An `int` would be enough, but the references use 64-bit anyway: it costs nothing.

## Coming Up With The Solution

Let's try some operations by hand.

**Example 1:** the sample above → 2, 3, 0, 1, 4.

**Why this example?** It mixes all 3 operations, and it asks for a counter (3) that has sold nothing yet. A count must start at 0, not be missing.

**Example 2:** one counter: `total`, `inc 1`, `get 1`, `total` → 0, 1, 1.

**Why this example?** With 1 counter, its own count and the total are always equal. And the first `total` comes before any sale, so it must print 0.

**Example 3:** 10^5 counters, and every second operation is `total`.

**Why this example?** It tests speed. If `total` is slow, this is where it shows.

Observations:

- Every counter needs its own number. That is an **instance field**: one copy per object.
- The total is one number shared by everyone. That is a **static field** (also called a class field): one copy for the whole class.
- Every `inc` changes both: its own count and the total.

### Brute force

Keep only the counts. For `total`, add up all k of them.

```
on inc i:  sold[i] = sold[i] + 1
on get i:  print sold[i]
on total:  s = 0; for each counter c: s = s + sold[c]; print s
```

This is clearly correct. But `total` costs k steps. With 10^5 counters and up to 10^5 operations, that is up to 10^10 steps. Even 3 · 10^4 totals cost 3 · 10^9 steps, which is far too slow for 1 second in C++, and hopeless in Python.

### Optimal

Don't add up the counts when someone asks. Keep the total ready all the time. Every sale goes through one method, `inc()`, and that method adds 1 to the counter's own count **and** to the shared total. Then `total` only reads one number: O(1).

```
class Counter:
    static total = 0      // one for the whole class
    sold = 0              // one per counter (private)
    inc():   sold = sold + 1; total = total + 1
    get():   return sold
    static getTotal(): return total
```

This is also **encapsulation**. `sold` is private, so the only way to change it is `inc()`. Because `inc()` always updates both numbers, the total can never drift away from the sum of the counts. If code outside the class could write `sold++` directly, someone would one day forget the total.

Now the tempting wrong turn. The word `static` looks harmless, and some people mark `sold` static too, "to share it nicely". **But this gives the wrong answer!** A static field has only one copy for the whole class. So all k counters now share one `sold`, and `get 3` in the sample prints 3 instead of 0. Only the total should be static.

> **Note:** Instance field: each object has its own copy. Static field: the class has one copy, and every object sees it. Ask "does this belong to one counter, or to all of them?" before you write `static`.

**Making the k objects.** Here C++ and Java behave differently.

- In C++, `vector<Counter> counters(k + 1);` makes k + 1 separate objects, each with its own `sold`. But be careful when you take one out: `Counter c = counters[i];` makes a **copy**, and `c.inc()` then changes the copy, not the counter in the vector. The reference writes `Counter& c = counters[i];` so that `c` is the real object.
- In Java, `new Counter[k + 1]` makes an array of `null` references, not objects. You must write `counters[i] = new Counter()` for every slot. A trap is `Arrays.fill(counters, new Counter())`: it creates **one** object and puts the same reference in every slot, so all counters are secretly one counter.

> **Note:** In Python, write `Counter.total += 1`, not `self.total += 1`. The second one reads the class value and then creates a new field on this one object, so the shared total never changes.

## Writing The Solution

Sanity checks first:

- Is only the total static?
- Does `inc()` update both numbers?
- Are there k separate counter objects (no shared reference, no accidental copy)?
- Fast input and one output string: up to 10^5 operations.

[[code-tabs]]

C++ uses `inline static long long total` (C++17), so the static field needs no separate definition outside the class. Java uses `private static long total` and `private long sold`. In Java, `StreamTokenizer` gives the word `inc`, `get` or `total` in `sval` and the counter number in `nval`. C has no classes, so it keeps an array of counts and one global total.

## Testing / Reflection

Let's run the code on 3 counters and 8 operations, and watch each counter's own count next to the shared total.

[[visual:ticket-dry-run]]

**Time complexity:** O(1) per operation, O(k + q) in all, including making the k objects. The brute force was O(k) per `total`, up to O(k · q).

**Space complexity:** O(k): one small object per counter, plus one shared total.

Interesting observations:

- **A static field is a running answer.** Updating it on every change is cheaper than recomputing it on every question.
- **Encapsulation keeps 2 numbers in step.** One method changes both, so they can't disagree.
- **One object or many is a real question.** A copy in C++ and a shared reference in Java are both silent bugs.

Common mistakes:

- Making `sold` static.
- Summing all counters on every `total`.
- `Arrays.fill(counters, new Counter())` in Java, or `Counter c = counters[i]` (a copy) in C++.

Related problems in this chapter: `overdraft-guard` (a class that only lets its balance change through methods) and `node-chain-follow` (objects that hold references to other objects).

Interview follow-ups:

- **What if a counter can also cancel a ticket?** Add `dec()`, which subtracts 1 from both numbers. The total stays O(1).
- **What if you need the busiest counter at any moment?** Keep a second running answer, updated in `inc()`: if this counter's new count beats the best, it becomes the best.

**Revision card:** own count = instance field, shared total = static field; `inc()` updates both, so `total` is O(1); make k separate objects.

**Ask what belongs to one object and what belongs to all of them, and the static keyword places itself.**
