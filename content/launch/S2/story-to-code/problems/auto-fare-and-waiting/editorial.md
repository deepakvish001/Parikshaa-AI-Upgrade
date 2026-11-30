## Problem

**An auto meter charges 30 rupees for the first 1500 metres, 15 rupees for every started kilometre after that, and 1 rupee for every waiting minute after the first 5. For each of `t` rides, print the fare.**

```text
Input          Output
5              30 30 46 67 75
1200 0
1500 5
1501 6
3500 12
4200 3
```

The first two rides stay inside the base distance and wait at most 5 minutes, so they pay 30. The ride of 1501 metres goes 1 metre into a new kilometre, and that whole kilometre is charged.

## Understand The Problem

Let's not jump to code. This is a story problem, so we use the habit from the lesson: pull out the **input**, the **output** and the **rules**, and treat everything else as decoration.

> **Note:** In an interview, say the rules back in your own words before you code. "Base 30 up to 1500 m, then 15 per started km, then 1 per minute after 5" is short, and if you got a rule wrong, the interviewer can stop you now.

Let's break the statement into its **key parts**:

- **Input:** `t` rides, one per line, each with a distance `d` in metres and a waiting time `w` in minutes.
- **Output:** one line with `t` fares, in the same order as the rides.
- **Rule 1:** the fare starts at **30**, and these 30 rupees cover the first **1500 metres**.
- **Rule 2:** after 1500 metres, **every started kilometre** costs 15. The word "started" is the trap: 1 metre into a kilometre already costs the full 15.
- **Rule 3:** the first **5** waiting minutes are free. Only the minutes after the fifth cost 1 rupee each.

Ravi, Pune and the meter are decoration. They do not change the maths.

Before any logic, let's write the shape of the code:

```cpp
long long fareOf(long long d, long long w) {
    // the fare of one ride
}

vector<long long> rideFares(const vector<long long>& dist, const vector<long long>& wait) {
    // box i of the answer = fareOf(dist[i], wait[i])
}
```

We don't know the body yet, but we know what goes in (one ride) and what comes out (one number).

### Questions about the rides

- Can a ride be shorter than 1500 metres? **Yes**. Then only the base fare is paid.
- Can the distance be exactly 1500, or exactly 1500 plus a whole number of kilometres? **Yes**. These are the dangerous values.
- Can the waiting time be 0? **Yes**. And it can be exactly 5, which is still free.
- How big can the fare get? **15610**, for 10^6 metres and 600 minutes. It fits in an `int`; we still use `long long` / `long` as a safe habit.

### Questions about the output

- One fare per ride, on one line, single spaces, in input order.
- Every fare is at least 30, because every ride pays the base fare.

## Coming Up With The Solution

The lesson's best habit: **solve a small example by hand first.**

```text
1200 0    ->  30
```

**Why this example?** It is the simplest case: the ride ends inside the base distance and there is no waiting. Only rule 1 is used.

```text
1501 6    ->  46
```

**Why this example?** It sits just past both borders. 1 metre past 1500 starts a kilometre (15), and 6 minutes is 1 minute past the free 5 (1). So 30 + 15 + 1 = 46.

```text
4200 3    ->  75
```

**Why this example?** The extra distance is 2700 metres: two full kilometres and a part one. The part one is charged, so it is 3 kilometres, 30 + 45 = 75. The 3 minutes of waiting are free.

Let's work out the kilometres for a few extras by hand:

| extra metres | started km |
|---|---|
| 1 | 1 |
| 1000 | 1 |
| 1001 | 2 |
| 2700 | 3 |

The pattern is "divide by 1000 and **round up**". The lesson gave the integer form of rounding up: `(x + 999) / 1000` for a divisor of 1000. Check it on the table: `(1 + 999) / 1000 = 1`, `(1000 + 999) / 1000 = 1`, `(1001 + 999) / 1000 = 2`, `(2700 + 999) / 1000 = 3`. It matches.

Some observations:

