## Problem

**Add the passengers at the stations whose farthest end below is exactly `k` stops away.**

```text
Input           Output
7               11
5 3 8 4 6 1 2
1
```

The four end stations have run 0. The stations with 3 and 8 passengers have run 1, and the junction has run 2. With k = 1 the total is 3 + 8 = 11.

## Understand The Problem

- Each tree number is the passengers at one station, and `-1` means no track there.
- The last number is `k`.
- The run looks only onward, to the farthest end.

> **Note:** Counting stops from the junction answers a different question.

## Coming Up With The Solution

### Example 1: a line with one short side

Take `6 1 2 -1 -1 3` with k = 1. The station with 1 passenger is an end, run 0. Under 2 there is one station, 3, so 3 has run 0 and 2 has run 1. The junction reaches 3 in two stops, so its run is 2. The total is 2.

**Why this example?** The junction has an end station right next to it, yet its run is 2, because the farthest end counts.

### Brute force

Fill an array of runs starting from the last station and going back, then add the passengers where the run is k. It is O(n) and needs the tree in arrays.

### Optimal

A station's run is 1 plus the larger run of the two stations after it, and a missing side counts as -1 so that an end station gets 0. So both sides must be solved first, which is postorder. While returning the run, add the passengers if it equals k.

## Writing The Solution

Read the input, call `shortTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stations-k-stops-before-line-e-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using the distance from the junction, or the nearest end station instead of the farthest.

**Height is found from below, depth from above.**
