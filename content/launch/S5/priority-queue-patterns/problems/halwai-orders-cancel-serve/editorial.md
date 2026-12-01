## Problem

**Orders arrive with amounts and get numbers 1, 2, 3, ... A customer may cancel an order by its number; cancelling an order that is already served or cancelled does nothing. On `s`, serve the active order with the largest amount (smaller number on a tie) and print its number, or `EMPTY`. On `n`, print the number of active orders.**

```text
Input                 Output
10                    2
a 50                  3
a 80                  1
a 80                  4
c 2
n
s
c 3
s
a 70
s
```

Order 2 is cancelled, so two orders are active. The first batch goes to order 3, the biggest active order. Cancelling order 3 afterwards does nothing. Then order 1, and then the new order 4, are served.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, when a design question mixes "give me the best" with "remove this one by name", say early that a plain heap cannot remove from the middle. Then ask how many removals and queries there are; the answer tells you whether lazy deletion, a balanced tree or an indexed heap is the right tool.

Let's break the statement into its **key parts**:

- Four commands: **add**, **cancel by number**, **serve the biggest**, **count the active ones**.
- An order is **active** until it is served or cancelled. It never becomes active again.
- A cancel of an order that is **not active** does **nothing**: no error, no change in the count.
- Serve picks by **largest amount**, then **smaller number**. With no active order, print `EMPTY`.
- Up to `150000` commands. Amounts up to `10^9`; they never add up, so no overflow.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
void addOrder(long long x);
void cancelOrder(int id);
int serveNext();      // the served number, or -1 for EMPTY
int activeCount();
```

We do not know the method yet, but we know what goes in and what comes out.

### Questions about the input

- Can a cancel name an order that was already served? **Yes.** Then nothing happens.
- Can the same order be cancelled twice? **Yes.** The second time, nothing happens.
- Can a cancel name an order that has not been added yet? **No.** The number is always at most the number of orders added so far.
- Can amounts repeat? **Yes.** Then the smaller number wins.

### Questions about the output

- Which commands print? **Only `s` and `n`.**
- What does `s` print with no active order? **`EMPTY`.**
- Can `n` print 0? **Yes.**

### Questions about the speed

- Can we scan all orders on every `s`? **No.** With `75000` orders and then `75000` serves, that is about `5.6 · 10^9` checks.
- Can a heap delete an order from the middle in `O(log n)`? **Not a standard one.** That is the problem to solve.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
a 50, a 80, a 80, c 2, n, s, c 3, s, a 70, s   ->  2, 3, 1, 4
```

**Why this example?** It is the first sample. The biggest order is cancelled before the first serve, so the heap's top is "dead" at that moment. A tie in amount (orders 2 and 3, both 80) is settled by the number. And a cancel arrives for an order that has already been served.

```text
s, a 5, c 1, c 1, n, s   ->  EMPTY, 0, EMPTY
```

**Why this example?** It is the second sample: serving with nothing to serve, a double cancel, and a count that must stay at 0. Three different wrong ideas print three different wrong answers here.

```text
a 2, c 1, a 2, n, s   ->  1, 2
```

**Why this example?** Order 1 is cancelled, but its entry is still somewhere in the heap. Only order 2 is active. A program that answers `n` with the heap's size prints 2.

Some observations:

- At any moment we need the **largest active** order. That is a max-heap's job.
- A cancel can hit **any** order, not just the top. A heap cannot find or remove an item in the middle cheaply.
- But we do not need the cancelled order to **leave** the heap at once. We only need it to never be **served**. It matters only when it reaches the top.
- The count of active orders does not need the heap at all: a counter can follow every add, cancel and serve.

### Brute force

The most direct idea: keep every order with its amount and its state. On every `s`, scan all orders ever added for the active one with the largest amount.

```python
live = [i for i in range(1, len(state)) if state[i] == "active"]
if not live:
    out.append("EMPTY")
else:
    best = min(live, key=lambda i: (-amount[i], i))
    state[best] = "served"
    out.append(str(best))
```

On the first sample: after `c 2`, the states are active, cancelled, active. The first `s` scans orders 1 and 3 and picks 3 (80 beats 50). The second picks 1. After `a 70`, the third picks 4. Correct.

But each `s` scans every order ever added. Our anti test adds `60000` orders and then serves `60000` times: `3.6 · 10^9` checks.

### Optimal

Use a **max-heap** of `(amount, number)`, a **state** for every number, and an **active counter**. This is the lesson's **lazy deletion**.

