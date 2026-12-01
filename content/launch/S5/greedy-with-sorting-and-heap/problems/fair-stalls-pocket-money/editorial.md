## Problem

**Tara starts with `m` rupees and meets `n` stalls in a fixed order. Stopping at stall `i` changes her money by `a[i]`, which can be negative (a purchase), positive (a prize) or 0. After every stop her money must be at least 0. Print the largest number of stalls she can stop at.**

```text
Input      Output
1          6
7 3
-2 4 -5 -1 -3 2 -2
```

She can stop everywhere except at the `-5` stall. Her money goes `3 → 1 → 5 → 4 → 1 → 3 → 1`, never below 0, and that is 6 stops. Stopping at all 7 is impossible: the total `3 - 2 + 4 - 5 - 1 - 3 + 2 - 2 = -4` is below 0.

## Understand The Problem

Let's not jump to code. Problems where "the running total must stay at least 0" invite a quick rule like "stop if you can afford it", and that rule is wrong in a way that is easy to miss on small examples. If we understand the problem with a system first, we make fewer mistakes later.

> **Note:** In an interview, ask: "can the order of the items change?" Here it cannot: Tara walks the row once and never walks back. That single answer rules out every idea that sorts the stalls.

Let's break the statement into its **key parts**:

- The stalls come in a **fixed order**. She may **skip** any stall, but never go back.
- Stopping at stall `i` adds **`a[i]`** to her money. It can be **negative, positive or 0**.
- After **every** stop, her money must be **at least 0**. Exactly 0 is fine.
- She starts with **`m ≥ 0`** rupees.
- We count **stops**, not money. Every stop counts 1, a big prize and a small purchase alike.
- `t` fetes, each on its own.

Before any logic, let's write the shape of the function we will fill in:

```python
def most_stops(money, gains):
    # money:    the rupees Tara has at the start
    # gains[i]: the change in her money if she stops at stall i (stalls in walking order)
    # return:   the largest number of stops with the money never below 0
    ...
```

We don't know the body yet. But we know it gets one fete and returns one number.

### Questions about the input

- How many stalls? **1 to `10^5`**, and `10^5` over the whole file.
- Is the order fixed? **Yes.** We must not sort the stalls.
- Can `a[i]` be 0? **Yes.** Can it be positive? **Yes.** Negative? **Yes.**
- How big are the numbers? `|a[i]|` up to **`10^9`**, and `m` up to **`10^9`**.
- Can `m` be 0? **Yes.** Then the first stop must be a prize or a free stall.

### Questions about a plan

- Is a stop at a prize or a free stall ever bad? **No.** Adding a stall with `a[i] ≥ 0` to a valid plan keeps every later amount the same or higher, and it adds 1 stop.
- So what is the real choice? **Which purchases to make.**
- Does the money matter at the end? **No**, only the count. But the money **in the middle** matters, because it decides which later purchases fit.

### Questions about the output

- At least 0 (she may stop nowhere), at most `n`.
- Her money can reach `10^9 + 10^5 · 10^9`, about `10^14`. **Use 64 bits** for the money, even though the answer itself is small.
- Is there always an answer? **Yes**, 0 stops is always allowed.

> **Note:** Questions are short but important; if one answer changes, the solution changes. If she could visit the stalls in any order, the problem would become easy: take all prizes, then the cheapest purchases. The fixed order is what makes it interesting.

