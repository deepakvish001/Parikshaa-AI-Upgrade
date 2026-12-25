## Problem

**How do you write one checked and one unchecked exception and let both leave a method?**

```text
Input        Output
3 500        total 40
2 100 250    checked HeavyParcelException: over by 120
2 300 620    unchecked BadWeightException: bad weight 0
3 50 0 900
```

The first bag is good: 10 + 30 rupees. The second holds a 620 g parcel against a limit of 500 g. The third has a weight of 0 before anything heavy, so only that is reported.

## Understand The Problem

- The first wrong parcel decides the line; the rest of the bag is not looked at.
- The program prints `checked` or `unchecked` by looking at the class you wrote.

> **Note:** a parcel of exactly `limit` grams is fine.

## Coming Up With The Solution

### Example 1: one heavy parcel

Take a limit of 200 and the bag 150, 230, 0. The parcel of 150 g costs 20. The parcel of 230 g is over the limit, so `bagTotal` throws with `over by 30`. The loop stops there, and the weight 0 is never checked. The caller catches the exception and prints it.

**Why this example?** it shows that a throw ends the whole method, not one turn of the loop.

### Brute force

Return special numbers such as `-1` for each kind of error. The caller then has to remember what every number means, and the message is lost. The exception carries the name and the message by itself.

### Optimal

The family of the class decides the kind. `extends Exception` makes `HeavyParcelException` checked, so the compiler demands `throws HeavyParcelException` on `bagTotal` or a `catch` inside it. `BadWeightException` extends `IllegalArgumentException`, which is a `RuntimeException`, so nothing has to be declared. Both travel up to the caller in the same way at run time; the difference is only what the compiler asks of you.

## Writing The Solution

Read the input, call `bagTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total parcels) and the extra space is O(1).

Common mistake: making every exception a `RuntimeException` because it compiles with less typing.

**Checked means the compiler makes someone deal with it.**
