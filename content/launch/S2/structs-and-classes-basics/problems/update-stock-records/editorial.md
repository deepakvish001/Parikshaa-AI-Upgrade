## Problem

**A shop's stock is a list of records: a code and a quantity. Apply `m` updates "code delta" in order, but ignore any update that would make a quantity negative. Print every item with its final quantity, in the input order. Write `applyUpdate`, which changes the list in place.**

```text
Input          Output
3              RICE 15
RICE 10        DAL 1
DAL 4          OIL 0
OIL 0
4
DAL -3
OIL -1
RICE 5
DAL -2
```

DAL goes from `4` to `1`. OIL would go from `0` to `-1`, so that update is ignored. RICE goes to `15`. DAL would go from `1` to `-1`, so that update is ignored too.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "What happens to a change that is not allowed?" decides one whole branch of the code.

Let's break the statement into its **key parts**:

- We get `n` **items**. Each item is **one record** with two fields: `code` and `qty`.
- Then we get `m` **updates**, each a code and a `delta`, applied **in order**.
- A quantity may **not go below 0**. A bad update is **ignored**, not cut to `0`. This is important.
- The function changes the list **in place** and returns nothing. So the change must reach `main`.
- We print **all** items, in the **input order**, even those that never changed.

Before any logic, let's write the shape of the code:

```cpp
struct Item {
    string code;
    int qty;
};

void applyUpdate(vector<Item>& stock, const string& code, int delta) {
    // find the item with this code and change its qty
}
```

We don't know the body yet. But look at the `&`. In C++, a parameter without `&` is a **copy**: the function would change its own copy, and `main` would never see it. With `&`, `stock` is another name for the vector in `main`. In Java, `Item[] stock` already shares the same objects with `main`, so `stock[i].qty = ...` is seen there.

### Questions about the list

- Can the stock list be empty? **No**. There is at least `1` item.
- Can there be no updates? **Yes**. With `m = 0` we print the list as it came.
- Can two items have the same code? **No**. The codes are all different.
- Can an update use a code that is not in the list? **No**.

### Questions about the fields

- Can a quantity be `0`? **Yes**, at the start and after an update.
- Can `delta` be negative? **Yes**, from `-10^5` to `10^5`. It can also be `0`.
- Can a quantity pass `2^31 - 1`? **No**. The biggest is `10^5 + 2000 × 10^5`, about `2·10^8`, so `int` is enough.

> **Note:** "Ignore" and "cut to 0" sound close, but they give different answers. `5` with `-7` stays `5` when we ignore, and becomes `0` when we cut.

### Questions about the output

- `n` lines, one per item, code then quantity.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
PEN 3, update PEN -4   ->  PEN 3
```

**Why this example?** The only update would make `3 - 4 = -1`, so it is ignored. It is the smallest case of the rule.

```text
JAM 5, TEA 3, updates JAM -7, TEA -3   ->  JAM 5, TEA 0
```

**Why this example?** JAM shows "ignore, not cut": it stays `5`. TEA shows that exactly `0` is allowed.

```text
RICE 10, DAL 4, OIL 0, updates DAL -3, OIL -1, RICE 5, DAL -2   ->  RICE 15, DAL 1, OIL 0
```

**Why this example?** It has allowed and ignored updates, two updates on the same item, and an item at `0` from the start. We will use it for the hand run.

Some observations:

- Each update touches **one** item, the one whose code matches.
- We must first **compute** the new quantity and only then **decide** whether to store it.
- Updates must run in input order: DAL `-3` then `-2` is not the same as `-2` then `-3` here, because the second one may be ignored.

### Brute force

The most direct idea skips records: keep two lists, `codes` and `qty`, and for each update search the position of the code.

```python
j = codes.index(code)
if qty[j] + delta >= 0:
    qty[j] += delta
```

This is correct. But the code and the quantity of one item now live in two places. Insert or remove an item in one list and forget the other, and every later answer is about the wrong item. The record keeps them together.

### Optimal

Let's write `applyUpdate` with the record. Walk the list, find the item with the same code, compute `newQty`, and store it only when it is not below `0`.

```python
def apply_update(stock, code, delta):
    for i in range(len(stock)):
        if stock[i].code == code:
            new_qty = stock[i].qty + delta
            if new_qty >= 0:
                stock[i].qty = new_qty
            return
```

Let's run it by hand on the third example, starting from the stock `RICE 10, DAL 4, OIL 0`:

- `DAL -3`: index `1` matches. `4 + (-3) = 1`. Is `1 >= 0`? Yes. DAL is now `1`.
- `OIL -1`: index `2` matches. `0 + (-1) = -1`. Is `-1 >= 0`? No. Ignore; OIL stays `0`.
- `RICE 5`: index `0` matches. `10 + 5 = 15`. Store. RICE is now `15`.
- `DAL -2`: index `1` matches. `1 + (-2) = -1`. No. Ignore; DAL stays `1`.
- `main` prints the list in order: `RICE 15`, `DAL 1`, `OIL 0`.

A wrong turn worth seeing: in C++, a first try often writes `void applyUpdate(vector<Item> stock, ...)`. It compiles, and inside the function the quantities really change. But `stock` is a copy, it is thrown away at `return`, and `main` prints `RICE 10, DAL 4, OIL 0`. **Lesson: a function that must change the caller's data takes it by reference (`&`) in C++; `const&` is only for reading.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the C++ parameter `vector<Item>&`, with the `&` and without `const`? Yes.
- Do we compute `newQty` before we store anything? Yes.
- Is the check `newQty >= 0`, so exactly `0` is allowed? Yes.
- Do we stop after the matching item? Yes, `return`: codes are unique.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each update, whether it is stored or ignored, and the printed list.

[[visual:stock-update-dry-run]]

### What is the time complexity?

Each update scans at most `n` items, so all updates take `O(n · m)`, at most `1000 × 2000 = 2·10^6` steps. Printing is `O(n)`. The time complexity is `O(n · m)`.

### What is the space complexity?

The list takes `O(n)`. `applyUpdate` needs only `O(1)` extra, because it changes the records where they are instead of copying them.

### Interesting observations

- Passing by reference is not only about speed here: without it, the answer is simply wrong.
- Java and C++ differ: a Java array of objects is shared, a C++ vector passed without `&` is copied.
- "Compute, then decide, then store" keeps the rule in one `if`.

### Common mistakes

- Taking the C++ vector by value, so no change reaches `main`.
- Adding `delta` with no check, so a quantity becomes negative.
- Writing `max(0, qty + delta)`, which cuts to `0` instead of ignoring.
- Using `> 0` instead of `>= 0`, which wrongly ignores an update that ends at exactly `0`.

### Edge cases our tests check

No updates, an ignored first update, a change of `0`, many updates on one item through exactly `0`, `10`-character codes, and `1000` items with `2000` updates.

### Interview follow-ups

- "Print how many updates were ignored." Make `applyUpdate` return `true` or `false` and count the `false` ones in `main`.
- "There are `10^5` items." The scan per update becomes too slow; a map from code to index (a later chapter) finds the item in one step.

**Reflection links a new idea to an old one: this is the same reference rule we used for arrays in functions, and now it decides whether a record's field really changes.**