Now we understand the input and the output. Let's move towards a solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
m = 5:  -6 -7          ->  0
```

**Why this example?** The case with no answer. Both purchases cost more than she has, so she stops nowhere. Our code must print 0 and not crash on an empty plan.

```text
m = 0:  -1 5           ->  1
```

**Why this example?** The order matters. The prize comes after the purchase, and with 0 rupees she cannot pay for the purchase first. So the best is 1 stop, at the prize. A program that sorts the stalls would happily say 2.

```text
m = 0:  5 -5 -1 -1 -1 -1 -1   ->  6
```

**Why this example?** It breaks the rule "stop if you can afford it". That rule stops at `5` and at `-5` (money 0), then cannot afford any `-1`: 2 stops. Skipping the `-5` leaves 5 rupees for the five `-1` stalls: 6 stops. One expensive early purchase blocked five cheap ones.

```text
m = 3:  -3 -1 -1 -1 -1  ->  3
```

**Why this example?** Here the first purchase looks fine when it comes: 3 rupees for a `-3`, leaving exactly 0. Only later do we see that the three `-1` stalls are better. The decision to stop at `-3` must be **taken back** later.

We will use the first sample, `m = 3` and `-2 4 -5 -1 -3 2 -2`, for the hand runs. It has prizes and purchases, a purchase that must be undone after it was made, and a final money that is not 0. It is also small enough to keep in our head: 7 stalls.

Some observations:

- **Prizes and free stalls are always worth a stop.** They only add money and a stamp. So the question is only about the purchases.
- A purchase that fits **now** can still be a mistake: it may eat money that several later, cheaper purchases need.
- For the future, only **two numbers** about the past matter: how many stops so far, and how much money is left. Two plans with the same count but different money: the richer one is never worse.
- So the best state after each stall is "**the most stops, and among those, the most money**".

### Brute force

Let's start from index 0, as on paper. With `n` stalls there are `2^n` sets of stops. For each set, walk the stalls in order, add the amounts, and check that the money never drops below 0. Keep the largest valid set.

```python
best = 0
for mask in range(1 << n):
    money = m
    count = 0
    ok = True
    for i in range(n):
        if mask >> i & 1:
            money += a[i]
            count += 1
            if money < 0:
                ok = False
                break
    if ok:
        best = max(best, count)
```

For 7 stalls that is 128 sets, easy. For 40 stalls it is about `10^12`, hopeless. This is our `solutions/brute.py`, run only on the small tests.

There is a smarter slow method: a table. Let `best[j]` be **the most money Tara can have after exactly `j` stops among the stalls seen so far**, or -1 if `j` stops are impossible. For a new stall with amount `g`, a plan of `j` stops can add it if `best[j] + g ≥ 0`:

```python
best = [m] + [-1] * n
for g in a:
    for j in range(n - 1, -1, -1):
        if best[j] >= 0 and best[j] + g >= 0:
            best[j + 1] = max(best[j + 1], best[j] + g)
