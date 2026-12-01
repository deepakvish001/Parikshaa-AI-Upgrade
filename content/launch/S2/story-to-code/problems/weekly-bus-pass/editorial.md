## Problem

**Each day has some bus trips. A ticket costs `c` per trip, and a pass costs `p` and covers every trip of one calendar week (days 1 to 7, 8 to 14, and so on; the last week may be short). For each week choose the cheaper option. Print the smallest total cost and the number of weeks that use a pass.**

```text
Input                                   Output
17 10 150                               370 1
2 2 2 2 2 0 0 3 3 3 3 3 2 2 4 4 4
```

Week 1 has 10 trips, so tickets cost 100 and beat the pass. Week 2 has 19 trips, so tickets would cost 190 and the pass at 150 wins. Week 3 is short: only days 15, 16 and 17, with 12 trips, so tickets cost 120. The total is 100 + 150 + 120 = 370, and 1 week uses a pass.

## Understand The Problem

Let's not jump to code. This is a long story with money in it, and money stories hide their rules in small words. We use the habit from the lesson: pull out the **input**, the **output** and the **rules**, and treat everything else as decoration.

> **Note:** In an interview, restate the problem in one sentence before you start: "split the days into blocks of 7, and for each block pay the smaller of tickets and pass". If the interviewer nods, you understood. If they say "not quite", you just saved twenty minutes.

Let's break the statement into its **key parts**:

- **Input:** `n`, `c` and `p` on the first line, then `n` numbers: the trips of each day, from day 1 to day `n`.
- **Output:** **two numbers** on one line: the smallest total cost, and how many weeks use a pass. It is easy to print only the first one; the second one is part of the answer too.
- **Rule 1:** a ticket is for **one trip** and costs `c`.
- **Rule 2:** a pass is for **one calendar week** and costs `p`, however many trips that week has.
- **Rule 3:** the weeks are **fixed**: days 1 to 7, then 8 to 14, and so on. We cannot start a week on any day we like.
- **Rule 4:** if `n` is not a multiple of 7, **the last week is short**, and its pass still costs the full `p`.
- **Rule 5:** on a **tie** (tickets cost exactly `p`), Kiran buys tickets, so that week is **not** a pass week.

Kiran, the courier office and Bengaluru are decoration. They do not change the maths. The words that matter are "per trip", "calendar week", "the last week is short" and "exactly the same".

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long tripsInWeek(const vector<int>& trips, int w) {
    // total trips of week w (counted from 0)
}

long long cheapestTotal(const vector<int>& trips, long long c, long long p) {
    // for each week: the cheaper of c * trips and p, added up
}

