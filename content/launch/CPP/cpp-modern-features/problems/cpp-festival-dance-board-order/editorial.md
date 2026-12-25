## Problem

**Which single comparison orders teams by points, then faults, then name?**

```text
Input       Output
3 2         bala mor
mor 10 2    mor hans
hans 10 1   mor 11 2
bala 7 0    bala 10 1
bala 3 1    hans 10 1
mor 1 0
```

After the first change all three teams have 10 points; hans and bala have 1 fault and mor has 2. bala comes before hans by name, so the board is bala, hans, mor. After the second change mor has 11 and leads.

## Understand The Problem

- More points is better, but fewer faults and a smaller name are better.
- Names are different, so no two teams are ever equal in the `set`.

> **Note:** a `set` treats two elements as the same when neither is smaller, which is why the name must be a key.

## Coming Up With The Solution

### Example 1: two teams level on points

Take `ravi` with 8 points and 2 faults and `tara` with 8 points and 1 fault. The first keys are equal, so the second decides: 1 is smaller than 2, so `tara` stands above `ravi`. The names are never looked at.

**Why this example?** it shows that a later key matters only after a tie.

### Brute force

Keep a plain list and sort it after every change with a comparator of three `if`s. With 2000 changes and 1000 teams this is about twenty million comparisons, and the `if`s are easy to get wrong.

### Optimal

`std::tie` builds a tuple of references without copying the strings. Tuples compare the first element, and move to the next only on a tie. Write the keys of `a` on the left and of `b` on the right, but swap the points, so that more points count as smaller. The `set` then keeps the leader at `begin()` and the last team at `rbegin()`.

## Writing The Solution

Read the input, call `operator<`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: swapping the whole tuples to reverse the points, which reverses faults and names too.

**One `tie` on each side, and swap only the keys that run backwards.**
