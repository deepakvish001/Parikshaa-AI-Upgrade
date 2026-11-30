## Problem

**A screen shows at most the last `k` entries of a ledger. `pay x` adds an entry (and drops the oldest one if the screen now holds more than `k`), `undo` removes the newest entry on the screen, and `total` prints the sum of the entries on the screen.**

```
Input:
10 3
pay 5
pay 8
total
pay 2
pay 10
total
undo
total
pay 4
total

Output:
13
20
10
14
```

With `k = 3`, the screen shows 5 and 8, so the 1st total is 13. Then 2 and 10 come in. Now there would be 4 entries, so the oldest, 5, drops off: the screen shows 8, 2, 10 and the total is 20. `undo` removes the newest entry, 10, and the total is 10. `pay 4` gives 8, 2, 4, and the last total is 14.

## Understand The Problem

This is a revision problem, so the statement does not name a container. Let's read it slowly and list what the screen must do.

Break the statement into parts:

- **The screen keeps the entries in the order they were paid.** The oldest is at 1 end, the newest at the other.
- **`pay x` adds at the newest end.** If the screen then holds `k + 1` entries, the oldest one drops off. So after any `pay`, the screen holds at most `k` entries.
- **A dropped entry is gone for good.** Nothing ever brings it back, not even an `undo`.
- **`undo` removes at the newest end.** It removes the newest entry that is still on the screen. On an empty screen it does nothing.
- **`total` prints the sum of the entries on the screen.** An empty screen gives 0.

The shape of the solution, before we know it:

```
read q and k -> for each line: add at the back (maybe drop the front), remove the back, or print the sum
```

> **Note:** 1 amount is at most 10^9, which fits in a 32-bit `int`. But the screen can hold up to 2 · 10^5 amounts, so the sum can reach 2 · 10^5 · 10^9 = 2 · 10^14. Even 3 entries of 10^9 make 3 · 10^9, more than 2147483647. The sum must be a `long long` in C++ and a `long` in Java.

### Questions about the input

- How many lines? **From 1 to 2 · 10^5**, and at least 1 of them is a `total`.
- How big is `k`? **From 1 to 2 · 10^5.** It can be larger than the number of `pay` lines; then nothing ever drops.
- How big is an amount? **From 1 to 10^9.**

### Questions about the output

- How many lines? **1 for every `total`**, in order.
- What if the screen is empty? **Print 0.**

Now we know the task. Let's choose a tool and find the solution.

## Coming Up With The Solution

**Which tool, and why.** Write down the operations: add at the newest end, remove at the oldest end (the drop), and remove at the newest end (the undo). Then the sum. Let's test 3 containers.

- **A queue (C++ `queue`, Java `Queue` used with `offer`/`poll`).** Add at the back, remove at the front: that is exactly the sliding window. But a queue cannot remove at the back, so `undo` is impossible. Rejected.
- **A stack (C++ `stack`, Java `ArrayDeque` used with `push`/`pop`).** Add and remove at the same end: that is exactly `undo`. But a stack cannot drop the oldest entry at the bottom. Rejected.
- **A deque (C++ `deque`, Java `ArrayDeque` with `addLast`, `pollFirst` and `pollLast`).** It adds and removes at both ends in O(1). The front is the oldest entry, and the back is the newest. Every operation we need is there.

The deque wins: this problem is a queue and a stack at the same time.

For the sum, we have 2 choices. We can add up the screen at every `total`, which is O(k) each time. Or we can keep a **running sum**: add `x` when an entry comes in, subtract an entry's value when it drops off or is undone. Then `total` is O(1). The running sum is the whole speed of this problem.

> **Note:** A deque is the right answer whenever entries leave from both ends. Ask 2 questions: "from which end do things arrive?" and "from which ends do they leave?". 1 end in, the other end out is a queue. 1 end in and out is a stack. 1 end in, both ends out is a deque.

Let's solve a few small cases by hand and watch what our hands do.

**Example 1:** `k = 3` and the 10 lines above → `13 20 10 14`.

**Why this example?** It has a `pay` that pushes the screen past `k`, so the oldest entry must drop at exactly the right moment. It has an `undo` after a drop, which must remove the newest entry, 10, and must not bring the dropped 5 back. And the last `pay` after the `undo` does not drop anything, because the screen had room again.

**Example 2:** `k = 3`, 3 pays of 1000000000, `total`, then `pay 999999999` and `total` → `3000000000 2999999999`.

**Why this example?** The sum passes 2^31 after just 3 entries. A program with an `int` sum prints a negative number here. The 4th pay also drops the oldest 10^9 and adds 999999999, so the running sum must go down by exactly 1.

