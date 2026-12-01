## Problem

**A canteen machine reads menu choices until a 0 (at most 10^5 choices before the 0, each from −10^9 to 10^9). Choice 1 is tea for 10 rupees, 2 is coffee for 15, and 3 is a plate of goli baje for 20. Any other non-zero choice is ignored. Print the number of valid orders and the total bill. Use a `do-while` loop: read first, test after.**

```text
Input:  2 1 5 3 2 0
Output: 4 60
```

This is the `do-while` problem of the chapter. A machine with a menu must read at least one choice before it can know whether to stop. That "body first, test after" shape is exactly what `do-while` gives.

## Understand The Problem

**Input.** Whole numbers, separated by spaces and line breaks. The last one is 0, and it is the only 0. The starter has the variables ready, but reading the numbers is your job.

- Can the very first choice be 0? **Yes.** Then nobody ordered anything, and the answer is `0 0`.
- Can a choice be negative or huge, like -3 or 10^9? **Yes.** It is not on the menu, so it is ignored: not counted, not charged.
- Can the choices be spread over many lines? **Yes.** Read number by number; the line breaks do not matter.
- Can the bill be big? At most 10^5 orders of 20 rupees is 2 × 10^6, which fits in an `int`.

**Output.** One line with 2 numbers: how many valid orders there were, then the total bill in rupees.

> **Note:** The 0 is not an order. It only tells the machine to stop. It must not add to the count or to the bill.

## Coming Up With The Solution

Each round of the loop does the same three things: read a choice, find its price, and if the price is not 0, count the order and add the price. The loop stops after the round that read the 0.

Look at where the test goes. We cannot test "is the choice 0?" before we have read a choice. So the test must come at the end of the body. That is a `do-while` loop:

```text
do {
    read choice
    handle choice
} while (choice != 0);
```

Notice that the round that reads the 0 also runs the "handle" part. For a 0 the price stays 0, so nothing is counted. This is why we set `price = 0` first, and only change it for 1, 2 or 3.

**Example 1:** `2 1 5 3 2 0` → `4 60`

Why this example? It is the first sample. The choice 5 is not on the menu, so it is ignored. The 4 orders cost 15 + 10 + 20 + 15 = 60. The 0 ends the loop and is not an order.

**Example 2:** `0` → `0 0`

Why this example? It is the second sample, and it shows the "at least once" rule. The `do-while` body runs once: it reads the 0, finds price 0, and then the test `choice != 0` is false, so the loop stops. If you start a plain `while` loop with `choice = 0`, the test fails before any read, and the input is never read at all.

**Example 3:** `1 2 3 4 5 6 0` → `3 45`

Why this example? It has 3 invalid choices next to the 3 valid ones. A program that charges every non-zero choice as a snack prints `6 105`. Only 1, 2 and 3 have a price.

**Example 4:** `1000000000 -1000000000 1 0` → `1 10`

Why this example? The biggest and smallest choices are both ignored. They fit in an `int`, so there is no overflow trouble when we read them. Only the 1 is an order.

| Choices | Valid | Ignored | Output |
|---|---|---|---|
| 2 1 5 3 2 0 | 4 | 1 | 4 60 |
| 0 | 0 | 0 | 0 0 |
| 1 2 3 4 5 6 0 | 3 | 3 | 3 45 |
| 1000000000 -1000000000 1 0 | 1 | 2 | 1 10 |

**Observations.**

- The loop body runs once for every number in the input, the 0 included.
- An ignored choice changes nothing. It is as if that button press never happened.
- We never store the choices. Each one is read, handled and forgotten.

### Brute force

Read all the numbers into a list, cut the list at the first 0, and look each choice up in a small price table.

```text
READ all the numbers into a list
keep only the part before the first 0
FOR each choice c in that part:
    IF c is 1, 2 or 3 THEN count it and add its price
PRINT count, bill
```

This is easy to check by eye, and it has no `do-while` at all. But it keeps every choice in memory and needs a list, which comes later in the course.

### Optimal

```text
orders ← 0
bill ← 0
DO:
    READ choice
    price ← 0
    IF choice = 1 THEN price ← 10
    ELSE IF choice = 2 THEN price ← 15
    ELSE IF choice = 3 THEN price ← 20
    IF price > 0 THEN
        orders ← orders + 1
        bill ← bill + price
WHILE choice ≠ 0
PRINT orders, bill
```

> **Note:** Python has no `do-while`. Write `while True:`, put the body inside, and end it with `if choice == 0: break`. That last line is the `do-while` test turned around: "go on while choice is not 0" becomes "stop when choice is 0".

**A wrong turn: counting the 0.** Some code skips bad choices with `continue` and puts `orders++` after the `if` chain. The invalid ones are skipped, but the 0 falls through to `orders++`, so every answer has 1 order too many. On the first sample it prints `5 60`.

**Another wrong turn: charging every choice.** If the last `else` gives price 20, then 5 and -3 are billed as snacks. The menu has exactly three items; every other number must leave the bill alone.

## Writing The Solution

Check these before you submit:

- Is the read the first line inside the `do { ... }` body?
- Does the `do-while` end with `while (choice != 0);`, semicolon included?
- Is `price` set to 0 at the start of each round?
- Are only 1, 2 and 3 given a price?
- Is the 0 left out of `orders`?
- Does the first sample print `4 60`, and does `0` alone print `0 0`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:menu-dry-run]]

| Round | choice | price | orders | bill |
|---|---|---|---|---|
| 1 | 2 | 15 | 1 | 15 |
| 2 | 1 | 10 | 2 | 25 |
| 3 | 5 | 0 | 2 | 25 |
| 4 | 3 | 20 | 3 | 45 |
| 5 | 2 | 15 | 4 | 60 |
| 6 | 0 | 0 | 4 | 60 |

In round 6 the test `choice != 0` is false, the loop ends, and `4 60` is printed.

**What is the time complexity?** O(n), where `n` is the number of choices: each one is read and handled once.

**What is the space complexity?** O(1): just `choice`, `price`, `orders` and `bill`.

> **Note:** A `continue` inside a `do-while` jumps to the test at the bottom, not back to the top. So the loop still stops at the 0, even when a `continue` skips the rest of a round.

**Common mistakes.**

- Counting the 0 as an order.
- Charging invalid choices, or counting them.
- A plain `while` loop with `choice = 0` at the start, which never runs.
- Forgetting the semicolon after `while (choice != 0)`, which does not compile.
- Not resetting `price` each round, so an ignored choice reuses the last price.

**Related problems.** `skip-negative-sum` also skips the values it does not want, with `continue`, but it knows `n` in advance. `pin-three-tries` uses a `do-while` to ask again until the right PIN or the third try.

**Interview follow-up.** What if the machine must also report the most popular item? Keep three counters, one for tea, one for coffee and one for goli baje, and compare them after the loop. Think about what to print when two items are tied.

**Read first and test after with a `do-while` (in Python, `while True` with a `break` at the end), price only 1, 2 and 3, and never count the closing 0.**
