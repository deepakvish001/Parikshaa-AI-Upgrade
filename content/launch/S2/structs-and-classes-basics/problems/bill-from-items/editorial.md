## Problem

**A bill is a list of records: name, price and qty. Print the total of the bill, `price · qty` added over every line, and the name of the item whose line cost is the biggest (the first one on a tie). Write `billTotal` and `biggestLineIndex`.**

```text
Input              Output
4                  1130
Rice 60 5          Notebook
Pen 10 12
Notebook 45 8
Bag 350 1
```

The line costs are `300`, `120`, `360` and `350`. They add up to `1130`. The bag has the biggest price, but the notebooks have the biggest line cost.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here one question, "how big can a line be?", decides the data type of the whole solution.

Let's break the statement into its **key parts**:

- We get `n` **lines**. Each line is **one record** with three fields: `name`, `price` and `qty`.
- The cost of a line is **`price · qty`**, not the price alone. This is important.
- We print **two answers**: the total, then a name.
- On a tie for the biggest line, we print the **first** one.
- There are **two jobs**, so there are **two functions**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
struct Item {
    string name;
    long long price;
    int qty;
};

long long billTotal(const vector<Item>& bill) {
    // return the sum of price * qty over every line
}

int biggestLineIndex(const vector<Item>& bill) {
    // return the index of the line with the biggest price * qty
}
```

We don't know the bodies yet. But we know the inputs, the outputs and why `price` is a `long long`.

### Questions about the bill

- Can the bill be empty? **No**. There is at least `1` line.
- How many lines? **Up to 2·10^4.**
- Can two lines cost the same? **Yes**, even with different prices: `20 · 6` and `40 · 3` are both `120`.

### Questions about the fields

- How big is a price? **Up to 10^9.** How big is a qty? **Up to 1000.**
- How big is one line? **Up to 10^12.** A 32-bit `int` stops at about `2.1·10^9`, so one line can already overflow it.
- How big is the total? **Up to 2·10^4 · 10^12 = 2·10^16.** That fits in 64-bit (about `9.2·10^18`).

> **Note:** In C++ and Java, `int * int` is computed in `int`, even when you store the result in a `long long`. Make one side 64-bit **before** the multiplication. Keeping `price` as `long long` (or `long`) does that for every line.

### Questions about the output

- Two lines: the total, then the name.
- There is always an answer.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
Chalk 20 6, Duster 40 3   ->  240, Chalk
```

**Why this example?** Two lines with the same cost, `120`. The tie rule says the first one, Chalk.

```text
Watch 5000 1, Soap 30 200   ->  11000, Soap
```

**Why this example?** The watch has the bigger price, but `30 · 200 = 6000` is more than `5000`. It catches the mistake of comparing prices.

```text
Rice 60 5, Pen 10 12, Notebook 45 8, Bag 350 1   ->  1130, Notebook
```

**Why this example?** Four lines, a biggest-price trap (the bag), and the answer in the middle. We will use it for our hand run.

Some observations:

- The total needs **every** line once.
- The biggest line needs **every** line once too, with the same running-best loop we used for the topper.
- Both jobs use the **same number** for each line: `price · qty`.

### Brute force

The direct idea: first build a separate list of all line costs, then add it up, then find where its largest value first appears.

```python
costs = [it.price * it.qty for it in bill]
total = sum(costs)
best = costs.index(max(costs))
```

This is correct. But it copies every cost into a second list, and in C++ or Java you must remember to make that list 64-bit too.

### Optimal

Let's write the two functions straight on the records. `billTotal` adds each line cost into a 64-bit total:

```python
def bill_total(bill):
    total = 0
    for i in range(len(bill)):
        line = bill[i].price * bill[i].qty
        total += line
    return total
```

`biggestLineIndex` keeps `best`, the index of the most costly line so far, starting at `0`, and moves only on a **strictly** bigger cost:

```python
def biggest_line_index(bill):
    best = 0
    for i in range(1, len(bill)):
        cost = bill[i].price * bill[i].qty
        best_cost = bill[best].price * bill[best].qty
        if cost > best_cost:
            best = i
    return best
```

Let's run it by hand on the third example, starting from index `0`:

- Total: `0 + 300 = 300`, `300 + 120 = 420`, `420 + 360 = 780`, `780 + 350 = 1130`.
- Biggest: `best = 0` (Rice, `300`).
- `i = 1`: Pen costs `120`. Is `120 > 300`? No.
- `i = 2`: Notebook costs `360`. Is `360 > 300`? Yes. `best = 2`.
- `i = 3`: Bag costs `350`. Is `350 > 360`? No.
- We print `1130` and `Notebook`.

A wrong turn worth seeing: in Java, a first try often has `int price` and writes `int cost = price * qty`, then adds `cost` to a `long total`. The `long` total looks safe, but `1000000000 · 3` was already computed in `int` and wrapped to `-1294967296`. **Lesson: overflow happens where the multiplication happens, not where you store the result. Make the fields 64-bit, and the product is 64-bit too.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `price` a `long long` (C++) or `long` (Java), and is the total 64-bit? Yes.
- Do we compare `price · qty`, not `price`? Yes.
- Does `best` start at `0`, and is the comparison strict `>`? Yes.
- In JavaScript, is the total a `BigInt`? Yes: `2·10^16` is past `2^53`, where a normal `Number` loses digits.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the total growing line by line, then the search for the biggest line.

[[visual:bill-items-dry-run]]

### What is the time complexity?

Each function looks at each line once, so the time complexity is `O(n)`.

### What is the space complexity?

The bill takes `O(n)`. Both functions need only `O(1)` extra.

### Interesting observations

- Two small functions, each with one job, are easier to check than one loop that does everything.
- A record can hold **more than two** fields. The question "which field do I compare?" becomes real: here it is not a field at all, but `price · qty`.
- Changing the type of one field (`price`) to 64-bit fixes the overflow in every place it is used.

### Common mistakes

- `int * int` overflow, even with a 64-bit total.
- Comparing the price instead of the line cost.
- Using `>=`, so the last tied line wins.
- In JavaScript, adding big totals as `Number` and losing the last digits.

### Edge cases our tests check

One line, all lines with the same cost, the biggest price on a cheap line, lines just past `2^31 - 1`, a total of `2·10^16`, `20`-letter names, and `2·10^4` lines.

### Interview follow-ups

- "Give a discount of `10%` on lines above some cost." Add a small function `lineCost(item)` and use it in both places.
- "Print every line with the biggest cost." Find the biggest cost first, then walk again and print each match.

**Reflection links a new idea to an old one: a bill is the running-sum loop and the running-best loop, done on records, with the 64-bit habit from arithmetic problems.**
