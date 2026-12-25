## Problem

**How do you remove all light cows from a list in one walk while the farmer's iterators to the others keep working?**

```text
Input    Output
4 4      1
50 0     35
20 0     4 1 5
30 1     1 3 4 5
60 0
2 40
3 1 5
1 10 0
4
```

With limit 40, cows 2 and 3 are light, but cow 3 has a bell, so only one is sold. The farmer's iterator still points at cow 3 and adds 5 to its weight. Cow 5 comes, and the tags are 1, 3, 4, 5.

## Understand The Problem

- A cow with a bell never leaves, however light it is.
- A weight equal to the limit is not less than it, so that cow stays.
- The number printed for a sale is how many cows left.

> **Note:** a `Cow` cannot be copied, so the herd cannot be rebuilt.

## Coming Up With The Solution

### Example 1: two light cows side by side

Take weights 8, 3, 2, 9 with no bells and limit 5. The walk keeps 8, removes 3, then looks at 2 and removes it too, and keeps 9. Each node is visited once, also the one right after a removed node.

**Why this example?** neighbours are where a loop with its own `erase` usually goes wrong.

### Brute force

Erase one light cow, then start again from the first cow. It is safe, but with fifty thousand belled cows in front and fifty thousand light ones behind, it walks billions of steps.

### Optimal

`list` offers `remove_if`. Give it a lambda that returns true for a cow without a bell and lighter than the limit. It passes over the list once and unlinks and destroys the matching nodes. All other nodes stay where they are, so their iterators remain valid. It returns nothing in C++17, so take the size before and after. A hand written loop also works: `it = herd.erase(it)` when the cow leaves, else `++it`.

## Writing The Solution

Read the input, call `sellLight`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: writing `it = herd.erase(it)` and then `++it` as well, which skips the next cow and may step past the end.

**Let the container do the removing; it already knows how to walk safely.**