int passWeeks(const vector<int>& trips, long long c, long long p) {
    // how many weeks have p strictly cheaper than the tickets
}
```

We don't know the bodies yet. But we know what goes in (the array of trips and two prices), what comes out (two numbers), and that one small job, "the trips of one week", is used by both bigger jobs.

### Questions about the days

- Can `n` be smaller than 7? **Yes**. Then there is only one week, and it is short.
- Is `n` always a multiple of 7? **No**. This is the trap of rule 4.
- Can a day have 0 trips? **Yes**. A whole week can have 0 trips, and then it costs 0: tickets for no trips are free, and we never buy a pass we do not need.
- How many trips can a day have? **Up to 1000**, so a week has at most 7000 trips.

### Questions about the prices

- How big can `c` and `p` be? **Up to 10^9 each.**
- How big can the ticket cost of one week be? `c × 7000` can be **7·10^12**. That is far beyond the `int` limit of about 2.1·10^9, so even the multiplication must be done in 64 bits.
- How big can the total be? Each week costs at most `p ≤ 10^9`, and there are at most 14,286 weeks, so the total can reach about **1.4·10^13**. It needs `long long` (C++) or `long` (Java).

> **Note:** This is the lesson's constraint check in action. Multiply the biggest values: `10^9 × 7000` and `10^9 × 14286`. Both are bigger than `2^31 - 1`, so the type is decided before we write a single loop.

### Questions about the output

- Two numbers, on one line, separated by a space.
- The count is the number of **weeks** with a pass, not the number of days.
- On a tie the cost is the same either way, but the count must not include that week.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

The lesson's best habit: **solve a small example by hand first.** Let's draw the days as boxes and put a line after every 7th box.

```text
n = 17, c = 10, p = 150
day:    1 2 3 4 5 6 7 | 8 9 10 11 12 13 14 | 15 16 17
trips:  2 2 2 2 2 0 0 | 3 3  3  3  3  2  2 |  4  4  4
week:   1             | 2                  | 3 (short)
```

**Why this example?** It has all three kinds of week: one where tickets win, one where the pass wins, and a short last week. It is small enough to keep in your head, and the numbers are easy to multiply by 10.

Week 1: 10 trips, tickets 100, pass 150, so tickets. Week 2: 19 trips, tickets 190, pass 150, so the pass. Week 3: 12 trips, tickets 120, pass 150, so tickets. Total 370, one pass week.

```text
n = 8, c = 5, p = 35
trips:  1 1 1 1 1 1 1 | 9
```

**Why this example?** It checks two rules at once. Week 1 has 7 trips, and tickets cost 35, exactly the pass: a tie, so tickets and no pass. Week 2 is a single day, and its 9 trips cost 45, so the pass wins even for one day. The answer is `70 1`.

```text
n = 7, c = 10, p = 60
trips:  1 1 1 1 1 1 1
```

**Why this example?** Every single day is cheap: one trip costs 10, far less than 60. But the whole week costs 70, which is more than the pass. So the answer is `60 1`. This is the example that shows why we must think in weeks, not days.

We will use the first example for our hand run, because it has every kind of week.

Some observations:

- **The weeks do not affect each other.** Buying a pass in week 2 changes nothing about week 3. So the best plan is just the best choice for each week, added up.
- Inside one week only the **total trips** matter. The tickets cost `c × (trips of the week)`, whatever the split between days.
- The number of weeks is `n / 7` rounded **up**. In whole numbers that is `(n + 6) / 7`, the same round-up trick as in the lesson's water tank.
- Week `w`, counted from 0, starts at array index `7w`. It ends at index `7w + 6`, or at `n - 1` if that comes first.

### Brute force

The most direct idea does not use the first observation at all. A plan says, for every week, "pass" or "tickets". With `W` weeks there are `2^W` plans. We can try them all, add up the cost of each, and keep the cheapest one; among plans with the same cost, we keep the one with the fewest passes, because a tie means tickets.

```python
weeks = [trips[i:i + 7] for i in range(0, n, 7)]
best = None
for mask in range(1 << len(weeks)):
    cost, passes = 0, 0
    for w in range(len(weeks)):
        if mask >> w & 1:
            cost += p
            passes += 1
        else:
            cost += c * sum(weeks[w])
    if best is None or (cost, passes) < best:
        best = (cost, passes)
```

This is correct, and it is a good way to check a faster idea on small tests. But it is hopeless here. With `n = 10^5` there are about 14,286 weeks, and `2^14286` plans is more than the number of atoms in the universe. Even 40 weeks would already be about 10^12 plans.

Notice also that the slicing `trips[i:i + 7]` handles the short last week by itself: a slice that runs past the end just stops. In C++ and Java we have to do that cut ourselves.

### Optimal

The first observation removes all that work. Since the weeks are independent, the cheapest plan picks the cheaper option in each week, separately. There is nothing to try: each week has exactly one best choice.

So the plan in plain words is:

1. Count the weeks: `weeks = (n + 6) / 7`.
2. For each week `w` from 0 to `weeks - 1`, add up its trips: indexes `7w` up to `7w + 6`, but never past `n - 1`.
3. Tickets cost `ticket = c × wt`. The week costs the smaller of `ticket` and `p`.
4. Add that to `total`. If `p < ticket`, strictly, count one pass week.

The small job of step 2 is its own function, `tripsInWeek`. It is the only place that knows about the short last week:

```python
def trips_in_week(trips, w):
    n = len(trips)
    start = 7 * w
    end = start + 7
    if end > n:
        end = n
    s = 0
    for i in range(start, end):
        s += trips[i]
    return s
```

Then the total and the count each call it once per week:

```python
def cheapest_total(trips, c, p):
    weeks = (len(trips) + 6) // 7
    total = 0
    for w in range(weeks):
        wt = trips_in_week(trips, w)
        ticket = c * wt
        best = ticket if ticket <= p else p
        total += best
    return total
