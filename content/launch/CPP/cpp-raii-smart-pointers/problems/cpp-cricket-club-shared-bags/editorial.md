## Problem

**How do you let several members own one bag and destroy it with the last of them?**

```text
Input    Output
3 4      11 1 1
1 1 11   11 2 1
2 2 1    -1 0 1
3 1      -1 0 0
3 2
```

Member 2 copies member 1's pointer, so the count is 2. Member 1 leaves and the bag stays. When member 2 leaves, the count reaches 0 and the bag is destroyed.

## Understand The Problem

- `join` shares the same object, not a bag with the same id.
- `Bag::alive` counts objects, so two bags with equal ids are two.

> **Note:** joining a member with no bag also means leaving your own.

## Coming Up With The Solution

### Example 1: a chain of friends

Member 1 buys bag 3. Members 2 and 3 join, one after another: three owners. Member 1 leaves: two owners, one bag alive. Members 2 and 3 leave: the bag is gone.

**Why this example?** the bag lives as long as any owner, not as long as its buyer.

### Brute force

Store a bag number for every member, count matching numbers by a loop, and delete the bag when the count is 0. It costs `n` steps each time and every change needs the check.

### Optimal

One `shared_ptr<Bag>` per member does all of it. `make_shared` buys, assignment joins, `reset` leaves, and `use_count` answers `holders`. Assigning an empty pointer is correct when `other` has no bag, so `join` needs no test.

## Writing The Solution

Make one `KitRoom`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(n).

Common mistake: taking a local copy of the pointer before asking `use_count`, which gives one more than the truth.

**Every copy of a `shared_ptr` is one more owner.**