# answer: the largest j with best[j] >= 0
```

Why store "most money" for each count? Because of the observation above: with the same count, more money is never worse for the future.

Let's fill it by hand for the first sample, `m = 3`. A dash means "impossible".

```text
stall    best[0] best[1] best[2] best[3] best[4] best[5] best[6] best[7]
start       3       -       -       -       -       -       -       -
-2          3       1       -       -       -       -       -       -
4           3       7       5       -       -       -       -       -
-5          3       7       5       0       -       -       -       -
-1          3       7       6       4       -       -       -       -
-3          3       7       6       4       1       -       -       -
2           3       7       9       8       6       3       -       -
-2          3       7       9       8       6       4       1       -
```

The largest `j` with a value is 6, with 1 rupee left: the answer 6. Look at the row for `-1`: `best[3]` became 4, not `0 - 1`, because the best 3-stop plan now is `-2, 4, -1` (money 4), not the old one with `-5`. The table quietly "undid" the `-5`.

This table is correct, and it is our TLE solution, `solutions/wrong-dp-quadratic.py`. Each stall updates every count `j`, so it costs `O(n^2)`. For our 60000-stall anti test that is about `1.8 · 10^9` updates, far too slow in Python and slow in any language.

Let's look at the **complexity boxes**:

- `O(n log n)`: one pass with a heap. That would fit easily.
- `O(n)`: one pass with `O(1)` per stall. Not likely: the row above shows that a decision far back can change, and we need to find the right one to change.
- `O(n^2)`: the table we have.

> **Note:** Don't decide yet which observation will help; look at all of them. The table's row for `-1` is a strong hint: the best plan changed by **dropping one old purchase**. If we can always tell which one, we do not need the whole table.

### Optimal

Let's try the most natural greedy first.

**Wrong turn 1: "stop if you can afford it".** Walk the stalls; stop when `money + a[i] ≥ 0`; never take a stop back. Run it on `5 -5 -1 -1 -1 -1 -1` with 0 rupees: it stops at `5` (money 5), at `-5` (money 0), and then cannot afford any `-1`. It prints 2. **But this is a wrong answer!** The answer is 6. The `-5` fitted when it came, so the rule took it, and it could never give it back. The lesson for our toolbox: **a greedy that only adds can never repair an early choice; let it take back its worst choice.**

**Wrong turn 2: "take all prizes, then the cheapest purchases".** This is the right answer when the order does not matter, and it is tempting because it looks like the lesson's sorting greedies. Run it on `-1 5` with 0 rupees: it takes the `5`, then the `-1`, and prints 2. **But this is a wrong answer too!** The `-1` comes **before** the `5`, and at that moment Tara has 0 rupees. The lesson: **sorting is only allowed when the order is ours to choose.**

So let's allow a take-back, and keep the order. The idea:

1. Walk the stalls in order and **stop at every one**: add `a[i]` to the money and count the stop.
2. If the money is still at least 0, fine.
3. If the money is now **below 0**, one stop must go. **Undo the most negative purchase taken so far** (it may be the one just taken): give its money back and uncount it.

Why does **one** undo always fix the money? Before this stall the money was at least 0. The money went below 0, so this stall was a purchase: `a[i] < 0`. The most negative purchase taken so far is at most `a[i]`. Undoing it adds back at least `|a[i]|`, so the money is at least what it was before this stall: at least 0 again.

Why is the money also fine **in the middle**, at the stalls between the undone purchase and now? Removing a purchase only **raises** the money at every later point. And the points before it do not change. So every point is still at least 0.

Why the **most negative** purchase? Removing any one stop lowers the count by exactly 1, so the count does not care which. The money does: removing the most negative purchase gives back the **most** money, and more money is never worse for the stalls still to come. This is the regret greedy of the lesson: take now, undo the worst later. The heap keeps the worst on top.

There is an even closer link to the lesson. Since prizes and free stalls are always taken, think of the money that the prizes up to stall `i` give, plus `m`, as a **budget** `B[i]` that only grows along the row. A purchase at stall `i` is then a **job of length `|a[i]|` with deadline `B[i]`**: the purchases taken up to stall `i` must cost at most `B[i]` in total. That is exactly "the most repairs before their deadlines" from the lesson, with the jobs already in deadline order, and the rule there is the same: when the clock passes the deadline, drop the **longest** job. Here the longest job is the most negative purchase.

Let's make the argument about the count a little more careful. After each stall, our plan has **the most stops possible** among the stalls seen, and among such plans, **the most money**. When a stall fits, adding it keeps both: any plan with one more stop must contain this stall, and the rest of it is a plan with our count, which has at most our money. When a stall does not fit, no plan can have one more stop (it would need more money than our plan has), and the best plan of our count either skips this stall (at most our old money) or swaps one old purchase for it, and the best such swap gives back the most negative purchase. Both cases keep the invariant. We also checked the greedy against the brute force on thousands of random small fetes.

A **recap**:

1. Walk in order; stop everywhere; add to the money; count the stop.
2. Push every purchase (`a[i] < 0`) into a **min-heap**, so the most negative is on top.
3. If the money is below 0: pop the top, subtract it from the money (that adds its size back), and uncount the stop.

The plan needs **add a purchase** and **remove the most negative purchase**: a min-heap.

Here is the pseudocode:

```text
heap = empty min-heap, stops = 0
for each stall amount g, in order:
    money = money + g
    stops = stops + 1
    if g < 0: push g into heap
    if money < 0:
        worst = pop the smallest from heap
        money = money - worst
        stops = stops - 1
return stops
```

Let's run it by hand on the first sample, `m = 3`, from index 0.

```text
stall -2:  money 3 - 2 = 1      stops 1   heap {-2}
stall 4:   money 1 + 4 = 5      stops 2   heap {-2}
stall -5:  money 5 - 5 = 0      stops 3   heap {-5, -2}
stall -1:  money 0 - 1 = -1     stops 4   heap {-5, -2, -1}
           below 0: undo -5     money 4   stops 3   heap {-2, -1}