```

Let's run it by hand on the first example, starting from index 0:

- `weeks = (17 + 6) / 7 = 23 / 7 = 3`.
- `w = 0`: `start = 0`, `end = 7`. Trips at indexes 0 to 6: `2 + 2 + 2 + 2 + 2 + 0 + 0 = 10`. `ticket = 10 × 10 = 100`. Is `100 ≤ 150`? Yes, so `best = 100`, `total = 100`.
- `w = 1`: `start = 7`, `end = 14`. Trips at indexes 7 to 13: `3 + 3 + 3 + 3 + 3 + 2 + 2 = 19`. `ticket = 190`. Is `190 ≤ 150`? No, so `best = 150`, `total = 250`. And `150 < 190`, so this is a pass week.
- `w = 2`: `start = 14`, `end = 21`, but `21 > 17`, so `end = 17`. Trips at indexes 14 to 16: `4 + 4 + 4 = 12`. `ticket = 120`. Is `120 ≤ 150`? Yes, so `best = 120`, `total = 370`.

The answer is `370 1`, the same as the expected output.

> **Note:** Watch the indexes. Day 1 is index 0, so week 1 is indexes 0 to 6, and day 15 is index 14. Mixing up "day number" and "array index" is the most common off-by-one in this problem. Write both on your drawing.

A wrong turn worth seeing: a common first try reads "the pass is for the week" and then compares **each day** with the pass: `total += min(c × trips[i], p)`. On the third example every day costs 10, which is less than 60, so this code never buys a pass and prints `70 0`. The real answer is `60 1`. **Lesson: compare things over the same span the story uses. A weekly price must be compared with a weekly cost.**

A second wrong turn: `weeks = n / 7`. For `n = 17` that is 2, so days 15 to 17 are never paid for, and the first sample prints `250 1`. Integer division rounds **down**; here we need it to round **up**. **Lesson: when the last group can be partial, count groups with `(n + k - 1) / k`.**

A third one, quieter: `int total`. Every test with small prices passes. Then a test with `p = 10^9` and three pass weeks gives `3·10^9`, which does not fit in an `int`, and the program prints a negative number. **Lesson: read the constraints, multiply the biggest values, and pick the type before you write the loop.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the number of weeks round up? `(n + 6) / 7` gives 1 for `n = 1`, 1 for `n = 7`, 2 for `n = 8`.
- Does `tripsInWeek` stop at `n`? Yes, `end` is cut to `n` before the loop.
- Are `wt`, `ticket` and `total` 64-bit in C++ and Java? Yes. `c` is `long long` / `long`, so `c * wt` is computed in 64 bits.
- Is a tie counted as tickets? Yes: `best` uses `ticket <= p`, and the pass count uses `p < ticket`.
- Do we print both numbers, with one space between them? Yes.

[[code-tabs]]

Notice how short each function is. The real work was in thinking: seeing that weeks are independent, and finding the three traps before they found us.

## Testing / Reflection

Let's watch the code on the first sample, week by week: the trips of the week, the ticket cost against the pass, and the running total.

[[visual:bus-pass-dry-run]]

### What is the time complexity?

`cheapestTotal` visits each week once, and `tripsInWeek` reads at most 7 days of that week, so every day is read once: `O(n)`. `passWeeks` does the same again, another `O(n)`. The total time complexity is `O(n)`, with about `2n` additions, which is tiny for `n = 10^5`.

### What is the space complexity?

`O(n)` for the array of trips, which the input needs anyway. The functions use `O(1)` extra: a few counters.

### Interesting observations

- The brute force had `2^W` plans because it treated the weeks as one big choice. The moment we saw that the weeks are **independent**, the big choice broke into `W` small ones. Breaking a choice into independent parts is one of the most useful ideas in problem solving.
- The short last week needed only one line, `if end > n: end = n`, but that line lives in one place. Because `tripsInWeek` is its own function, `cheapestTotal` and `passWeeks` both get it right for free.
- `(n + 6) / 7` is the same round-up as in the lesson's water tank: whole groups of a size, where a partial group still counts.
- `passWeeks` calls `tripsInWeek` again, so we add up the trips twice. We could compute both answers in one loop, but two small clear functions are easier to check, and the cost is only a second `O(n)` pass.
- The tie rule changes nothing about the total, only the count. A problem with two outputs can hide a trap in the second one.

### Common mistakes

- Comparing each day with the pass instead of each week.
- Counting weeks with `n / 7` and dropping the short last week.
- Keeping the total, or `c × trips`, in `int`.
- Counting a tie week as a pass week.
- Mixing day numbers with array indexes, so week 2 starts at index 8 instead of 7.

### Edge cases our tests check

`n` below 7, exactly 7, and one past a multiple of 7; a short last week of 1 day that needs the pass; a week of many cheap days that needs the pass; tie weeks; weeks with 0 trips; a pass cheaper than one ticket; the largest prices with 1000 trips a day, where the total passes 10^13; and 10^5 days in one test.

### Interview follow-ups

- "What if the pass could start on any day, covering 7 days in a row?" Then the weeks are no longer fixed and no longer independent. The choice for today depends on what we chose before. That needs dynamic programming, a later topic.
- "What if there is also a monthly pass?" With fixed calendar months that contain whole weeks, each month chooses between its weeks' best and the monthly pass, and the same independence idea works one level up.
- "Can you do it in one pass over the array?" Yes: keep a running sum of the current week, and close the week every 7 days and once more at the end. That end check is the same trap as the short last week.

**Reflection links a new idea to an old one: the round-up `(n + 6) / 7` from the lesson told us how many weeks there are, and seeing that the weeks are independent turned a choice among 2^W plans into one easy choice per week.**
