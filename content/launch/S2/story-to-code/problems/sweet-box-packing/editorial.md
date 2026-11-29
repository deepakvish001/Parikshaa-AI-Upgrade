## Problem

**Each order has `n` sweets. The packer fills boxes of 12 first, then boxes of 6, then puts every sweet left into a single cup. For every order we must return the four counts (12s, 6s, singles, total) from `packOrders(orders)`.**

```text
Input          Output
3              2 1 0 3
30 47 5        3 1 5 9
               0 0 5 5
```

`47` sweets: `3` boxes of 12 take `36`, so `11` are left. `1` box of 6 takes `6`, so `5` are left for `5` cups. In all `3 + 1 + 5 = 9` boxes.

## Understand The Problem

Let's not jump to code. The story already tells us the method ("biggest box first"), so our job is to read it carefully and to check the numbers in the constraints.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- **Input:** `t`, then `t` order sizes on one line.
- **Output:** `t` lines, each with **four** numbers: 12s, 6s, singles, total.
- **Rule 1:** fill the **biggest** box first. The order of the boxes matters.
- **Rule 2:** a box is always full. No half box.
- **Rule 3:** the total counts **every** box, cups included.

The shop, Kolkata and the festival are decoration. Before any logic, let's write the shape of the code:

```cpp
struct Packing { long long dozen, half, single, boxes; };

vector<Packing> packOrders(const vector<long long>& orders) {
    // for every order n: dozen, then half, then single, then the total
}
```

We don't know the four formulas yet. But we know we return one small record per order, and each record has four fields.

### Questions about the orders

- How many orders? **Up to 10^4.**
- Can an order be `0`? **Yes**. Then the answer is `0 0 0 0`.
- How big can an order be? **Up to 10^18.**

### Questions about the types

- Does `10^18` fit in an `int`? **No**. An `int` stops near `2.1 × 10^9`.
- Does it fit in a `long long` / `long`? **Yes**. They go up to about `9.2 × 10^18`.
- JavaScript? A normal number is exact only up to about `9 × 10^15`, so we use `BigInt`.

> **Note:** In Java, reading `1000000000000000000` with `Integer.parseInt` does not give a wrong number: it throws an exception and the program crashes. The constraint `10^18` is the line that tells us to read with `nextLong`.

### Questions about the output

- One line per order, four numbers with single spaces. The harness prints our records.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's pack a few orders by hand first.

```text
n = 30   ->  12s: 2 (24)  left 6   ->  6s: 1  left 0  ->  cups 0  ->  2 1 0 3
```

**Why this example?** The leftover after the 12s is exactly one box of 6. It is the case the "6 first" mistake gets most wrong.

```text
n = 47   ->  12s: 3 (36)  left 11  ->  6s: 1  left 5  ->  cups 5  ->  3 1 5 9
```

**Why this example?** It uses every kind of box, and the leftover `11` is the biggest a box of 12 can leave.

```text
n = 5    ->  12s: 0       left 5   ->  6s: 0  left 5  ->  cups 5  ->  0 0 5 5
```

**Why this example?** It is smaller than both big boxes, so only cups are used. A count of `0` is a normal answer.

We will use the first sample for the hand run: these three orders cover every leftover type.

Some observations:

- "How many full boxes of 12" is whole-number division: `n / 12`.
- "How many sweets are left" is the remainder: `n % 12`. It is always `0` to `11`.
- So the leftover holds **at most one** box of 6, and after that `0` to `5` sweets are left for cups.

### Brute force

The most direct idea is a general greedy packer: go through the sizes `12`, `6`, `1`, and for each one take as many full boxes as fit.

```python
for size in [12, 6, 1]:
    counts.append(left // size)
    left -= counts[-1] * size
```

This is correct and works for any list of sizes, as long as the list starts with the biggest. For our three fixed sizes we can write each step out and see exactly what happens.

### Optimal

Use division and remainder twice. Starting from index 0 of the first sample:

- `orders[0] = 30`: `dozen = 30 / 12 = 2`, `rest = 30 % 12 = 6`, `half = 6 / 6 = 1`, `single = 6 % 6 = 0`. Total `3`.
- `orders[1] = 47`: `dozen = 3`, `rest = 11`, `half = 1`, `single = 5`. Total `9`.
- `orders[2] = 5`: `dozen = 0`, `rest = 5`, `half = 0`, `single = 5`. Total `5`.

```python
def pack_orders(orders):
    result = []
    for i in range(len(orders)):
        n = orders[i]
        dozen = n // 12
        rest = n % 12
        half = rest // 6
        single = rest % 6
        result.append((dozen, half, single, dozen + half + single))
    return result
```

A wrong turn worth seeing: some people pack the 6s first, because 6 is "the first box that fits". Then `30` sweets become `5` boxes of 6, and the boxes of 12 are never used: `0 5 0 5` instead of `2 1 0 3`. The story said "biggest box first". **Lesson: when a story gives an order for the steps, that order is a rule, not decoration. Check it on an example where a different order gives a different answer.**

## Writing The Solution

If the examples and the formulas are done, this part is easy. Some sanity checks before we write:

- Are `n` and all four counts 64-bit? Yes, `long long` / `long` / `BigInt`.
- Do we divide by `12` first and by `6` second? Yes.
- Is `single` the remainder of `rest`, not of `n`? Yes, `rest % 6`.
- Does the total add all three kinds? Yes, `dozen + half + single`.

[[code-tabs]]

Notice how short this part is. The real work was in reading "biggest box first" and the size limit.

## Testing / Reflection

Let's watch the code on the first sample: for each order we see the boxes of 12, then the leftover split into 6s and cups.

[[visual:sweet-box-dry-run]]

### What is the time complexity?

Each order takes four arithmetic steps, so the time complexity is `O(t)` for `t` orders. The size of `n` does not matter, even `10^18`.

### What is the space complexity?

`O(t)` for the records we return.

### Interesting observations

- `n / k` and `n % k` together split `n` into "full groups" and "left over". Most packing and grouping stories reduce to this pair.
- A check that always works: `12 × dozen + 6 × half + single = n`.
- A loop that subtracts `12` again and again would also be correct, but with `n = 10^18` it would never finish. Division does it in one step.

### Common mistakes

- Reading `n` as an `int` (a crash in Java, garbage in C and C++).
- Packing the 6s before the 12s.
- Putting the whole leftover into cups: `11` left would become `11` cups instead of `1` box of 6 and `5` cups.
- Forgetting the cups in the total.

### Edge cases our tests check

Orders `0` and `1`, every order from `1` to `12`, exact fits of `6`, `12` and `18`, the biggest `int` and one more, and orders up to `10^18`.

### Interview follow-ups

- "Boxes of 10, 6 and 1 instead, and use the fewest boxes." Biggest first now fails: `12` sweets give `10 + 1 + 1`, which is `3` boxes, but `6 + 6` is only `2`. That question leads to dynamic programming.
- "Print the fewest boxes for each order." For 12, 6 and 1 the greedy answer is already the fewest.

**Reflection links a new idea to an old one: division gives the full groups, the remainder gives what is left, and a story that says "biggest first" is asking for exactly that pair.**