- **Add**: give the next number, mark it active, push it, add 1 to the counter.
- **Cancel**: if the order is active, mark it cancelled and subtract 1 from the counter. Do **not** touch the heap.
- **Serve**: while the heap's top is not active, pop it and throw it away. Then, if the heap is empty, print `EMPTY`; otherwise pop the top, mark it served, subtract 1, print its number.
- **Count**: print the counter.

```python
def cancel_order(oid):
    global active
    if state[oid] == ACTIVE:
        state[oid] = CANCELLED
        active -= 1


def serve_next():
    global active
    while heap and state[heap[0][1]] != ACTIVE:
        dead = heapq.heappop(heap)
    if not heap:
        return -1
    negamt, oid = heapq.heappop(heap)
    state[oid] = SERVED
    active -= 1
    return oid
```

In Python the heap holds `(-amount, number)`: the smallest tuple has the largest amount, and on a tie the smaller number.

Why is it safe to leave dead entries in the heap? A dead entry can only cause trouble when it is at the top, because the top is the only thing we ever read. And every time we read the top, we first throw away dead entries until a live one (or nothing) is left. So no dead order is ever served.

Why is it fast? Every entry is pushed **once**, when its order is added, and popped **at most once**, either when it is served or when it is thrown away as dead. So the total work over all commands is `O(q log q)`, even if one `s` happens to throw away many dead entries at once.

Let's run it by hand on the first sample, from index 0 of the commands:

```text
cmd     heap after (amount, number)     state of 1 2 3 4     active   prints
a 50    (50,1)                          A                    1
a 80    (80,2) (50,1)                   A A                  2
a 80    (80,2) (80,3) (50,1)            A A A                3
c 2     (80,2) (80,3) (50,1)            A C A                2
n       (80,2) (80,3) (50,1)            A C A                2        2
s       pop (80,2): dead; pop (80,3)    A C S                1        3
c 3     (50,1)                          A C S                1
s       pop (50,1)                      S C S                0        1
a 70    (70,4)                          S C S A              1
s       pop (70,4)                      S C S S              0        4
```

`A` is active, `C` cancelled and `S` served. Look at row `c 2`: the heap does not change, only the state. At the first `s`, `(80,2)` is on top because it beats `(80,3)` on the number, but it is dead, so it is thrown away, and `(80,3)` is served. Row `c 3` changes nothing: order 3 is already served, so neither the state nor the counter moves.

Now the second sample. `s` with an empty heap: `EMPTY`. `a 5` pushes order 1, active 1. `c 1` cancels it, active 0. The second `c 1` finds it cancelled and does nothing. `n` prints 0. The last `s` pops `(5,1)` as dead, the heap is empty, `EMPTY`.

> **Note:** Lazy deletion trades "remove now" for "remove when it matters". It works whenever you only ever look at the top, and when each item can be checked as alive or dead in `O(1)`, here with the `state` array.

### How to remember who is dead

We need one fact about each order, fast: is it still active? There are two common ways to store it.

- A **state array** indexed by the order number. Numbers are given out as 1, 2, 3, ..., so they are small and dense, and an array of `q + 1` bytes is enough. A look-up is one memory read.
- A **set of dead numbers** (a hash set). It works even when the ids are large or not dense, for example phone numbers. Each look-up is still `O(1)` on average, but slower in practice.

Here the array is the natural choice. It also answers the second question we need, "was this order already served or already cancelled?", which a plain set of cancelled numbers would not, unless we also put served orders into it. Using one state with three values keeps both questions in one place, and that is what makes the cancel rule ("only an active order can be cancelled") a single `if`.

### Why not just find the order in the heap?

A heap is stored as an array, so it is tempting to look through that array for the cancelled order, swap it with the last item, and sift. That can work, but finding the order is the problem: a heap is only ordered from parent to child, so the order could be anywhere, and the search is `O(n)`. With `50000` cancels on a heap of `50000` orders, that is again billions of steps. The fix used by some libraries is an **indexed heap** that remembers where every item sits, and updates that position on every swap. It is fast, but it is a lot more code, and easy to get wrong. Lazy deletion gets the same speed here with three extra lines.

### Wrong turns

A first wrong turn is to answer `n` with the heap's size. It feels natural, "the heap holds the orders", but with lazy deletion the heap also holds dead entries that have not reached the top. On `a 2, c 1, a 2, n` it prints 2 instead of 1. **Lesson: with lazy deletion, the heap's size is not the number of live items. Keep a separate counter.**

A second wrong turn is to mark cancelled orders but forget the skip loop in `s`. Then the heap's top can be a cancelled order, and it gets served. On the first sample, the first batch goes to the cancelled order 2. **Lesson: a mark is useless unless every reader checks it.**

