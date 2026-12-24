## Problem

**Find the shortest ride from s that visits every listed station.**

```text
Input              Output
8                  9
1 2 3 4 5 -1 6 7
2 3
7 5 6
```

In sample 1 the start is 2 and the list is 7, 5 and 6. The needed sections are 2-4, 4-7, 2-5, 2-1, 1-3 and 3-6, six of them. Twice is 12. The farthest listed station, 6, is 3 away, so 9 would remain.

## Understand The Problem

- The order of visits is your choice.
- The ride may end anywhere.
- Sections that do not lead to a listed station are never needed.

> **Note:** Riding twice is the price of coming back. Only the final way is never ridden back.

## Coming Up With The Solution

### Example 1: a fork

Take `1 2 3`, start 1, list 2 and 3. Both sections are needed, so a round trip costs 4. Ending at station 3, which is 1 away, saves 1: ride to 2, back, then to 3, which is 3 sections.

**Why this example?** It shows both the doubling and the one way that is not ridden back.

### Brute force

Try every station together with every set of already inspected ones. The number of sets doubles with each listed station, so only tiny lists are possible.

### Optimal

Search from `s` and remember for every station the previous one. For each listed station walk back until you meet a marked station, marking as you go; each needed section is counted once. A ride that returns to `s` uses each of them twice. Since it may end anywhere, end at the farthest listed station and save its distance. O(n).

## Writing The Solution

Read the input, call `shortestRide`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trolley-visits-listed-stations-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: going to the nearest station every time, or forgetting that no return is needed.

**Double the needed edges, then subtract the longest way you do not walk back.**
