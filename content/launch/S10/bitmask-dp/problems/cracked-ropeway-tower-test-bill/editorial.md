## Problem

**Choose tests one by one so that the cracked tower is always found, with the least total money over all recorded cases.**

```text
Input     Output
3 3       18
5 1 1
2 1 1
2 1 2
2 2 1 2
```

Testing tower 1 first settles 5 of the 7 cases at once. Testing towers 1 and 2 together first would leave the 6 heavy cases needing a second test.

## Understand The Problem

- `w[i]` says how many cases point at tower `i`; it is not a price.
- A test that does not split the possible towers tells nothing and only costs money.
- The answer is a whole number because every case pays whole prices.

> **Note:** The best first test is often neither the cheapest nor the most even one.

## Coming Up With The Solution

### Example 1: four towers with two halving tests

Towers 1 to 4 have records 1, 1, 1, 1. Test A lists 1 and 2 for 3, test B lists 1 and 3 for 5. Run A first: 4 cases pay 3, that is 12. Each pair then needs B: 2 cases pay 5 on both sides, 20 more. Total 32. Running B first gives 20 + 12 = 32 as well.

**Why this example?** It shows that the price of a test is multiplied by the number of cases that reach it.

### Brute force

Try every test, then solve both parts from scratch. The same sets are solved a huge number of times.

### Optimal

The results so far matter only through the set S of towers still possible, at most 2^16 sets. If a test with list T splits S, every case in S pays its price, so it adds `price * weight(S)`, and then `S & T` and the rest are independent smaller problems. Fill the sets in increasing order. A set with one tower costs 0, and a set that no test splits is impossible.

## Writing The Solution

Read the input, call `cheapestSearch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cracked-ropeway-tower-test-bil-run]]

The time complexity is O(2^n · m) and the extra space is O(2^n).

Common mistake: picking each test by a rule such as the cheapest or the most even. A good rule for one step can leave two bad parts.

**When answers narrow down suspects, the DP state is the set of suspects.**