A third wrong turn is to subtract 1 from the counter on **every** cancel. A cancel of an order that is already served, or already cancelled, must change nothing. On the second sample, the double cancel takes the count to `-1`. **Lesson: before you change a counter, check that the event really changes the thing being counted.**

A fourth wrong turn is the scan, `O(q²)` in the worst case.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the heap ordered by amount (large first), then number (small first)? Yes.
- Does a cancel touch only the state and the counter, and only if the order is active? Yes.
- Does `s` skip dead entries **before** it checks for empty? Yes, so `EMPTY` is printed when only dead entries are left.
- Does the counter go down on a serve as well as on a cancel? Yes.
- Is `n` answered from the counter, never from the heap? Yes.

A few notes on the languages:

- **C++**: `priority_queue<pair<long long, int>>` with `(amount, -number)`. The default max-heap puts the larger amount first and, on a tie, the larger `-number`, which is the smaller number.
- **Java**: a `PriorityQueue<Integer>` of order numbers, with a comparator that reads `amount[]`: `Long.compare(amount[y], amount[x])`, then `Integer.compare(x, y)`. The amounts never change after an order is added, so reading them in the comparator is safe.
- **Python**: tuples `(-amount, number)` in `heapq`, and a list for the states.
- **C**: an array heap of numbers with one `first(x, y)` function, a `char` array for the states.
- **JavaScript**: the same array heap; a `Uint8Array` for the states is small and fast.

[[code-tabs]]

All five versions share the same four short functions; the only loop that is not plain heap code is the skip loop in `serve`.

## Testing / Reflection

Let's watch the code on the first sample, step by step: orders join the heap, a cancel only marks, and the serve throws the dead top away before it serves.

[[visual:order-board-dry-run]]

### What is the time complexity?

Each add pushes once, `O(log q)`. Each cancel is `O(1)`. Each count is `O(1)`. A serve pops some dead entries and then one live entry; but each entry is popped at most once over the whole run, so all the pops together cost `O(q log q)`. So the time complexity is **O(q log q)**.

| method | per serve | anti test: `60000` adds, then `60000` serves |
|---|---|---|
| scan all orders | `O(orders added)` | `3.6 · 10^9` checks: TLE |
| heap with lazy deletion | `O(log q)` amortized | about `120000 · 17 = 2 · 10^6` steps |

### What is the space complexity?

The heap holds at most one entry per order, and the state array one byte per order: **O(q)**.

### Why the skip loop is cheap

A single `s` can pop many dead entries. In our "dead" anti test, a third of the commands add orders, the next third cancel many of them, and the last third serve. The first `s` may throw away thousands of dead entries at once. That looks slow, but those entries are gone for good: no later `s` will see them again. Spread over all commands, every entry costs one push and at most one pop. This is the same "amortized" argument as in the monotonic stack: count the work per item over its whole life, not per command.

### What lazy deletion cannot do

Lazy deletion only works when we read the **top**. If the problem also asked "what is the second largest active order?" or "print all active orders in order", the dead entries hidden deeper in the heap would get in the way. For those, a balanced search tree (C++ `set`, Java `TreeSet`) that really removes an item in `O(log n)` is the better tool. In C++ a `set<pair<long long, int>>` with `erase` on cancel solves this problem too, at about the same speed. Knowing both, and when each fits, is what an interviewer wants to hear.

### A longer hand run

Let's try `a 1, a 2, a 3, c 3, c 2, s, n, s`. Orders 1, 2 and 3 are for 1, 2 and 3 rupees. Orders 3 and 2 are cancelled, so only order 1 is active. At the first `s`, the top is `(3,3)`: dead, thrown away. Then `(2,2)`: dead, thrown away. Then `(1,1)`: live, served, print 1. `n` prints 0. The last `s` finds an empty heap: `EMPTY`. One serve threw away two dead entries, and the second serve did no skipping at all, because the dead entries were already gone.

### A trace where the skip comes much later

Dead entries can stay in the heap for a long time. Take `a 5, a 9, c 1, s, a 7, s, s`. Order 1 (5 rupees) is cancelled at once, but its entry is not on top: order 2 (9) is. The first `s` serves order 2 with no skipping. Order 3 (7) is added. The second `s` sees `(7,3)` on top and serves it, still no skipping; the dead `(5,1)` is still at the bottom. Only the third `s` finds `(5,1)` on top, throws it away, finds the heap empty, and prints `EMPTY`. So the cancelled entry lived through two serves before anyone looked at it. That is exactly the point of lazy deletion: nobody paid for it until it mattered.

### Counting the work on the "dead" test

