## Problem

**A stall runs for `n` days, and each day has a cost and an earning. The profit of a day is earning minus cost. Print the total profit (it may be negative), the best day (the largest profit, the first one on a tie), and the longest run of days in a row with profit greater than 0.**

```text
Input                                 Output
8                                     330 4 5
100 200 150 300 100 100 250 50
180 150 150 420 160 130 300 90
```

The profits are `80 -50 0 120 60 30 50 40`. They add up to 330. Day 4 has the largest profit, 120. Day 3 only breaks even, so it is not a profit day, and the longest run is days 4 to 8: 5 days.

## Understand The Problem

Let's not jump to code. This story asks three questions at once, and each one has its own small trap. We use the habit from the lesson: pull out the **input**, the **output** and the **rules**, and treat everything else as decoration.

> **Note:** In an interview, when a problem asks several questions, number them and solve them one at a time. Three small correct functions are easier to write and to test than one big loop that does everything.

Let's break the statement into its **key parts**:

- **Input:** `n`, then a line of `n` costs, then a line of `n` earnings. Day `i` has cost `c_i` and earning `e_i`.
- **Output:** **three numbers** on one line: the total profit, the best day's **number**, and the longest run.
- **Rule 1:** the profit of a day is `earning − cost`. It can be **negative** (a slow day) or **exactly 0** (a day that only covers its costs).
- **Rule 2:** the total is the sum of all profits, and it **may be negative**.
- **Rule 3:** the best day has the **largest** profit. On a tie, the **first** such day. Days are numbered from 1.
- **Rule 4:** a run is days **in a row** with profit **greater than 0**. A day with profit 0 is **not** a profit day: it breaks the run.

Asha, Jaipur and the chaat are decoration. The words that matter are "may be negative", "first of them", "in a row" and "greater than 0".

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<long long> buildProfit(const vector<long long>& cost, const vector<long long>& earn) {
    // box i = earn[i] - cost[i]
}

long long totalProfit(const vector<long long>& profit) { /* sum */ }
int bestDayIndex(const vector<long long>& profit)      { /* first index of the largest */ }
int longestRun(const vector<long long>& profit)        { /* most days in a row with profit > 0 */ }
```

We don't know the bodies yet. But we know the plan has two layers: first turn two arrays into one array of profits, then ask three questions about that one array. This is how the lesson's "pull out the rules" becomes code: each rule gets its own small function.

### Questions about the days

- Can `n` be 1? **Yes**. Then that day is the best day, and the run is 1 or 0.
- Can every day be a loss? **Yes**. Then the total is negative, the best day is the smallest loss, and the run is 0.
- Can every day be a profit? **Yes**. Then the run is all `n` days, and it ends on the last day.

### Questions about the money

- Can a cost or an earning be 0? **Yes**. Both go from 0 to 10^9.
- How big can one profit be? Between **-10^9 and 10^9**. That fits in an `int`.
- How big can the total be? `3·10^4 × 10^9 = 3·10^13`, in either direction. That does **not** fit in an `int`. We use `long long` (C++) or `long` (Java).

> **Note:** "One day fits in `int`" is the trap. The lesson's rule is to look at what you **add up**, not at one input number. Here even 3 good days of 10^9 each give `3·10^9`, more than the `int` limit of about 2.1·10^9.

### Questions about the output

- The best day is printed as a **day number**, so `index + 1`.
- If no day has a profit, the run is 0, not "no answer".
- The total is printed as it is, with a minus sign if it is negative.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

The lesson's best habit: **solve a small example by hand first.** Let's write the profit of each day under it.

```text
day:     1    2    3    4    5    6    7    8
cost:  100  200  150  300  100  100  250   50
earn:  180  150  150  420  160  130  300   90
profit: 80  -50    0  120   60   30   50   40
```

**Why this example?** It has a loss, a break-even day, a clear best day, and a long run that ends on the very last day. Every rule is used, and the numbers are round enough to add in your head.

Total: `80 − 50 + 0 + 120 + 60 + 30 + 50 + 40 = 330`. Best day: 120 on day 4. Runs: day 1 alone (length 1), then day 2 is a loss, day 3 is 0, then days 4 to 8 (length 5). The answer is `330 4 5`.

```text
cost:  10 10 10 10
earn:   5  7  7  3
profit: -5 -3 -3 -7
```

**Why this example?** Every day is a loss. The total is `-18`. The largest profit is `-3`, shared by days 2 and 3, and the first is day 2. No day is above 0, so the run is 0. This checks negatives, a tie, and the empty run, all at once.

```text
cost:  5 5 5 5 5 5
earn:  6 6 5 6 6 6
profit: 1 1 0 1 1 1
```

**Why this example?** The break-even day 3 sits between two runs. If it counted as a profit day, the run would be 6; the right answer is 3. And the longer run ends on the last day, which catches the second trap below.

We will use the first example for our hand run, because it has every kind of day.

Some observations:

- Once we have the profit array, the three questions are **independent**. Each one is a single walk over the array.
- The total is a **running sum**. It starts at 0, and that is right even when all profits are negative: the sum of no days is 0.
- The best day is the same job as "the biggest of a few numbers": keep the index of the best so far, and move only on a **strictly** bigger value, so the first of tied days stays.
- The run is a **counter that can reset**. It grows by 1 on a profit day and falls back to 0 on any other day. The answer is the largest value this counter ever reaches.

### Brute force

The most direct idea for the run: try every day as a start, and walk forward while the profit stays above 0. The length of the longest walk is the answer.

```python
longest = 0
for s in range(n):
    e = s
    while e < n and profit[e] > 0:
        e += 1
    longest = max(longest, e - s)
