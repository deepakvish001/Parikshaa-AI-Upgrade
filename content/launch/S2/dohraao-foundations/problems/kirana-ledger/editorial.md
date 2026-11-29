## Problem

**A shop ledger has `n` lines "+ amount item" (money in) or "- amount item" (money out). Starting from 0, we must print the final balance, which needs 64 bits, and the item of the biggest single spend, the first on a tie, or `NONE` if nothing was spent.**

```text
Input            Output
6                -630
+ 2000 sales     rice
- 450 sugar
- 1200 rice
+ 300 milk
- 1200 oil
- 80 salt
```

The balance is `2000 - 450 - 1200 + 300 - 1200 - 80 = -630`. The biggest spend is 1200, shared by rice and oil, and rice comes first.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later. Polya's first step: what are the unknowns? Here there are **two**, a number and a word, and each has its own trap.

> **Note:** This is a revision problem, so the statement does not name the tool. Picking the tool is part of the work. Read the words slowly and ask which pattern they point to.

Let's break the statement into its **key parts**:

- Each line has **three parts**: a sign, an amount and an item name.
- `+` **adds** to the balance and `-` **subtracts**. The balance starts at **0** and can go **below 0**.
- The second answer looks only at **`-` lines**, the spends. A big `+` line does not matter for it.
- On a tie the **first** spend wins. With no spend at all we print `NONE`.

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read n
    // balance = 0 (64-bit), bestSpend = 0, bestItem = "NONE"
    // for each line: read sign, amount, item
    //     add or subtract amount
    //     if it is a spend and amount > bestSpend: remember amount and item
    // print balance, then bestItem
    return 0;
}
```

### Questions about the numbers

- How big is one amount? **Up to 10^9**.
- How big can the balance get? `3·10^4` lines of `10^9` is `3·10^13`. That is far above `2^31 - 1 ≈ 2.1·10^9`, so the balance needs **64 bits**: `long long` or `long`.
- Can the balance be negative? **Yes**.

### Questions about the lines

- Can an item name have spaces? **No**. It is one lowercase word, so we can read the three parts as three words.
- Can the same item appear many times? **Yes**. We compare single entries, not totals per item.
- Can there be no `-` line? **Yes**. Then the item is `NONE`.

## Coming Up With The Solution

Let's look at a few examples first.

```text
+ 1000000000 wholesale
+ 1000000000 wholesale
+ 1000000000 diwali      ->  3000000000, NONE
```

**Why this example?** The balance passes `2^31 - 1`, so an `int` would wrap to a negative number. And there is no spend, so the item is `NONE`.

```text
+ 5000 sales
- 300 tea                ->  4700, tea
```

**Why this example?** The biggest **line** is the `+ 5000`, but it is not a spend. The answer must be `tea`.

```text
- 70 dal
- 70 soap                ->  -140, dal
```

**Why this example?** A tie between two spends. The first one, `dal`, must stay.

Some observations:

- This is two old patterns in one loop: a **running sum** and a **max with index** (here: max with name). Both were in the arrays chapter, and both appear in this chapter's mistake diary.
- The trap of the sum is **overflow**: the S1 rule says "sums of 10^5 big values go in 64-bit".
- The trap of the max is the **filter**: only `-` lines take part. Starting `best_spend` at 0 is safe because every amount is at least 1.

### Brute force

First pass: add up the balance. Second pass: find the biggest spend amount. Third pass: find the first spend with that amount.

```python
spends = [amount for sign, amount, item in rows if sign == "-"]
answer = "NONE"
if spends:
    top = max(spends)
    for sign, amount, item in rows:
        if sign == "-" and amount == top:
            answer = item
            break
```

This is correct and still `O(n)`, but it walks the ledger three times and keeps all the rows in memory. The first-on-a-tie rule is hidden in the `break`.

### Optimal

One pass. For each line: `balance += amount` for `+`, `balance -= amount` for `-`. Then, if the line is `-` and `amount > best_spend`, set `best_spend = amount` and `best_item = item`. The strict `>` keeps the first of equal spends.

Let's run it by hand on the sample, starting from line 0:

- Line 0, `+ 2000 sales`: balance `2000`. Not a spend.
- Line 1, `- 450 sugar`: balance `1550`. `450 > 0`, so best is sugar, 450.
- Line 2, `- 1200 rice`: balance `350`. `1200 > 450`, so best is rice.
- Line 3, `+ 300 milk`: balance `650`.
- Line 4, `- 1200 oil`: balance `-550`. `1200 > 1200` is false, so rice stays.
- Line 5, `- 80 salt`: balance `-630`.
- Print `-630` and `rice`.

A wrong turn worth seeing: in Java, `int balance` looks fine on the first sample, because every value there is small. On three entries of `+ 1000000000` it prints `-1294967296`. **Lesson: choose the type from the constraints, not from the sample; write the biggest possible value down before you write the code.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the balance `long long` in C++ and `long` in Java? Yes.
- Is the amount read as 64-bit too, so `-amount` is safe? Yes.
- Does only a `-` line change the best spend? Yes.
- Is the comparison strict `>`? Yes.
- Does `best_item` start as `NONE`, not as an empty string? Yes.
- In Java, do we compare the sign with `equals`, not `==`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the balance after every line, and every time the biggest spend changes.

[[visual:kirana-ledger-dry-run]]

### What is the time complexity?

One pass with `O(1)` work per line, so the time complexity is `O(n)`.

### What is the space complexity?

`O(1)` extra: the balance, the best amount and one item name.

### Interesting observations

- Two answers, two traps, one loop: the sum needs a big type, and the max needs a filter.
- Starting `best_item` at `NONE` makes the "no spend" case print correctly with no extra `if`.
- The item names never need to be compared with each other; we only copy one.

### Common mistakes

- A 32-bit balance.
- Tracking the biggest `+` line, or the biggest line of any sign.
- Using `>=`, so the last of equal spends wins.
- Printing an empty name when nothing was spent.
- In Java, `sign == "+"`, which compares references, not text.

### Edge cases our tests check

A ledger with no spends, a balance far above `2^31`, a large negative balance, many spends tied at the top amount, a huge income bigger than every spend, a single line, and `3·10^4` lines.

### Interview follow-ups

- "Print the item with the biggest **total** spend over the day." Now amounts must be added per item; with names as keys that needs a map, which comes in a later stage.
- "Print the lowest balance during the day." Keep a running minimum of `balance` after each line.

**Reflection links a new idea to an old one: a ledger is a running sum and a max with index walking together, and the S1 overflow rule decides the type.**
