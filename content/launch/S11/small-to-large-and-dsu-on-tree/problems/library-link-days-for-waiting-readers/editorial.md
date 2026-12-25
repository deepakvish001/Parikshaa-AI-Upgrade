## Problem

**Find for every waiting reader the first day on which their group of linked branches has the wanted title.**

```text
Input     Output
5 2 5 4   2 4 0 -1 2
2 7
4 9
1 7
3 9
2 7
5 4
3 7
1 3
2 1
4 5
5 3
```

In sample 1, the link of day 2 brings branch 2, which has title 7, into the group of branches 1 and 3. Readers 1 and 5 waited there, so their answer is 2.

## Understand The Problem

- A group is a set of branches joined by open links.
- A copy is never used up, so one copy serves every reader of its group.
- Day 0 means the reader's own branch had the title.

> **Note:** A group only grows, so once it has a title it keeps it. Each reader is therefore answered exactly once.

## Coming Up With The Solution

### Example 1: two readers waiting on both sides

Let branch 1 and branch 2 each have a reader of title 5, and branch 3 have a copy. Link 1-2 finds "waiting" on both sides, so the two lists are joined. Link 2-3 finds "available" against that list, and both readers get day 2.

**Why this example?** It shows the three cases of a shared title: both wait, one side has it, or both have it.

### Brute force

After each link, check every waiting reader against every holding. That is up to 25000 days times 20000 readers, before even looking at holdings.

### Optimal

Use a DSU. For every group keep a map from title to "available" or to the list of waiting readers. On a link between different groups, walk the smaller map and look each title up in the larger one. A missing title is moved over. If one side is available and the other waits, the waiting readers get today's number and the title becomes available. If both wait, join the two lists, shorter into longer. If the titles of the two maps differ, a moved entry lands in a map at least twice as large, so it moves at most about 15 times; a title found on both sides leaves one entry fewer, and the total stays O((h + r) log n).

## Writing The Solution

Read the input, call `servedDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:library-link-days-for-waiting-run]]

The time complexity is O((h + r) log n + m α(n)) and the extra space is O(n + h + r).

Common mistake: checking only whether the smaller side brings a copy to the larger side, and not the other way round.

**When two groups meet, only the keys of the smaller one can make something new happen.**
