## Problem

**How do `k` threads count `k` blocks of boxes, and how does the main thread put their results together?**

```text
Input            Output
5 2              150 2 90
10 20 30 40 50   2
```

Five boxes for two clerks give blocks of three and two boxes. They hold 60 and 90, so the total is 150, block 2 is the richest, and two threads read boxes.

## Understand The Problem

- Each box is read exactly once, by a thread that is not the main one.
- The three numbers are printed as soon as your method returns.

> **Note:** two threads never write the same place here, so no lock is needed.

## Coming Up With The Solution

### Example 1: seven boxes, three clerks

With seven boxes and three threads the sizes are 3, 2, 2. For the money 1, 2, 3, 4, 5, 6, 7 the slots become 6, 9 and 13. After the three joins the main thread adds them to 28 and picks block 3 with 13.

**Why this example?** the sizes show what happens to the box left over after an equal split.

### Brute force

One loop over all the boxes on the main thread gives the right numbers in the same time, but no thread shares the work, which is what the task is about.

### Optimal

Work out the borders of the blocks first. Start one thread per block; it adds into a local `long` and writes the result once into its own slot of an array. Start all of them before joining any, so that they really run side by side. After the last `join()` every slot is visible to the main thread. Walk the slots, adding the total and keeping the first largest.

## Writing The Solution

Read the input, call `countBoxes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(k).

Common mistake: combining before joining, or giving every block `n / k` boxes and losing the rest.

**Separate slots while working, `join()` before reading.**
