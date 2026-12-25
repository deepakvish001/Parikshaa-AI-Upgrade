## Problem

**How do you build a till that applies any mix of offers in order?**

```text
Input            Output
2 4              1
10 25            2
free 1 3         63
pct 10           1
bill 2 1 3 2 2
used 1
```

The full price is 80. The free unit takes 10, leaving 70. The percentage looks at 70, not 80, and takes 7.

## Understand The Problem

- Each rule sees the amount left by the rules before it.
- A used count grows only when money really came off.

> **Note:** a dropped number is never given again, so a new rule does not inherit it.

## Coming Up With The Solution

### Example 1: order of two offers

A bill of 100 meets `pct 50` and then `flat 100 40`. The percentage leaves 50, which is below 100, so the flat offer gives nothing and 50 is paid. In the other order 40 comes off first and half of 60 leaves 30.

**Why this example?** the same two rules give two different bills.

### Brute force

Store each offer as a kind word and numbers, and test the word inside `checkout`. It works, but every new offer edits the till, and the till grows with each kind.

### Optimal

The till only needs to ask one thing: how much does this rule take off this bill when this much is due? That is the pure virtual function of `Rule`. Each offer overrides it with its own numbers. The till owns the rules through `unique_ptr`, so `drop` is one `erase` and the object is destroyed by itself. It caps the cut at `due` in one place and counts the use there. Keep money in `long long`.

## Writing The Solution

Make one `Till`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * r * c) and the extra space is O(r).

Common mistake: dividing the quantity of each line by `k` on its own.

**Ask every rule the same question and let the object answer.**
