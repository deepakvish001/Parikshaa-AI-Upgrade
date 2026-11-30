## Problem

**A library charges 2 rupees for each of the first 7 late days, 5 rupees for each of days 8 to 30, and 10 rupees for every later day, but never more than the price of the book. For each of `q` returns, print the fine.**

```text
Input          Output
6              0 10 14 19 129 150
0 50
5 200
7 200
8 200
30 500
45 150
```

A book on time pays 0. A book 8 days late pays 7 × 2 for the first week and 5 for day 8, so 19. A book 45 days late would pay 279 by the slabs, but it costs only 150, so the fine is 150.

## Understand The Problem

Let's not jump to code. This is a story problem, so we use the habit from the lesson: pull out the **input**, the **output** and the **rules**, and treat everything else as decoration.

> **Note:** In an interview, say the rules back in your own words before you code. "2 a day for a week, 5 a day up to day 30, 10 a day after that, and never more than the book" is one sentence, and if a rule is wrong, the interviewer can stop you now.

Let's break the statement into its **key parts**:

- **Input:** `q` returns, one per line, each with the late days `d` and the price `p` of the book.
- **Output:** one line with `q` fines, in the same order as the returns.
- **Rule 1:** late days **1 to 7** cost **2** each.
- **Rule 2:** late days **8 to 30** cost **5** each.
- **Rule 3:** every late day **after day 30** costs **10**.
- **Rule 4:** the fine is **never more than `p`**. This is the rule people forget, because it comes last.

The important words are "each day is charged at the rate of its own slab". A book 10 days late is not a "5-rupee book". Its first 7 days still cost 2 each. Meera, Nashik and the desk are decoration.

Before any logic, let's write the shape of the code:

```cpp
long long fineOf(long long d, long long p) {
    // the fine of one return
}

vector<long long> lateFines(const vector<long long>& days, const vector<long long>& price) {
    // box i of the answer = fineOf(days[i], price[i])
}
```

We don't know the body yet, but we know what goes in (one return) and what comes out (one number).

### Questions about the returns

- Can `d` be 0? **Yes**. The book came back on time, and the fine is 0.
- Can `d` be exactly 7 or exactly 30? **Yes**. These are the border days, and they are the dangerous values.
- How big can the slab total get? **About 10^7**, for 10^6 late days. It fits in an `int`, but we use `long long` / `long` as a safe habit.
- Can the price be smaller than the slab total? **Yes**, very often for long delays. Then the price is paid.

### Questions about the output

- One fine per return, on one line, single spaces, in input order.
- A fine can be 0, and it is printed as 0.

## Coming Up With The Solution

The lesson's best habit: **solve a small example by hand first.**

```text
5 200    ->  10
```

**Why this example?** It is the simplest case: all late days are in the first slab, and the cap does not matter. Only rule 1 is used.

```text
10 200   ->  29
```

**Why this example?** It crosses the first border. Days 1 to 7 pay 2 each (14), days 8, 9 and 10 pay 5 each (15). So 14 + 15 = 29. If you get 50 here, you charged every day at the top rate.

```text
45 150   ->  150
```

**Why this example?** It uses every slab and the cap. Days 1 to 7 give 14, days 8 to 30 are 23 days and give 115, days 31 to 45 are 15 days and give 150. The total 279 is more than the price 150, so the reader pays 150.

We will use the third example for our hand run, because it touches every rule.

Some observations:

- The first 7 days always cost 14 in total, once a book is past day 7.
- The first 30 days always cost 14 + 23 × 5 = 129 in total, once a book is past day 30.
- So only the days in the **last** slab need counting. The slabs before it are fixed numbers.
- The cap comes after the slabs: first find the total, then compare it with the price.

### Brute force

The most direct idea follows the story day by day: for each late day from 1 to `d`, look at its slab and add 2, 5 or 10. At the end, if the total is more than `p`, use `p`.