In our "dead" anti test, about a third of the `100000` commands add orders, about a third cancel orders, and the rest serve or count. Many cancels hit the same orders again or hit orders that are already gone, and they cost `O(1)` each. When the serves start, the first few may throw away thousands of dead entries in one go. But the total number of pops over the whole test is at most the number of adds, about `33000`, each `O(log q)`. So the whole test takes well under a million heap steps, and the cost of any one serve does not matter.

### Reading the code once more

Read the four functions as four sentences. "A new order goes on the pile, and the count goes up." "A cancel only writes 'cancelled' on the order's card, if it was still active, and the count goes down." "To serve, throw away cards from the top that say 'cancelled' or 'served', then serve the top card." "The count is the count." The only clever part is the second sentence: we do not look for the card in the pile at all.

### Where this shows up for real

Food delivery apps keep a queue of orders by priority, and customers cancel all the time. A ride app matches the closest waiting rider, and riders cancel requests. A stock exchange keeps the best buy offer on top, and traders pull their offers. In each case, the system must answer "who is best now?" very fast, while cancellations hit anywhere. Marking cancelled items and skipping them at the top is a simple, fast and common way to do it.

### Interesting observations

- The heap may be much bigger than the number of active orders, but never bigger than the number of orders ever added.
- A cancelled order that is never on top is never popped at all. That is fine: it costs only its memory.
- Choosing whom to serve never reads the counter, and counting never reads the heap: the two parts are independent.
- The number of `EMPTY` answers does not depend on the amounts at all, only on the order of the commands.
- Ties are settled by the number, so the output is the same no matter how the heap stores equal amounts inside.
- Each order's state only moves forward: active to served, or active to cancelled. That one-way rule is what makes the lazy check correct.

### How to test your own code

Before you submit, try these small cases by hand:

- The first sample: must print `2 3 1 4`, one per line.
- The second sample: must print `EMPTY 0 EMPTY`. The heap-size count prints 1; the count that drops on every cancel prints `-1`.
- `a 2, c 1, a 2, n, s`: must print `1` and `2`.
- `a 9, a 9, a 9, s, s`: must print `1` and `2`.
- `a 4, a 6, c 1, n, c 1, n, s`: must print `1`, `1` and `2`.

Then compare with the brute force on a few hundred random tests with up to 30 commands and amounts from 1 to 5. Small amounts make ties common, and short tests with many cancels hit every rule about dead orders.

### How our anti tests are built

One anti test adds `60000` orders and then serves `60000` times: the scan solution needs `3.6 · 10^9` checks. Another adds orders, cancels most of them, and then serves and counts: the top of the heap is full of dead entries, so a serve without the skip loop serves cancelled orders, and a count from the heap's size is far too big. A third uses amounts from 1 to 5 over `150000` commands, so ties are everywhere.

### Common mistakes

All of these come from forgetting that the heap is no longer the truth. With lazy deletion the truth is the state array and the counter; the heap is only a fast way to find a candidate.

- Answering `n` with the heap's size.
- Forgetting the skip loop, or checking for an empty heap before skipping.
- Lowering the count on a cancel of an order that is not active.
- Forgetting to lower the count on a serve.
- Ordering ties by the larger number.
- In Java, a comparator `amount[y] - amount[x]` cast to `int`: two amounts near `10^9` differ by up to `10^9`, which fits, but the habit breaks other problems; use `Long.compare`.
- Searching the heap for the cancelled order and trying to remove it, which is `O(n)` per cancel.
- Printing `-1` instead of the word `EMPTY` when nothing is active.

### Edge cases our tests check

A count and a serve with no orders; one order served; the largest and smallest amounts; three equal amounts; cancelling a served order; the biggest order cancelled; the same order cancelled twice; a cancelled entry still in the heap; two dead entries at the top; long runs of adds then serves; and many cancels of orders that are already gone.

### Interview follow-ups

- "Also support 'change the amount of order `id`'." Mark the old entry dead with a version number, and push a new entry with the new amount. On top, an entry is live only if its version matches the order's current version.
- "Print the top 3 active orders without serving them." Lazy deletion is awkward here; use a balanced tree, or pop live entries into a temporary list and push them back.
- "Cancelled orders can come back." Then the state is not one-way, and the old heap entry might look live again. Give each activation a new version, and check versions instead of states.
- "The board must also serve the **smallest** order on request." Keep two heaps, one max and one min, sharing the same state array; each one skips dead entries lazily.
- "Memory is tight and there are many more cancels than serves." Rebuild the heap from the live orders when the dead entries pass half of it; that keeps the size within twice the live count.

**Reflection: when you only ever read the top of a heap, you do not need to delete from the middle. Mark the item, keep the true count elsewhere, and throw marked items away when they reach the top. Every item is pushed once and popped at most once.**