- The three rules are **independent**: distance and waiting add up, they never mix.
- Each rule has a border (1500 metres, 5 minutes) and "nothing below the border" means 0, never a negative number.
- Each ride is computed alone, so one function per ride and a loop over the array is enough.

### Brute force

The most direct idea follows the meter: walk the ride metre by metre after 1500, and every time a new block of 1000 metres begins, add 15. Then go through the waiting minutes one by one and add 1 for each minute after the fifth.

```python
fare = 30
for m in range(1501, d + 1):
    if (m - 1501) % 1000 == 0:
        fare += 15
```

This is correct, and it is a good way to check our formula. But a ride can be 10^6 metres and there are up to 2·10^4 rides, so the loop can take about 2·10^10 steps. The lesson's table says that is far too slow: we need a formula.

### Optimal

Each rule becomes one line:

```python
km = 0
if d > 1500:
    km = (d - 1500 + 999) // 1000
late = 0
if w > 5:
    late = w - 5
fare = 30 + 15 * km + late
```

Let's run it by hand on the ride `3500 12`, from the first line:

- `d > 1500`? Yes. `km = (3500 - 1500 + 999) // 1000 = 2999 // 1000 = 2`.
- `w > 5`? Yes. `late = 12 - 5 = 7`.
- `fare = 30 + 15 · 2 + 7 = 67`.

> **Note:** The `if` before each rule is what keeps short rides safe. Without `if d > 1500`, a ride of 100 metres gives `(100 - 1500 + 999) // 1000 = -401 // 1000 = -1` in Python, and the fare drops to 15. Guard the border first, then compute.

A wrong turn worth seeing: a first try often writes `km = (d - 1500) / 1000`. On `4200` this gives `2700 / 1000 = 2`, so the fare is 60, not 75. The last 700 metres were driven for free. **Lesson: when the story says "every started" or "part of", it means round up, not plain division.**

## Writing The Solution

If the hand examples and the formula are done, this part is easy. Some sanity checks before we write:

- Does `fareOf` use 1500 (not 1000) as the base distance? Yes.
- Is the round up written as `+ 999` before dividing by 1000? Yes.
- Is waiting charged only after minute 5, with `w - 5`? Yes.
- Does `rideFares` fill **every** box from 0 to `t - 1`? The loop runs `t` times.

[[code-tabs]]

Notice how short this part is. The real work was in reading the rules.

## Testing / Reflection

Let's watch the code on the first sample, ride by ride: the started kilometres, the paid minutes and the fare.

[[visual:auto-fare-dry-run]]

### What is the time complexity?

Each ride takes a fixed number of steps, so it is `O(1)` per ride and the time complexity is `O(t)` overall.

### What is the space complexity?

We keep the arrays of distances, waits and fares: `O(t)`.

### Interesting observations

- "Started" means round up. `(x + 999) / 1000` is the integer way to write it, with no floating point.
- A border value belongs to the cheaper side here: exactly 1500 metres and exactly 5 minutes are still free.
- The brute force (walk metre by metre) is a useful checker for the formula on small rides, even though it is too slow for the real limits.

### Common mistakes

- Plain division (floor) for the kilometres, which misses a part kilometre.
- Charging all waiting minutes, forgetting the 5 free ones.
- Starting the kilometres at 1000 metres instead of 1500.
- Forgetting the `if` and getting a strange value for rides shorter than 1500 metres.

### Edge cases our tests check

Rides of 1499, 1500, 1501, 2500 and 2501 metres; waits of 4, 5, 6 and 7 minutes; the shortest ride (1 metre); the longest ride with the longest wait; and 20,000 rides in one test.

### Interview follow-ups

- "Night rides cost 1.5 times the day fare. What changes?" Compute the day fare, then multiply in integers, for example `fare * 3 / 2`, and ask how to round.
- "The rate changes after 10 km." Add a second border, just like the first one.

**Reflection links a new idea to an old one: "every started kilometre" is the same round-up division as the lesson's water tank, now with a base distance in front.**
