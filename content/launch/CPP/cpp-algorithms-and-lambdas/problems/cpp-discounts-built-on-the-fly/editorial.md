## Problem

**How do you build new price functions out of old ones at run time, some frozen and some following a changing rate?**

```text
Input        Output
7            450
rate 10      400
frozen
live
rate 20
bill 1 500
bill 2 500
chain 1 2
```

The rate is 10 when both offers are made and 20 when the bills come. The frozen offer captured the value 10. The live offer captured a reference, so it sees 20.

## Understand The Problem

- Making an offer prints nothing; only `bill` does.
- A new offer built from old ones takes a snapshot of them, uses included.
- The live rate stays live even deep inside a chain.

> **Note:** the order in a chain matters: first `i`, then `j`.

## Coming Up With The Solution

### Example 1: a limit that is copied

Make `flat 5`, then `first 2` of it, and bill it once on 20: it pays 15 and has one use left. Copy it. Bill the old one: 15, and it is used up. Bill the copy: it still pays 15, because it kept its own count.

**Why this example?** a shared counter would have made the copy charge 20.

### Brute force

Before each bill copy the whole list of offers, use the copy and put it back. The answers are right, but 30000 offers and 30000 bills mean about 900 million copies.

### Optimal

An offer is a `std::function<long long(long long)>`. `flat` and `frozen` capture a number by value. `live` captures a reference to the member `rate`; the shop lives longer than its offers, so the reference never dangles. `chain` copies the two offers into the new lambda. `first` captures a copy of the offer and a counter in a `mutable` lambda, so copying the offer copies the count. A bill calls one function, at most 20 parts deep.

## Writing The Solution

Make one `Shop`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * 20) and the extra space is O(q * 20).

Common mistake: capturing a local variable by reference in a lambda that is stored: the variable is gone when the lambda runs.

**Capture by value to remember, by reference to follow, and only follow what lives long enough.**