```

For the best day the direct idea is just as simple: the best day is the first day `i` that no other day beats, so for each `i` check every `j`.

Both are correct and easy to trust, which is why our `brute.py` uses them as a checker. But both can be `O(n^2)`. When every day is a profit, the walk from day 1 takes `n` steps, the walk from day 2 takes `n − 1`, and so on: about `n^2 / 2` steps. With `n = 3·10^4` that is `4.5·10^8`, too slow in Python, and it wastes work everywhere: the walk from day 5 repeats almost all of the walk from day 4.

### Optimal

The waste in the brute force gives the idea. When we walk from day 4 and then from day 5, we learn the same thing twice. Instead, let's walk **once**, from left to right, and keep one number: `run`, the number of profit days in a row that **end today**.

- If today has profit greater than 0, the run that ended yesterday gets one day longer: `run = run + 1`.
- Otherwise the run is broken: `run = 0`.

The longest run is the largest value `run` ever takes. So every day, after updating `run`, we update `longest`:

```python
def longest_run(profit):
    longest = 0
    run = 0
    for i in range(len(profit)):
        if profit[i] > 0:
            run += 1
        else:
            run = 0
        longest = run if run > longest else longest
    return longest
```

The total and the best day are one walk each:

```python
def total_profit(profit):
    total = 0
    for x in profit:
        total += x
    return total

def best_day_index(profit):
    best = 0
    for i in range(1, len(profit)):
        if profit[i] > profit[best]:
            best = i
    return best
