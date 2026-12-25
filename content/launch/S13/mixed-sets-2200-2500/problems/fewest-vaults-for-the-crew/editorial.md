## Problem

**Find the fewest vaults to open so that the crew can carry out `G` chests, and the number of such sets.**

```text
Input   Output
3 3 4   2 2
3 2 2
2 111
1 011
1 100
```

Vaults 1 and 2 give 4 chests, and so do vaults 1 and 3. Vaults 2 and 3 give only 3, and one vault gives at most 2. So 2 vaults, in 2 ways.

## Understand The Problem

- An explorer takes at most `h_i` chests, and at most one from each vault.
- Only the number of open vaults matters, not how many chests they hold.
- More open vaults never hurt, but a vault can be useless.

> **Note:** Vaults are few and explorers many, so think about sets of vaults.

## Coming Up With The Solution

### Example 1: where the crew gets stuck

Vault 1 has 1 chest, vault 2 has 9. Three explorers read only script 1, one reads only script 2. Vault 1 runs empty after 1 chest, and vault 2 has only one reader. So they carry 2, although there are 10 chests and 4 useful explorers.

**Why this example?** The limit is a mix: chests at one vault, hands at the other.

### Brute force

Run a flow for each of the 65536 sets of vaults, on a network with 40000 explorers. Far too slow.

### Optimal

By the minimum cut, the best total for the open set `U` is the smallest value over all `X` inside `U` of the chests in `U` without `X`, plus `use(X)`, the sum of `min(h_i, scripts of X he reads)`. An explorer uses his `j`-th hand in `X` if he reads at least `j` scripts of `X`. For each `j` go through the vaults one after the other. Keep, for every set, how many explorers have 0, 1 or 2 matches so far. A vault in `X` raises the matches of its readers by one, a vault outside does not. This gives `use` for all sets. Then take the minimum of `use(X)` minus the chests of `X` over all subsets, and add the chests of `U`.

## Writing The Solution

Read the input, call `fewestVaults`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fewest-vaults-for-the-crew-run]]

The time complexity is O(n·K + K · 2^K) and the extra space is O(2^K).

Common mistake: taking only the smaller of all chests and all hands.

**When one side is small, try all cuts of that side.**