**Example 3:** `k = 2`, `undo` and `total` on an empty screen, pays of 4, 6 and 9, `undo`, `total`, then 2 more `undo` lines and a `total` → `0 6 0`.

**Why this example?** It starts with an `undo` that has nothing to remove. When 9 comes in, 4 drops off. The 1st `undo` removes 9, and the screen shows only 6: the dropped 4 does not return. Then 2 more `undo` lines empty the screen, and the 2nd of them has nothing left to remove.

What did our hands do? We kept the entries in a row, with the oldest on the left. A `pay` wrote on the right and, if the row was too long, crossed out the leftmost entry. An `undo` crossed out the rightmost entry. For `total` we did not add the whole row again; we just changed the total by the 1 or 2 numbers that came or went.

Observations:

- New entries always arrive on the right. Entries leave from the left (drop) and from the right (undo).
- After a `pay`, the screen holds `min(k, entries)` entries: push first, then drop if the size is `k + 1`.
- The total changes only by the values that come and go, so we can keep it up to date in O(1) per line.

### Brute force

Let's first write something we are sure is correct. Keep the screen as a list. Do every change on the list, and add up the whole list for every `total`.

```
for each line:
    pay x:  append x; if the list has more than k entries, remove the first one
    undo:   if the list is not empty, remove the last one
    total:  print the sum of the whole list
```

This is plainly correct. But a `total` costs O(k). With `k = 8 · 10^4` entries on the screen and 8 · 10^4 `total` lines, that is 6.4 · 10^9 additions. Even in C++ that takes several seconds, so it gets a time limit. We keep the brute to check the real solution on small tests.

### Optimal

A deque of the entries on the screen and a 64-bit running sum:

- `pay x`: `push_back(x)`, `sum += x`. Then, if the size is now greater than `k`, `sum -= front()` and `pop_front()`.
- `undo`: if the deque is not empty, `sum -= back()` and `pop_back()`.
- `total`: print `sum`.

Every line is O(1).

Why is 1 drop always enough? Before a `pay`, the screen holds at most `k` entries: every earlier `pay` ended with at most `k`, and an `undo` only makes the screen smaller. The push makes at most `k + 1`, so 1 drop brings it back to at most `k`. That is why the reference uses `if` and not a loop. The rule "at most `k` entries between lines" is true after every line, and each line keeps it true.

Now the 3 tempting wrong turns.

**Wrong turn 1: an `int` sum.** It is natural to write `int sum = 0;`, because every amount fits in an `int`. Run Example 2 with it. After 3 pays of 10^9, the true sum is 3000000000. In a 32-bit `int` it wraps around to `3000000000 − 4294967296 = −1294967296`. **But this gives the wrong answer!** The program prints a negative balance for a shop that only received money. The fix is `long long sum` in C++ and `long sum` in Java. The deque itself can hold `int` values in C++; only the sum must be wide.

> **Note:** "Each value fits in `int`" says nothing about a sum of many values. Before you pick a type, multiply: the largest value times the largest count. Here 10^9 · 2 · 10^5 = 2 · 10^14, which needs 64 bits. JavaScript numbers are exact up to 2^53 ≈ 9 · 10^15, so a plain number is fine there.

**Wrong turn 2: dropping before pushing, with the wrong check.** Some people drop first and push after. That can work, but only with the check `if (size() == k)` before the push. A common slip is to keep the check from the push-first version, `if (size() > k)`, and move it before the push. Then the check is false when the screen holds exactly `k`, nothing drops, and the push makes `k + 1`. Run Example 1: after the pays of 5, 8, 2 and 10, the screen shows 5, 8, 2, 10 and the total is 25 instead of 20. The simplest safe order is the one in the reference: **push first, then drop if the size is greater than `k`.** At that moment the size can be at most `k + 1`, so 1 drop is enough.

**Wrong turn 3: adding up the window again for every `total`.** This is the brute force. It gives the right numbers, and it even feels efficient, because the screen is "only" `k` entries long. But `k` can be about half of all the lines, and the other half can all be `total`. As we counted, that is billions of additions. The running sum turns every `total` into 1 print.

Let's check the plan on Example 3 by hand, with `k = 2`. `undo`: the deque is empty, nothing happens. `total`: 0. `pay 4`: deque 4, sum 4. `pay 6`: deque 4 6, sum 10. `pay 9`: deque 4 6 9, sum 19; the size 3 is greater than 2, so drop 4: deque 6 9, sum 15. `undo`: remove 9, deque 6, sum 6. `total`: 6. `undo`: remove 6, deque empty, sum 0. `undo`: nothing. `total`: 0. That matches `0 6 0`.