```

Let's run `longest_run` by hand on the first example, starting from index 0. `run = 0`, `longest = 0`.

- `i = 0`, profit 80: `80 > 0`, so `run = 1`. `longest = 1`.
- `i = 1`, profit -50: not above 0, so `run = 0`. `longest` stays 1.
- `i = 2`, profit 0: `0 > 0`? **No**, so `run = 0`. `longest` stays 1.
- `i = 3`, profit 120: `run = 1`. `longest` stays 1.
- `i = 4`, profit 60: `run = 2`. `longest = 2`.
- `i = 5`, profit 30: `run = 3`. `longest = 3`.
- `i = 6`, profit 50: `run = 4`. `longest = 4`.
- `i = 7`, profit 40: `run = 5`. `longest = 5`.

The loop ends and we return 5. Together with the total 330 and the best day `3 + 1 = 4`, the output is `330 4 5`.

> **Note:** Look at the last step. The run reached 5 on the very last day, and `longest` learned about it **on that same day**, inside the loop. That is why we update `longest` every day, not only when a run breaks.

A wrong turn worth seeing: a common first try updates `longest` only when a run **ends**: "on a loss day, compare `run` with `longest`, then reset". It feels natural, because that is the moment a run is complete. But the last run never meets a loss day; it meets the end of the array. On the first example this code prints a run of 1, because the run of 5 is still open when the loop stops. **Lesson: when you close something on an event, ask what happens if the event never comes. Either check once more after the loop, or update on every step.** We chose to update on every step, so there is nothing to forget.

A second wrong turn: `if profit[i] >= 0`. It reads like "not a loss". On the first example it lets day 3 join the run and prints 6 instead of 5, and on the third example it prints 6 instead of 3. **Lesson: copy the comparison from the statement word for word. "Greater than 0" is `> 0`.**

A third one: `int total`. Each profit fits in `int`, so this looks safe, and every small test passes. Then three days of `10^9` profit give `3·10^9`, the `int` wraps around, and the "total" comes out negative. **Lesson: choose the type for the sum, not for one value.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the profit `earn[i] − cost[i]`, in that order? A profit is what you earn minus what you spend.
- Is `total` 64-bit in C++ and Java? Yes, `long long` / `long`.
- Does `bestDayIndex` start at index 0 and move only on `>`? Yes, so the first of tied days wins.
- Does the run test use `> 0`, so a day with profit 0 resets it? Yes.
- Is `longest` updated inside the loop, on every day? Yes, so the last run is counted.
- Do we print `index + 1` for the best day? Yes.

[[code-tabs]]

Notice how short each function is. The real work was in thinking: one array of profits, three small walks, and the three traps found before the code.

## Testing / Reflection

Let's watch `longestRun` on the first sample, day by day: the profit, the current run, and the longest run so far.

[[visual:stall-run-dry-run]]

### What is the time complexity?

`buildProfit` is one pass, and so are `totalProfit`, `bestDayIndex` and `longestRun`. Four passes of `n` steps each is `O(n)`. The time complexity is `O(n)`, and we cannot do better, because every day must be read.

### What is the space complexity?

`O(n)` for the profit array, on top of the two input arrays. The three questions use `O(1)` extra each. We could skip the profit array and compute `earn[i] − cost[i]` inside each walk, but the extra array keeps every function about one idea.

### Interesting observations

- The brute force walked from every start and repeated itself. The optimal walk keeps **what it already knows**, the run that ends today, and extends it by one day. This "carry the answer for the prefix and extend it" idea comes back again and again, later as prefix sums and dynamic programming.
- Updating `longest` on every step removes a whole class of bugs: there is no "after the loop" case left to forget.
- The total started at 0, and that is right even for all-loss days. The best day started at **index 0**, a real day, not at profit 0, because profits can be negative. Two different starting values, each chosen for a reason.
- Days that break even matter twice: they do not join a run, and they can still be the best day when every other day is a loss.
- Splitting the story into four small functions made each trap live in exactly one place: the sign in `buildProfit`, the type in `totalProfit`, the tie in `bestDayIndex`, the reset and the last run in `longestRun`.

### Common mistakes

- Counting a day with profit 0 in the run (`>= 0`).
- Checking the run only when it breaks, so a run that reaches the last day is lost.
- Keeping the total in `int`.
- Starting the best day at "profit 0" instead of at index 0, so an all-loss mela has no best day.
- Using `>=` for the best day, which reports the last of tied days.
- Printing the index of the best day instead of its number.

### Edge cases our tests check

One day that breaks even; every day a profit; every day a loss; every day breaking even; a 0-profit day between two runs; the longest run in the middle and at the end; runs of length 1; ties for the best day; totals of `3·10^9` and `−3·10^9`; and 30,000 days with big values.

### Interview follow-ups

- "Can you also print where the longest run starts?" Remember the day when `run` became 1, and copy it whenever `longest` changes.
- "What is the best total of any run of days in a row, not just the longest?" That is the maximum subarray sum. The same carry-and-extend idea works: keep the best sum that ends today.
- "Can you do all three in one loop?" Yes, the three walks do not depend on each other, so one loop can update the total, the best index and the run together. Keeping them apart is a choice for clarity, not for speed.

**Reflection links a new idea to an old one: the running total and the "biggest so far" from earlier chapters meet a new friend, the counter that resets, and updating it on every step is what keeps the last run from slipping away.**
