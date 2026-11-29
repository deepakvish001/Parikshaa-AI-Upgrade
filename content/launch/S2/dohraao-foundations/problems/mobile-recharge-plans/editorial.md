## Problem

**There are `k` recharge plans, each with a price and a number of days. A customer with a budget and a need picks one plan and buys it again and again until at least `need` days are covered. Print the cheapest total cost that is at most the budget, or `NONE`.**

```text
Input          Output
3 2            298
149 28         95
399 84
19 1
400 30
100 5
```

For the first customer, the 28-day plan is bought twice (56 days, ₹298), the 84-day plan once (₹399), and the 1-day plan 30 times (₹570, over the budget). The cheapest that fits is 298. For the second customer, only the 1-day plan fits: 5 times ₹19 is ₹95.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later. This chapter asks for Polya's four steps on every problem: understand, plan, code, check. We start with step one.

> **Note:** This is a revision problem, so the statement does not name the tool. Read the numbers before the story: `k ≤ 50` plans is tiny, but prices, days and needs go up to `10^9`. Small counts with huge values usually mean the loops are easy and the **arithmetic** is where the bugs hide.

Let's break the statement into its **key parts**:

- The customer uses **one plan only**, repeated. Plans are never mixed.
- The days bought must be **at least** the need. Buying more than needed is fine; buying less is not.
- The number of recharges is `need / days` rounded **up**.
- Total cost = **price × number of recharges**.
- A plan fits when its total is **at most** the budget: equal to the budget is fine.
- We print the **cheapest fitting total**, or `NONE`.

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read k and t, read the k plans
    // for each customer: read budget and need
    //     for each plan: recharges = need / days rounded up, cost = price * recharges
    //     keep the cheapest cost that is <= budget
    //     print it, or NONE
    return 0;
}
```

The shape is already most of the solution. The questions decide the details.

### Questions about the plans

- How many? **1 to 50.**
- Range of a price? **1 to `10^9` rupees.**
- Range of the days? **1 to `10^9`.** A 1-day plan is allowed.
- Can two plans be the same? **Yes**, it does not matter.

### Questions about the customers

- How many? **Up to `2·10^4`.**
- Range of the budget and the need? **1 to `10^9` each.**
- Can no plan fit? **Yes**, then we print `NONE`.

### Questions about the arithmetic

- How many recharges at most? A need of `10^9` with a 1-day plan needs `10^9` recharges.
- How big can a cost be? `10^9` recharges times a price of `10^9` is **`10^18`**. That is far above an `int` (about `2.1·10^9`), but below the `long long` limit of about `9.2·10^18`. So every cost is `long long` (Java `long`).
- Is even `need + days - 1` safe in an `int`? **No**: it can be `2·10^9 - 1`, just above the `int` limit.

> **Note:** "What is the biggest number my code computes, not just reads?" is the overflow question. Here we read nothing above `10^9`, but we compute `10^18`. Write that number down before choosing a type.

### Questions about the output

- One line per customer: a number or `NONE`.
- On a tie between plans we print the cost, which is the same, so ties do not matter.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

This is step two of Polya: the plan. Let's look at a few examples first.

```text
plans 149/28, 399/84, 19/1;  budget 400, need 30   ->  298
```

**Why this example?** The 28-day plan does not cover 30 days once, so it is bought twice. The cheapest plan per day (84 days for ₹399) is not the cheapest here. And one plan, 30 × ₹19, is over the budget.

```text
same plans;  budget 100, need 5   ->  95
```

**Why this example?** A small need. The long plans are wasted: one 28-day recharge already costs ₹149, over the budget. Only the short plan fits.

```text
plans 1000000000/1, 5/7;  budget 1000000000, need 1000000000   ->  714285715
```

**Why this example?** The first plan costs `10^9 · 10^9 = 10^18`, far over the budget, and only a 64-bit number holds it. The second plan needs `142857143` recharges (`10^9 / 7` rounded up), which is `714285715` rupees.

We will use the first two examples, the first sample, for our hand run.

Some observations:

- For one plan the cost is a **single formula**: price × (need / days rounded up). No loop is needed for it.
- There are only 50 plans, so for every customer we can simply **try all of them**: `50 · 2·10^4 = 10^6` formulas in total.
- The plan with the most days per rupee is **not** always the answer. Rounding up wastes days, and for a small need a short plan wastes fewer.
- "At most the budget" is a filter, and "cheapest" is a minimum over the plans that pass it.

### Brute force

The story itself is a plan: for each plan, buy recharges one at a time until the days are covered, adding the price each time.

```python
for price, days in plans:
    covered, cost = 0, 0
    while covered < need:
        covered += days
        cost += price
    if cost <= budget and (best is None or cost < best):
        best = cost