```python
total = 0
for day in range(1, d + 1):
    if day <= 7:
        total += 2
    elif day <= 30:
        total += 5
    else:
        total += 10
fine = min(total, p)
```

This is correct, and it is a great way to check your formula on small examples. But `d` can be 10^6, and there are up to 2·10^4 returns. That is up to 2·10^10 steps, far too slow. The constraints tell us we need a formula.

### Optimal

The observations give the formula. There are three cases, by the slab of the last late day:

- `d ≤ 7`: every day costs 2, so the total is `2 × d`.
- `d ≤ 30`: the first 7 days give 14, and the other `d - 7` days give 5 each: `14 + 5 × (d - 7)`.
- `d > 30`: the first 30 days give 129, and the other `d - 30` days give 10 each: `129 + 10 × (d - 30)`.

Then the cap: **the fine is the smaller of the total and the price.**

Let's run it by hand on `45 150`, starting from the top:

- Is `45 ≤ 7`? No. Is `45 ≤ 30`? No. So the third case.
- `raw = 129 + 10 × (45 - 30) = 129 + 150 = 279`.
- Is `279 ≤ 150`? No. So `fine = 150`.

And the border days, which are where bugs hide: `d = 7` gives `2 × 7 = 14`, and `d = 8` gives `14 + 5 × 1 = 19`. The two formulas meet at the border, so the answer moves up by one day's rate, as it should.

> **Note:** Check every border with the two days next to it: 7 and 8, 30 and 31. A slab formula that is right in the middle and wrong at the border is the most common bug in this kind of problem.

A wrong turn worth seeing: a common first try is "find the slab of `d`, then multiply". For `d = 8` that gives `5 × 8 = 40`, not 19. The story said each day pays the rate of **its own** slab. **Lesson: when a rate changes after some point, only the units after that point pay the new rate.** Electricity bills, income tax and parking fees all work the same way.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do the three cases cover every `d` from 0 to 10^6? Yes: `d ≤ 7`, then `d ≤ 30`, then everything else.
- Does `d = 0` give 0? Yes, `2 × 0 = 0`.
- Is the cap applied in every case, after the slabs? Yes, one line at the end.
- Does `lateFines` fill every box from 0 to `q - 1`? Yes, one call per return.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, return by return: the slab total, the price, and the fine.

[[visual:late-fine-dry-run]]

### What is the time complexity?

Each call to `fineOf` does at most two comparisons and one formula, so it is `O(1)`. With `q` returns the time complexity is `O(q)`. Reading the input is also `O(q)`.

### What is the space complexity?

`O(q)` for the arrays of days, prices and fines. The logic itself uses `O(1)` extra.

### Interesting observations

- The brute force and the formula give the same answers. Run both on small `d` to test your formula; this is how you check a slab rule.
- The numbers 14 and 129 are the "already paid" parts. Writing them as `2 * 7` and `2 * 7 + 5 * 23` in code shows where they come from.
- The cap does not care about the slabs. Keeping it as a separate last line makes the code read like the rule card.

### Common mistakes

- Charging every late day at the top slab's rate.
- Forgetting the cap, or applying it before adding the slabs.
- Writing `d - 8` instead of `d - 7` for the second slab, which drops one day.
- Using `<` instead of `≤` at a border. Here the formulas meet at the border, but in many slab problems this changes the answer.

### Edge cases our tests check

On-time books, every border day (6 to 9 and 29 to 32), a slab total equal to the price, a book that costs 1 rupee, 10^6 late days, and 20,000 returns in one test.

### Interview follow-ups

- "What if the library adds a fourth slab?" Each new slab adds one case and one fixed "already paid" number.
- "What if the rule card changes every month?" Keep the borders and rates in two small arrays and loop over them.

**Reflection links a new idea to an old one: the lesson's two-slab fine grows into three slabs and a cap, but the method is the same: solve by hand, find the fixed parts, and write one case per slab.**
