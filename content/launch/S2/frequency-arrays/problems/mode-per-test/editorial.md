## Problem

**We get `t` days. Each day is a list of sweet codes from `1` to `100000`. For each day we must return the code that appears most often (the smallest one on a tie), inside a function `modeOf(a)`, and keep one shared count array clean between days.**

```text
Input          Output
2              2
5              9
6 2 6 9 2
4
9 2 9 5
```

On day 1, codes `6` and `2` both appear twice, so the smaller one, `2`, wins. On day 2, code `9` appears twice and every other code once, so `9` wins.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the questions about `t` and the sizes decide not the answer, but how fast the code must be.

Let's break the statement into its **key parts**:

- We get many **days**, and each day is its own small problem. The days do not share sweets.
- For each day we return **one code**: the one with the biggest count. We return the code, not the count.
- On a **tie** we return the **smallest** code. This rule must be in the code; it will not happen by luck.
- The count array is made **once**, outside the function. So whatever we write into it on day 1 is still there on day 2, unless we clean it.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int cnt[MAXV + 1];  // shared by every day

int modeOf(const vector<int>& a) {
    // 1. count this day's codes in cnt
    // 2. pick the code with the biggest count, smallest on a tie
    // 3. set the used boxes back to 0
    return best;
}
```

We don't know the body yet. But we know there are three jobs, and the third one is the job most people forget.

### Questions about the days

- How many days? **Up to 10^4.**
- Can a day be empty? **No**. Every day has at least 1 sale.
- How many codes in all the days together? **At most 10^5.**

### Questions about the codes

- Smallest and biggest code? **1 and 100000.** So `100001` boxes cover every code.
- Can codes repeat inside a day? **Yes**, that is why we count.
- Can the same code appear on two different days? **Yes**. That is exactly where an uncleaned array goes wrong.

> **Note:** "How many test cases, and what is the total size?" is a question about speed. `10^4` days times `100001` boxes is about `10^9` steps, even if each day has only a few sales.

### Questions about the output

- One code per day, one per line, in the order of the days.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
day: 6 2 6 9 2   ->  2
```

**Why this example?** It has a tie: `6` and `2` both appear twice. It checks the "smallest code" rule. Notice that `6` comes first, so "keep the first one you see" would be wrong.

```text
day: 7 7 7   ->  7
```

**Why this example?** The simplest day: one code only. The answer is that code.

```text
day 1: 6 2 6 9 2
day 2: 9 2 9 5   ->  9
```

**Why this example?** Day 2 uses `9` and `2`, which day 1 used too. If day 1's counts are still in the boxes, day 2 sees `cnt[2] = 3` and `cnt[9] = 3`, and picks `2`. The right answer is `9`.

We will use the two-day example for our hand run. It has a tie and it shows why the reset matters.

Some observations:

- Inside one day, this is the "most common value" from the lesson: count, then find the biggest count.
- We do not need to walk all `100001` boxes to find the best one. The only boxes that can win are the ones this day used, and **those are exactly the codes in `a`**.
- The same is true for cleaning: only the boxes this day touched can be non-zero.

### Brute force

The most direct idea: for each code of the day, count how many times it appears by walking the whole day again.

```python
best = a[0]
for x in a:
    if a.count(x) > a.count(best) or (a.count(x) == a.count(best) and x < best):
        best = x
```

This is correct, and it needs no count array, so there is nothing to clean. But each `a.count` walks the whole day. A day of `10^5` sales takes about `10^10` steps.

### Optimal

We use the shared count array in three steps.

1. **Count**: for each `x` in `a`, `cnt[x] += 1`.
2. **Pick**: start with `best = a[0]` and `best_count = cnt[a[0]]`. Walk `a`. For each `x`, it is better if `cnt[x] > best_count`, or if the counts are equal and `x < best`.
3. **Reset**: for each `x` in `a`, `cnt[x] = 0`. Setting a box to `0` twice does no harm.

Each step is one walk over `a`, so a day costs `O(n)`, not `O(100001)`.

Let's run it by hand, starting with day 1, `6 2 6 9 2`:

- Count: `cnt[6] = 2`, `cnt[2] = 2`, `cnt[9] = 1`.
- Pick: start `best = 6`, `best_count = 2`. At `x = 2`: `cnt[2] = 2` equals `2`, and `2 < 6`, so `best = 2`. The rest change nothing. The answer is `2`.
- Reset: boxes `6`, `2`, `6`, `9`, `2` are set to `0`. All boxes are `0` again.

Day 2, `9 2 9 5`:

- Count: `cnt[9] = 2`, `cnt[2] = 1`, `cnt[5] = 1`.
- Pick: start `best = 9`, `best_count = 2`. No other code reaches `2`. The answer is `9`.
- Reset: boxes `9`, `2`, `9`, `5` back to `0`.

Printed: `2`, then `9`.

A wrong turn worth seeing: a first try often clears the whole array after every day with `for v in range(100001): cnt[v] = 0`. The answers are right. But with `10^4` days, that loop alone runs about `10^9` times, and in Python it takes many seconds. The other wrong turn is not clearing at all, which gives `2` on day 2 above. **Lesson: clean exactly what you dirtied. The list of codes you just counted is also the list of boxes to clear.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the tie test use `x < best`, so the smaller code wins? Yes.
- Does `best` start from a real code of the day, `a[0]`, not from `0`? Yes.
- Is the reset done **before** `return`? Yes; code after `return` never runs.
- Does the reset walk `a`, not all the boxes? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the first sample: the moment the best code changes, and every box that goes back to `0`.

[[visual:mode-per-test-dry-run]]

### What is the time complexity?

Each day does three walks over its own `n` codes, so a day is `O(n)`. Over all days the time complexity is `O(total n)`, at most about `10^5` steps of each kind.

### What is the space complexity?

`O(100001)` for the shared count array, made only once, plus the codes of one day.

### Interesting observations

- The reset costs the same as the counting. Whatever you add, you can take away in the same time.
- Making the array once and cleaning it is faster than making a new array of `100001` boxes every day.
- Picking the best by walking `a` instead of the boxes also saves time, for the same reason as the reset.

### Common mistakes

- No reset: counts leak from day to day.
- A full reset of `100001` boxes every day: right answers, but too slow with many days.
- Writing the reset after `return`, so it never runs.
- Starting `best` at `0`, or forgetting the tie rule and keeping the first code seen.

### Edge cases our tests check

A day with one sale, the codes `1` and `100000`, ties where the bigger code comes first, every code once, the same codes on many days, one long day of `100000` sales, and `10000` short days.

### Interview follow-ups

- "Return the count too." Return `best_count` with `best`.
- "Codes go up to `10^9`." Use a hash map, cleared or made new for each day.

**Reflection links a new idea to an old one: the reset walks the same list as the counting loop, so cleaning up is as cheap as making the mess.**
