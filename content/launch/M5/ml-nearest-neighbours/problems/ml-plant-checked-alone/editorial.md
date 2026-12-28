## Problem

**Repair a program that names plants by their nearest record, so that the other plants no longer change the answer.**

```text
Input     Output
2         1 0.509902
4 2 1     2 0.600000
100 2 0   1 0.800000
300 2 1
100 6 2
300 6 3
290 3
4 2 2
100 2 0
300 2 1
100 6 2
300 6 3
160 6
220 2
```

The plant (290, 3) is alone. The broken program turns it into (0, 0) and names it 0; measured by the records it is 0.509902 from record 1.

## Understand The Problem

- The spread belongs to the records, not to the plants being checked.
- A measurement that is the same in all records is left out.
- Distances count standard deviations, so they have no unit.

> **Note:** The same fault is common in real systems: tests on a large batch look fine, and the first single request from a user goes wrong.

## Coming Up With The Solution

### Example 1: heights only

Records 10 (name 1), 20 (name 2) and 60 (name 3), plant 55 alone. The mean is 30 and the spread √(1400/3) = 21.602469. The plant is 5/21.602469 = 0.231455 from record 60: name 3. The broken program puts the plant at 0, the mean, and answers name 2.

**Why this example?** One number is enough to see a plant slide to the middle of the records.

### Brute force

Compare every plant with every record in a loop. It is right, but a million pairs with four measurements take seconds in plain Python.

### Optimal

Follow a single plant through the old program: its mean is itself and its spread is 0, so nothing of it is left. The repair is to work out mean and spread once, from the records, and to use them for both tables. Everything after that can stay as it is.

## Writing The Solution

Read the input, call `name_plants`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m n d) and the extra space is O(m n).

Common mistake: Joining records and plants before scaling. It looks fair, but the answer for one plant still depends on its company.

**One ruler for all, made from the training rows.**