```

This is correct and easy to trust, so it is a good checker. But a need of `10^9` with a 1-day plan makes the `while` loop run `10^9` times, for one plan of one customer.

### Optimal

The loop only counts how many times `days` fits into `need`, rounding up. That is a division:

- `need / days` with whole numbers rounds **down**: `30 / 28 = 1`.
- To round **up**, add `days - 1` first: `(need + days - 1) / days`. For `30` and `28`: `(30 + 27) / 28 = 57 / 28 = 2`. For `56` and `28`: `(56 + 27) / 28 = 83 / 28 = 2`, still 2, because 56 is exactly two plans.

Why does it work? If `need` is an exact multiple of `days`, adding `days - 1` is not enough to reach the next multiple, so the answer does not change. If it is not, the remainder plus `days - 1` is at least `days`, so the result goes up by exactly one.

```python
def times_needed(need, days):
    return (need + days - 1) // days


def cheapest(prices, days, budget, need):
    best = -1
    for p in range(len(prices)):
        times = times_needed(need, days[p])
        cost = times * prices[p]
        if cost <= budget and (best == -1 or cost < best):
            best = cost
    return best
```

We start `best` at `-1`, a value no real cost can have, and read it as "nothing fits yet". At the end, `-1` becomes `NONE`.

Let's run it by hand on the first customer, budget 400 and need 30, starting from plan 0:

- Plan 0, ₹149 for 28 days: `times = (30 + 27) / 28 = 2`, `cost = 298`. `298 ≤ 400` and nothing fits yet, so `best = 298`.
- Plan 1, ₹399 for 84 days: `times = (30 + 83) / 84 = 1`, `cost = 399`. It fits, but `399` is not below `298`. `best` stays 298.
- Plan 2, ₹19 for 1 day: `times = 30`, `cost = 570`. Over the budget.

The answer is 298. And the second customer, budget 100 and need 5:

- Plan 0: `times = (5 + 27) / 28 = 1`, `cost = 149`. Over the budget.
- Plan 1: `times = 1`, `cost = 399`. Over the budget.
- Plan 2: `times = 5`, `cost = 95`. It fits, so `best = 95`.

The answer is 95. Both match the expected output.

> **Note:** A formula with a "+ something" trick deserves two hand checks: one where the division is exact and one where it is not. Exact cases are where a wrong ceiling formula like `need / days + 1` gives itself away.

Let's recap what we found:

1. The number of recharges is `(need + days - 1) / days`, rounding up with whole numbers.
2. The cost of a plan is that times its price, in 64-bit.
3. With 50 plans, every customer can try every plan.
4. Keep the cheapest cost that is at most the budget, with `-1` as "none yet".

Now the wrong turns, because each one is a real mistake.

**Wrong turn 1: rounding down.** Writing `need / days` gives 1 recharge of the 28-day plan for 30 days, which leaves 2 days uncovered, and a cost of 149 instead of 298. Worse, for a need of 5 days it gives 0 recharges and a cost of 0, which "fits" every budget. **Lesson: whole-number division rounds down. When the story says "at least", you need to round up.**

**Wrong turn 2: `int` arithmetic.** In Java, `int cost = ((need + days - 1) / days) * price;` breaks twice. First, `need + days - 1` can pass `2^31 - 1`. Second, `10^9` recharges at ₹`10^9` is `10^18`, which wraps around to `-1486618624`. A negative cost is below every budget and below every real cost, so it wins. **Lesson: make the variables 64-bit before the first multiplication, not after: `long cost = times * price` with `times` and `price` already `long`.**

**Wrong turn 3: picking the "best value" plan.** A shopper often picks the plan with the most days per rupee and stops there. On the first sample that is the 84-day plan (84 / 399 is about 0.21 days per rupee, the 28-day plan about 0.19), so the first customer would pay 399 instead of 298. For the second customer it is over the budget altogether. **Lesson: a rule of thumb is not the definition. The statement asks for the cheapest total, so compute the total of every plan.**

**Wrong turn 4: `<` instead of `≤`.** "At most the budget" includes the budget itself. A customer with ₹298 and a need of 30 can buy the 28-day plan twice. Our tests have budgets exactly equal to a plan's cost.

**Wrong turn 5: a floating-point ceiling.** `ceil(need / (double) days)` works for most values, but it brings rounding errors into a problem that has none. The whole-number formula is exact for every input, and it is the habit to keep.

## Writing The Solution

This is step three: code. If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are `price`, `days`, `need`, `budget`, `times` and `cost` all 64-bit? Yes: `long long` in C++, `long` in Java. Python integers have no limit, and the JavaScript reference uses `BigInt`, because a JavaScript number is exact only up to about `9·10^15`.
- Is the ceiling `(need + days - 1) / days`? Yes, in one small function.
- Is the filter `cost <= budget`, with `<=`? Yes.
- Does `best` start at `-1`, and does `-1` print as `NONE`? Yes.
- Does every customer start with a fresh `best`? Yes, `best` is made inside `cheapest`, once per customer.
- Is the output built once? Yes, `2·10^4` lines.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

This is step four: check. Let's watch the code on the first sample: every customer tries every plan, and the best fitting cost is kept.

[[visual:mobile-recharge-plans-dry-run]]

### What is the time complexity?

Each customer tries `k` plans with one formula each, so the time complexity is `O(k · t)`, at most `50 · 2·10^4 = 10^6` steps, plus `O(k)` to read the plans.

### What is the space complexity?

`O(k)` for the plans. Customers are answered one by one and not stored.

### Interesting observations

- The **sizes** decided the plan: 50 plans is small enough to try them all for every customer. If there were `10^5` plans and `10^5` customers, trying all pairs would be too slow, and we would need a smarter idea from a later stage.
- The ceiling trick `(a + b - 1) / b` is one of the most used lines in competitive programming. It works for any positive `a` and `b`.
- A **sentinel** value like `-1` is a clean way to say "nothing found yet", as long as no real answer can ever equal it. Costs are always at least 1 here.
- The greedy "best value" rule fails because of **rounding up**: the plan that is cheapest per day can waste many days.

> **Note:** Interleaving helps memory. This problem mixes three earlier tools: a function with a clear job (`timesNeeded`), the 64-bit rule from S1, and a running minimum with a filter from the traversal chapter. Name the three tools aloud after you solve it.

### Common mistakes

- Rounding down with `need / days`.
- `int` for the cost, or for `need + days - 1`.
- The "best value per rupee" plan instead of the cheapest total.
- `cost < budget` instead of `cost <= budget`.
- Starting `best` at 0, so 0 is printed when nothing fits.
- Using `need / days + 1` as the ceiling, which is one too many when the division is exact.

### How can we test it ourselves?

The recharge-by-recharge loop is a perfect checker when the needs are small, say up to 100. Make random small plans and customers, and compare the outputs. Add budgets that are exactly equal to some plan's cost and budgets that are one rupee less, where `<` and `≤` differ. Then test one case by hand with `10^9` everywhere, and check that the cost is `10^18` and not a negative number.

### Edge cases our tests check

A single plan, a need covered exactly by whole recharges, a need just one day over, needs smaller than every plan's days, 1-day plans with a need of `10^9`, costs of `10^18`, budgets exactly equal to a cost and one below it, customers for whom nothing fits, and plans where the best value per rupee is not the cheapest total.

### Interview follow-ups

- "Also print which plan to buy." Keep the index of the plan that set `best`; on a tie, keep the first one.
- "The customer can mix two different plans." Now it is a real optimisation over combinations; with small needs it becomes a classic problem for a later stage.
- "Plans are given in months, needs in days." Convert both to one unit first, then the same formula works.
- "There are `10^5` plans." Then a plan that is both more expensive and shorter than another is never needed, and the remaining ones can be searched faster after sorting.

**Reflection links a new idea to an old one: the S1 overflow rule chose `long long`, a small function made the round-up division clear, and the running minimum from array traversal, with a budget filter, picked the cheapest plan for every customer.**