**Python: a list with a moving head.** The Python reference keeps every entry in a list `book` and the index `head` of the oldest entry still on the screen. The screen is `book[head:]`. A drop moves `head` right by 1, and an `undo` pops the end of the list. Since a dropped entry never comes back, `head` only moves right, and this list behaves exactly like a deque. (`collections.deque` with `append`, `popleft` and `pop` works just as well.) Python integers never overflow.

**C and JavaScript.** The same idea: an array, a `head` index and a `tail` index, and a sum in `long long` in C or a plain number in JavaScript.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is the sum a 64-bit type: `long long` in C++, `long` in Java?
- Does `pay` push first and then drop the front when the size is greater than `k`?
- Does `undo` do nothing on an empty screen, and never bring back a dropped entry?
- Does every change of the deque change the sum by the same value?
- Is 0 printed for an empty screen?

[[code-tabs]]

The C++ and Java code have the same loop: read the command, then push and maybe drop, pop the back, or print. In C++ the screen is a `deque<long long>` and the sum is a `long long`. In Java the screen is an `ArrayDeque<Long>`, with `addLast` for a pay, `pollFirst` for a drop and `pollLast` for an undo, and the sum is a `long`. Both build the output in 1 string and print it once.

## Testing / Reflection

Let's run the code on Example 1 and watch the screen and the sum.

[[visual:ledger-dry-run]]

The pays of 5 and 8 bring the sum to 13, and the 1st total prints it. The pay of 2 makes 15. The pay of 10 makes 4 entries and a sum of 25 for a moment; then the oldest, 5, drops off and the sum is 20, which the 2nd total prints. The `undo` takes 10 off the back, and the sum is 10. The pay of 4 fits without a drop, and the last total prints 14.

**Time complexity:** O(q). Every line does O(1) work: at most 1 push, 1 pop and 2 changes of the sum.

**Space complexity:** O(min(k, q)) for the entries on the screen. (The Python, C and JavaScript versions keep every entry ever paid, which is O(q).)

Interesting observations:

- **Both ends move, so use a deque.** A queue cannot undo, and a stack cannot drop the oldest entry.
- **Keep the sum, do not recompute it.** Every change of the window is 1 addition or 1 subtraction.
- **Small values, large sums.** The type of a sum is decided by the largest value times the largest count, not by the type of 1 value.

How we tested it:

- The brute force, which adds up the whole screen for every total, checked all small tests.
- Tests with amounts close to 10^9 make the sum pass 2^31 after 3 entries, which catches an `int` sum.
- Tests with small `k` and many pays make entries drop all the time, which catches a screen that keeps `k + 1` entries.
- Tests with many `undo` lines, some on an empty screen and some right after a drop, check that dropped entries never return.
- A test with `k = 8 · 10^4` pays followed by 8 · 10^4 totals catches adding up the window again for every total.

Common mistakes:

- An `int` sum when the total can reach 2 · 10^14.
- Dropping before pushing with the check `size() > k`, which keeps `k + 1` entries.
- Using a queue and then finding no way to undo, or a stack and finding no way to drop.
- Recomputing the sum for every total.
- Forgetting to subtract from the sum when an entry is dropped or undone.
- Letting an `undo` on an empty screen crash with `pop_back` on an empty deque.

Related problems in this chapter: `parcel-counter-mix` (another revision problem where the operations decide between a queue, a stack and a deque) and `plate-stack-max` (another problem where a value is kept up to date as items come and go, instead of being recomputed).

Interview follow-ups:

- **What if `undo` must bring back the entry that dropped because of the undone pay?** Then dropped entries are not gone for good. Keep every entry in a list and the window as 2 indices, and an undo moves the right index left and, if the left index had moved for that pay, moves it back.
- **What if `total` should print the largest entry on the screen instead of the sum?** A running sum does not work for a maximum. Use a monotonic deque of candidates next to the window, or a multiset.
- **What if the window is "the last `k` minutes" instead of "the last `k` entries"?** Store the time with each entry and drop from the front while the oldest time is too old. The deque and the running sum stay.
- **What if amounts can be negative, for refunds?** Nothing changes: the running sum still adds and subtracts, and 64 bits still hold everything.

**Revision card:** a window of the last `k` entries with drops at the front and undos at the back: a deque (`deque`, `ArrayDeque`) and a 64-bit running sum. `pay`: push back, add, then pop front and subtract if the size is greater than `k`. `undo`: pop back and subtract if not empty. `total`: print the sum in O(1). Traps: an `int` sum, dropping before pushing with `> k`, and adding the window up again for every total.

**Keep the window in a deque and the sum beside it: every change is 1 push or 1 pop and 1 addition or 1 subtraction, and nothing ever needs to be added up twice.**
