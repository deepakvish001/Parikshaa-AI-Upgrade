## Problem

**Each meter shows `u` units. The first 100 units cost 3 each, the next 200 cost 5 each, every unit after 300 costs 8, and every meter adds a fixed 50. We must return the bill of every meter from `allBills(units)`, using a helper `billFor(u)`.**

```text
Input                     Output
6                         170 350 750 1350 2550 6950
40 100 180 300 450 1000
```

For 180 units: `100` units at `3` and `80` units at `5`, so `300 + 400 + 50 = 750`.

## Understand The Problem

Let's not jump to code. A slab story looks simple, but most wrong answers come from reading one rule too fast. So let's first pull out the input, the output and the rules.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- **Input:** `n`, then `n` readings on one line.
- **Output:** `n` bills on one line, in the **same order**.
- **Rule 1:** each rate is for the units **inside its own slab only**. This is important: 180 units are not all charged at 5.
- **Rule 2:** the slabs are units `1..100`, `101..300` and `301` onwards.
- **Rule 3:** the fixed `50` is added to **every** bill, even a bill for `0` units.

The market lane, the flour mills and the clerk are decoration. Before any logic, let's write the shape of the code:

```cpp
long long billFor(long long u) {
    // 50 + the units in slab 1 at 3 + slab 2 at 5 + slab 3 at 8
}

vector<long long> allBills(const vector<long long>& units) {
    // one call of billFor for every meter
}
```

We don't know the formula yet. But we know the work splits into one small function for one meter and one loop for all of them.

### Questions about the meters

- Can the list be empty? **No**. At least 1 meter.
- How many? **Up to 5 · 10^4.**

### Questions about the readings

- Can a reading be `0`? **Yes**. The bill is then just `50`.
- How big? **Up to 10^9.**
- Does the bill fit in an `int`? **No**. `8 × 10^9` is far above `2.1 × 10^9`.

> **Note:** Always multiply the biggest value by the biggest rate before you pick a type. Here `8 × 10^9` tells us the bill must be `long long` in C++ and `long` in Java.

### Questions about the output

- One line, single spaces. The harness prints the array that `allBills` returns.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's solve a few readings by hand first, slab by slab.

```text
u = 40    ->  3*40                    + 50 = 170
```

**Why this example?** Everything stays inside the first slab. It is the easiest case to start with.

```text
u = 180   ->  3*100 + 5*80            + 50 = 750
```

**Why this example?** It crosses one edge. It shows that only the 80 units above 100 pay the higher rate.

```text
u = 300   ->  3*100 + 5*200           + 50 = 1350
u = 301   ->  3*100 + 5*200 + 8*1     + 50 = 1358
```

**Why this example?** These sit right on the second edge. One unit more moves us into the third slab, and the bill jumps by exactly `8`.

We will use the first sample for the hand run. It has a reading in every slab and two readings exactly on the edges (`100` and `300`).

Some observations:

- Slab 1 holds `min(u, 100)` units.
- Slab 2 holds `min(u, 300) - 100` units, but only when `u > 100`.
- Slab 3 holds `u - 300` units, but only when `u > 300`.
- The three parts add up to `u`. That is a free check.

### Brute force

The most direct idea copies the story: for each meter, walk the slabs in order. Take as many of the remaining units as the slab can hold, charge them, and move to the next slab.

```python
slabs = [(100, 3), (200, 5), (10**18, 8)]
for size, rate in slabs:
    take = size if left > size else left
    bill += take * rate
    left -= take
```

This is correct and reads like the bill itself. But it hides the edges inside a loop, and the slab list must be set up right. Since there are only three slabs, let's write each one out.

### Optimal

Write the three slab parts directly. Starting from index 0 of the first sample:

- `units[0] = 40`: `3 × 40 + 50 = 170`.
- `units[1] = 100`: `3 × 100 + 50 = 350`. Slab 2 is empty, because `100 > 100` is false.
- `units[2] = 180`: `300 + 5 × (180 - 100) + 50 = 750`.
- `units[3] = 300`: `300 + 5 × 200 + 50 = 1350`.
- `units[4] = 450`: `300 + 1000 + 8 × 150 + 50 = 2550`.
- `units[5] = 1000`: `300 + 1000 + 8 × 700 + 50 = 6950`.

```python
def bill_for(u):
    bill = 50
    bill += 3 * min(u, 100)
    if u > 100:
        bill += 5 * (min(u, 300) - 100)
    if u > 300:
        bill += 8 * (u - 300)
    return bill
```

A wrong turn worth seeing: a first try often finds the top slab and charges **all** units at that rate. For `180` that gives `5 × 180 + 50 = 950` instead of `750`. Another slip is "the second slab starts at unit 101, so subtract 101". But units `101` to `180` are `180 - 100 = 80` units, not `79`. That bill comes out `5` short. **Lesson: for a range of units from `a + 1` to `b`, the count is `b - a`. Check it on the smallest case: unit `101` alone is `101 - 100 = 1` unit.**

## Writing The Solution

If the examples and the formula are done, this part is easy. Some sanity checks before we write:

- Is `50` added for every meter, also for `0` units? Yes, the bill starts at `50`.
- Does slab 2 use `min(u, 300) - 100`, so it never holds more than `200`? Yes.
- Is every product done in 64 bits? Yes, `u` is `long long`.
- Does `allBills` call `billFor` once per meter and keep the order? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in splitting the units into slabs.

## Testing / Reflection

Let's watch the code on the first sample: for each meter we see the three slab parts and the bill that goes into `bills`.

[[visual:electricity-slab-dry-run]]

### What is the time complexity?

`billFor` does a fixed amount of work, so it is `O(1)`. The loop calls it `n` times, so the time complexity is `O(n)`.

### What is the space complexity?

`O(n)` for the array of bills that we return. `billFor` itself uses `O(1)`.

### Interesting observations

- A slab bill is a sum of pieces, one piece per slab. Each piece is `rate × units inside the slab`.
- `min` caps a piece at the size of its slab, and the `if` keeps an empty piece from going negative.
- The bill grows smoothly: one more unit adds `3`, `5` or `8`, never a jump.

### Common mistakes

- Charging all units at the top rate reached.
- Counting a slab as `u - 101` instead of `u - 100`.
- Keeping the bill in a 32-bit `int`: from about `2.7 · 10^8` units, `8 × (u - 300)` wraps around.
- Forgetting the fixed `50` for a meter that shows `0`.

### Edge cases our tests check

Readings `0` and `1`, both sides of the edges `100` and `300`, the reading where the bill passes `2^31 - 1`, the biggest reading `10^9`, and `5 · 10^4` meters.

### Interview follow-ups

- "The office adds a fourth slab." Keep the slabs in an array of sizes and rates and use the brute-force loop; now it pays off.
- "Given a bill, find the units." The bill grows with `u`, so we can undo the slabs one by one, from the cheapest.

**Reflection links a new idea to an old one: a slab is just a range, and the count of a range from `a + 1` to `b` is always `b - a`.**
