## Problem

**How do you turn a list of (name, house) pairs into one list of names per house?**

```text
Input      Output
3          jal 2 asha om
asha jal   vayu 1 uma
om jal
uma vayu
```

The first entry creates the list of `jal`, the second adds to it, and the third creates the list of `vayu`.

## Understand The Problem

- Entries of one house need not stand next to each other.
- A repeat means the same name and the same house.

> **Note:** the order of the houses is the order of first appearance, not of the alphabet.

## Coming Up With The Solution

### Example 1: a house that comes back

Read `ram jal`: create `jal: [ram]`. Read `lata agni`: create `agni: [lata]`. Read `sita jal`: the list of `jal` already exists, so it becomes `[ram, sita]`. Read `ram jal` again: the pair was seen, so nothing changes.

**Why this example?** it has both traps, a house that returns and a repeated entry.

### Brute force

Collect the houses first and then scan all entries once for every house. It is simple and right, but with many houses it reads the same entries again and again.

### Optimal

Walk the entries once. `groups.setdefault(house, [])` returns the list of the house, creating it when the house is new, so the houses enter the dictionary in the right order. A set of pairs already seen tells quickly whether the name is a repeat. The input list is only read.

## Writing The Solution

Read the input, call `group_by_house`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * k) and the extra space is O(n).

Common mistake: making a new list each time the house changes from the previous entry, which loses earlier names.

**Grouping is one dictionary of lists and one pass.**
