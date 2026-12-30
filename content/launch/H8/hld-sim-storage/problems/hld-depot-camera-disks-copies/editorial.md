## Problem

**Find a disk type, a number of disks and a number of copies that hold the recordings safely, fit in the rack and stay within the budget.**

```text
Input
2
{"cameras": 20, "gb_day": 10, "years": 1, "types": [[4, 9000, 2], [16, 24000, 2]], "rebuild_gb": 500, "loss_one_in": 1000000, "slots": 60, "budget": 420000}
{"cameras": 20, "gb_day": 10, "years": 1, "types": [[4, 9000, 2], [16, 24000, 2]], "rebuild_gb": 500, "loss_one_in": 1000000, "slots": 40, "budget": 440000}

Output
{"type": 0, "disks": 46, "copies": 2}
space:ok apart:ok loss:ok rack:ok cost:ok
{"type": 1, "disks": 18, "copies": 3}
space:ok apart:ok loss:ok rack:ok cost:ok
```

Small disks reach the loss limit with 2 copies; when the rack is too small for them, big disks with 3 copies take over.

## Understand The Problem

- A copy multiplies the space, so it is the dearest way to be safer.
- The time of a rebuild counts as much as the quality of the disk.
- `disks` is for all copies together, not for each copy.

> **Note:** The loss formula treats disks as failing on their own. A fire in the depot takes all copies at once, so a real plan keeps one of them elsewhere.

## Coming Up With The Solution

### Example 1: a rebuild on two disk sizes

Say disks fail 4% a year and are filled at 100 GB an hour. A 5 TB disk needs 50 hours, a 20 TB disk 200 hours. In that time the second copy fails with four times the chance on the big disk.

**Why this example?** The same number of copies is four times less safe there, although both disks have the same failure rate.

### Brute force

Up to 5 types, 4 numbers of copies and 1000 disks make 20000 designs a case.

### Optimal

Once the type and the copies are fixed, the loss is fixed too and only the disks are open. More disks than needed help nothing, so take the fewest that hold the space and keep the copies apart. That leaves at most 20 designs. Run each in the simulator and keep the cheapest that holds.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(types · copies) and the extra space is O(1).

Common mistake: Choosing the disk by the price of a TB and the copies by habit. The two belong together: a cheap big disk can cost a whole copy more.

**Copies are only as safe as the rebuild is quick, so count its hours, not just the copies.**