stall -3:  money 4 - 3 = 1      stops 4   heap {-3, -2, -1}
stall 2:   money 1 + 2 = 3      stops 5   heap {-3, -2, -1}
stall -2:  money 3 - 2 = 1      stops 6   heap {-3, -2, -2, -1}
answer: 6
```

That is 6, the same as the table, and the money at the end, 1, is the same as `best[6]` in the table. Notice the undo: the `-5` was taken when it came, because it fitted exactly. One stall later it was the worst purchase in a plan that had gone below 0, so it left, and its 5 rupees paid for `-1`, `-3` and `-2` later.

Let's also run `m = 0` and `5 -5 -1 -1 -1 -1 -1`:

```text
stall 5:   money 5     stops 1   heap {}
stall -5:  money 0     stops 2   heap {-5}
stall -1:  money -1    stops 3   heap {-5, -1}
           below 0: undo -5      money 4   stops 2   heap {-1}
stall -1:  money 3     stops 3
stall -1:  money 2     stops 4
stall -1:  money 1     stops 5
stall -1:  money 0     stops 6
answer: 6
```

And `m = 0` with `-1 5`:

```text
stall -1:  money -1    stops 1   heap {-1}
           below 0: undo -1      money 0   stops 0   heap {}
stall 5:   money 5     stops 1
answer: 1
```

Here the undone purchase is the **new** one, and that is fine: it is the most negative in the heap.

One more run, `m = 3` with `-3 -1 -1 -1 -1`, where the first purchase fits exactly and is still a mistake:

```text
stall -3:  money 0     stops 1   heap {-3}
stall -1:  money -1    stops 2   heap {-3, -1}
           below 0: undo -3      money 2   stops 1   heap {-1}
stall -1:  money 1     stops 2   heap {-1, -1}
stall -1:  money 0     stops 3   heap {-1, -1, -1}
stall -1:  money -1    stops 4   heap {-1, -1, -1, -1}
           below 0: undo -1      money 0   stops 3   heap {-1, -1, -1}
