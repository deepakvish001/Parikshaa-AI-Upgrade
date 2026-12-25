## Problem

**Choose trials so that every actor and every dress reaches its count, with the fewest total minutes.**

```text
Input   Output
3 3     10
1 1 1
1 1 2
1 4 5
3 2 6
7 8 2
```

Dress 3 needs two actors and everyone else needs one. Three cheap trials on the diagonal plus one more on dress 3 cost 10.

## Understand The Problem

- A trial counts for one actor and one dress together.
- The rules are minimums, so extra trials are allowed but cost time.
- A count larger than the other side makes it impossible.

> **Note:** A trial that helps both an actor and a dress is often worth more than two cheap trials that help one side each.

## Coming Up With The Solution

### Example 1: a tempting free trial

Two actors and two dresses each need one. The times are 0, 1 for actor 1 and 1, 100 for actor 2. Taking the free pair first leaves the pair costing 100. The two crossed pairs cost 2 in total. The flow finds them because a later path can cancel the free pair.

**Why this example?** The cheapest single trial is not in the best set, so choices must be undone.

### Brute force

Try every set of trials and check all the counts. With 225 pairs this is out of reach.

### Optimal

Connect source to actor i with capacity a[i] at cost minus a huge B, and with m - a[i] more at cost 0. Do the same from each dress to the sink with b[j] and n - b[j]. Actor to dress edges have capacity 1 and cost w. Augment while the path cost is negative. Each duty unit is worth more than any set of trial times, so all duties are filled. Add B times the sum of all a and b back to the cost.

## Writing The Solution

Read the input, call `cheapestTrials`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:costume-trials-for-actors-and-run]]

The time complexity is O((n·m)² · (n + m)) and the extra space is O(n·m).

Common mistake: finding the shared trials first and freezing them before filling the rest.

**A lower bound becomes an edge with a huge bonus, and the flow stops when nothing pays.**
