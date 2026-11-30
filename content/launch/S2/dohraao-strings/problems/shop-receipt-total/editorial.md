## Problem

**Each receipt line is "item qty price", where the price has exactly two decimals. We print the total in paise as an integer, then the same total in rupees with exactly two decimals. The answer must be exact, so the price is read as text, not as a decimal number.**

```text
Input              Output
4                  41725
rice 2 45.50       417.25
dal 1 120.00
soap 3 32.75
milk 4 27.00
```

The lines are worth `9100`, `12000`, `9825` and `10800` paise. Their sum is `41725` paise, which is `417.25` rupees.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a revision problem, so the statement does not name the tool. Picking the tool is part of the work. "Exact" and "two digits after the dot" are the clue: a decimal number type is not exact.

Let's break the statement into its **key parts**:

- We get `n` **lines**, each with three words: an item name, a quantity and a price.
- The price has **exactly two digits after the dot**. So `45.50` is `4550` paise, a whole number.
- The line total is **qty times price**, and the answer is the **sum of the lines**.
- We print the total **twice**: as paise, and as rupees with a **two-digit paise part**.

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read n
    // for each line: read item, qty and the price as a string
    //     turn the price string into whole paise
    //     add qty * paise to a 64-bit total
    // print total, then total / 100, a dot, and total % 100 with two digits
    return 0;
}
```

### Questions about the input

- How big can a price be? **Up to 100000.00**, so up to `10^7` paise.
- How big can one line get? `1000 · 10^7 = 10^10` paise. That is more than an `int` can hold.
- And the whole receipt? `2·10^4` lines, so up to `2·10^14` paise. We need `long long` / `long`.
- Can a price be `0.00`? **Yes**. Then the line adds nothing.

### Questions about the output

- Line 1 is a plain integer, the paise.
- Line 2 is rupees, a dot and **two** digits: `55.05`, never `55.5`.

## Coming Up With The Solution

Let's look at a few examples first.

```text
rice 2 45.50     ->  9100 paise
```

**Why this example?** The plain case: `45.50` is `4550` paise, times 2.

```text
salt 1 0.29      ->  29 paise
```

**Why this example?** It looks trivial, but a `double` cannot store `0.29` exactly. It stores something like `0.28999999999999998`. Multiply by 100 and cut off the fraction, and you get `28`.

```text
pen 5 10.01, toffee 4 0.50, eraser 1 3.00   ->  5505 paise  ->  55.05
```

**Why this example?** The paise part of the total is `5`. It must be printed as `05`, or the bill says 55 rupees 50 paise.

Some observations:

- Money with two decimals is really a **whole number of paise**. Whole numbers are exact.
- The price is already text. Turning text into a number is the digit loop: `x = x * 10 + (c − '0')`.
- The paise part is always exactly the two characters after the dot.

### Brute force

A direct idea that is still exact: drop the dot to get the paise, then add the price `qty` times, one unit at a time, as a cashier would.

```python
paise = int(price.replace(".", ""))
for _ in range(qty):
    total += paise
```

This is correct. But a receipt can have `2·10^4` lines with up to 1000 units each, so it does up to `2·10^7` additions where a single multiplication per line is enough.

### Optimal

One pass over the lines. For each price:

1. Find the dot.
2. `rupees = 0`, then the digit loop over the characters before the dot.
3. `paise = 10 · (first digit after the dot) + (second digit)`.
4. `price_paise = rupees · 100 + paise`.

Then `total += qty · price_paise`, in 64 bits. At the end print `total`, and then `total / 100`, a dot and `total % 100`, adding a `0` in front when it is below 10.

Let's run it by hand on the first sample, starting from line 0:

- `45.50`: rupees `45`, paise `50`, so `4550`. `total = 2 · 4550 = 9100`.
- `120.00`: `12000`. `total = 21100`.
- `32.75`: `3275`. `total = 21100 + 9825 = 30925`.
- `27.00`: `2700`. `total = 30925 + 10800 = 41725`.
- Print `41725`, then `417` and `25`: `417.25`.

> **Note:** In C++ and Java, `qty * pricePaise` is worked out in the type of its operands. If both are `int`, the product overflows **before** it reaches the `long long` total. Make at least one of them 64-bit.

A wrong turn worth seeing: the first idea is often `double price; cin >> price; total += qty * price;` and then `(long long)(total * 100)`. It passes the samples on many machines. Then a receipt with `0.29` or `1.15` comes, and the paise total is one short, because `0.29 · 100` is `28.999…` and the cast cuts it to `28`. **Lesson: when the answer must be exact, keep money in whole paise, and read the price as text.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the price read as a string, not as a `double`? Yes.
- Is the total `long long` / `long`, and is the product 64-bit too? Yes.
- Does the paise part of the output always have two digits? Yes, a `0` is added below 10.
- For a total of `0`, do we print `0` and `0.00`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each price becomes paise, and the total grows.

[[visual:shop-receipt-total-dry-run]]

### What is the time complexity?

Each price has at most 9 characters, so each line is `O(1)` and the time complexity is `O(n)` overall.

### What is the space complexity?

`O(1)` extra: one total and the current line.

### Interesting observations

- The input already gives the exact value as text. Turning it into a `double` is what loses it.
- Working in the smallest unit (paise) turns a decimal problem into an integer one.
- Printing is the reverse of parsing: `/ 100` gives the rupees, `% 100` the paise.

### Common mistakes

- Parsing the price as a `double`.
- Printing `55.5` for `55.05`.
- An `int` total or an `int` product that overflows.
- Forgetting a price of `0.00` or a total of 0.

### Edge cases our tests check

Prices that a `double` stores badly (`0.29`, `1.15`, `0.57`), totals whose paise part is below 10, prices of `0.00`, every price `0.00`, a single line, the largest price with the largest quantity on every line, and 20,000 lines.

### Interview follow-ups

- "What if prices had three decimals?" The same idea in units of `1/1000` rupee.
- "What if the total could pass `10^18`?" Add the numbers as strings, digit by digit, like long addition.

**Reflection links a new idea to an old one: the digit loop that reads a big number from a string also reads money exactly, as long as we count in paise.**