answer: 3
```

The second undo removes a `-1`, and it does not matter which of the equal ones: they are the same amount. The count stays 3, the money stays 0. A brute force over all 32 sets agrees: no plan has 4 stops, because 4 purchases cost at least `3 + 1 + 1 + 1 = 6` or `1 + 1 + 1 + 1 = 4`, both more than 3.

**Compare the greedy with the table.** After every stall, the greedy's count is the largest `j` with a value in that row of the table, and the greedy's money is exactly that value. After the stall `-1` in the first sample, the table row is `3 7 6 4`, so the largest count is 3 with 4 rupees, and the greedy has 3 stops and 4 rupees. After the last stall, the row ends with `best[6] = 1`, and the greedy has 6 stops and 1 rupee. The greedy keeps only the last useful cell of each row, and the heap tells it how to move that cell when a stall does not fit. This is a good way to check a regret greedy by hand: write the table for a small case and see that the greedy walks along its edge.

**Remaining problem #1: the heap direction.** We undo the **most negative** purchase, the smallest number. That is a **min-heap** of the amounts: Python's `heapq` and Java's `PriorityQueue` as they are, and `priority_queue<long long, vector<long long>, greater<long long>>` in C++. A max-heap would undo the cheapest purchase and leave the money too low.

**Remaining problem #2: prizes in the heap.** We push only purchases. If a prize were in the heap, it would never be on top of a min-heap while a purchase is there, so it would do no harm, but it is cleaner to keep it out. And when the money goes below 0, the heap always has at least one purchase: the one just taken.

**Remaining problem #3: the size of the money.** `m` up to `10^9` plus up to `10^5` prizes of `10^9`: about `10^14`. Use `long long` in C and C++, `long` in Java. An `int` wraps around after `2147483647`, the money looks negative, and a good stop is undone.

**Remaining problem #4: "at least 0", not "above 0".** The check is `money < 0`. Ending a stop with exactly 0 rupees is allowed.

**Remaining problem #5: equal purchases.** When two purchases in the heap have the same amount, either can be undone; the count and the money come out the same. So the heap needs no tie rule, and neither does the output.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Do we walk the stalls **in input order**, without sorting? Yes.
- Do we **stop everywhere** first, and only then fix the money? Yes.
- Is the heap a **min-heap of purchases**? Yes.
- Is the check **`money < 0`**? Yes.
- Is the money **64-bit**? Yes.
- Do we undo **at most one** stop per stall? Yes: we showed one is always enough.
- Do we start a fresh heap and a fresh count for every fete? Yes: they live inside the function.

[[code-tabs]]

> **Note:** See how short the loop is: add, count, maybe undo. The real work was seeing that a purchase can be taken back later, and that the one to take back is always the most negative. When a greedy "fits now but blocks later", ask what the cheapest thing to undo is, and keep it on top of a heap.

> **Note:** The table with `best[j]` is worth writing even though it is too slow. It is a correct brute force for medium sizes, it shows the undo happening inside its rows, and comparing it with the greedy on random tests is how we gained trust in the greedy.

## Testing / Reflection

Let's watch the code on the first sample. Every stall is taken; when the money goes below 0, the worst purchase so far leaves the plan.

[[visual:fete-stalls-dry-run]]

### What is the time complexity?

Each stall is pushed at most once and popped at most once, `O(log n)` each. The time complexity is `O(n log n)` per fete, and `O(N log N)` over the file, with `N ≤ 10^5`. For our 60000-stall anti test that is at most 120000 heap operations of about 16 levels: a few million steps, against `1.8 · 10^9` for the table.

### What is the space complexity?

The heap holds the purchases currently in the plan: at most `n` values, `O(n)`. The table method also needs `O(n)` memory; it loses on time, not on memory.

### Interesting observations

- Prizes and free stalls are never undone. A stop with `a[i] ≥ 0` can only help every later point, so the heap holds only purchases.
- An undone purchase **never comes back**. When it left, it was the most negative in the plan; later stalls only make the plan more crowded, so it would be the first to go again.
- The final count is the heap size **plus the number of prizes and free stalls**. Our code just counts every stop and subtracts the undone ones, which is the same thing.
- This problem is the lesson's "most jobs before their deadlines" in disguise: purchases are jobs, their sizes are lengths, and the prizes so far build the deadlines. Seeing an old problem inside a new story is the most useful skill this chapter teaches.
- The table `best[j]` is the same DP as in the deadline problem of the previous chapter. In both problems the greedy is a fast way to read off the last useful column of that table.

### Common mistakes

- **Never undoing.** "Stop if you can afford it" fails on `5 -5 -1 -1 -1 -1 -1`. Our `trap` tests put a big purchase in front of many small ones.
- **Ignoring the order.** Sorting the amounts counts purchases that come before the prizes that pay for them. Our `order` tests put every purchase first.
- **A max-heap.** It undoes the cheapest purchase, which gives back the least money.
- **An `int` for the money.** Our `rich` tests start with `10^9` rupees and add big prizes.
- **`<=` instead of `<`.** Ending with 0 rupees is allowed.
- **Undoing a prize.** If prizes go into a max-heap by mistake, a prize can be undone, which lowers the money.
- **The `O(n^2)` table on big input.** Correct, but too slow on our 60000-stall tests.

### Edge cases our tests check

One purchase she cannot pay, a free stall with 0 rupees, money ending at exactly 0, money past `2147483647`, the largest purchase before the largest prize, a purchase that takes all `10^9` rupees, the trap `5 -5 -1 -1 -1 -1 -1`, a purchase before a prize, no stop possible, free stalls only, one purchase swapped for three, equal purchases, and `5000` small fetes in one file.

### Interview follow-ups

- "Print the stalls she stops at." Store `(amount, index)` in the heap and mark undone indices; the stops are all stalls not marked.
- "Each stop has a different number of stamps." Then a stop is no longer worth 1, and dropping the most negative purchase is no longer right; it becomes a knapsack-like problem, and the honest answer is a DP for small sizes.
- "She may also borrow up to `L` rupees." Start with `m + L` and keep the same greedy: the floor moves from 0 to `-L`.
- "She walks the row twice." Then the order is no longer fixed in the same way, and the problem changes; ask what is allowed on the second walk.
- "Answer the question for every prefix of the row." The greedy already has the answer after each stall: print the count after every step.
- "Among the plans with the most stops, print the most money she can end with." The greedy already keeps it: the money at the end of our loop is exactly that amount, by the same invariant that proved the count.

**Reflection links a new idea to an old one: when a choice fits now but may block better choices later, take it, keep it in a heap, and undo the worst one when the plan breaks; here the purchases are the lesson's jobs and the prizes build their deadlines, so the same "drop the longest" rule gives the most stops.**
