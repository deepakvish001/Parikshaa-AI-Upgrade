## Problem

**For each ask, print the k-th passenger name in dictionary order among names with the given start.**

```text
Input          Output
8              rani
add ravi       ravi
add rani       ravindra
add ravindra   -
add ravi
ask ra 1
ask ra 3
ask ravi 3
ask s 1
```

After four adds, the names with `ra` are `rani`, `ravi`, `ravi`, `ravindra`, so the 1st is `rani` and the 3rd is `ravi`.

## Understand The Problem

- A repeated name takes several places in the order.
- A name comes before every longer name that begins with it.
- The answer only uses names added before the ask.

> **Note:** Dictionary order in a trie is: the name ending at a node first, then the branches from `a` to `z`.

## Coming Up With The Solution

### Example 1: a short name and longer names around it

Add `dev`, `devi`, `dev` and `deep`, then ask `de 4`. At node `de`, no name ends. The branch `e` holds `deep`, 1 passenger, so skip it and 3 remain. The branch `v` holds 3 passengers. At `dev`, 2 names end here, so k = 3 passes them and 1 remains, which is `devi`.

**Why this example?** One branch is skipped whole and some names end in the middle of the path.

### Brute force

Pick the matching names at every ask and sort them. With 20000 names and 20000 asks this is hundreds of millions of steps.

### Optimal

Each node keeps how many passengers pass it and how many end on it. Walk to the node of `p`; if it is missing or has fewer than `k`, print `-`. Otherwise, while `k` is above the number ending here, subtract it and go to the first child whose count is at least `k`, subtracting the counts of the earlier children.

## Writing The Solution

Read the input, call `chartNames`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:reservation-chart-kth-name-wit-run]]

The time complexity is O(total letters · 26) and the extra space is O(total letters).

Common mistake: visiting the children before the name that ends at the node.

**Counts in a trie let you jump straight to the k-th word.**
