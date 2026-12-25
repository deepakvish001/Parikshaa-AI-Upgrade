## Problem

**Choose k constables, at most c per station, with the largest total cases per total hours.**

```text
Input   Output
3 2 1   5 4
1 3 1
1 4 2
2 2 3
```

Only one of constables 1 and 2 can join. With constable 3, the choices are `(3+2)/(1+3) = 5/4` and `(4+2)/(2+3) = 6/5`. The first is larger.

## Understand The Problem

- `s_i` is the station, `a_i` the cases, `b_i` the hours.
- The rate divides the two totals. It is not the average of single rates.
- The answer is a reduced fraction.

> **Note:** A person with a great own rate and tiny hours moves the total rate very little, so sorting by own rate can fail.

## Coming Up With The Solution

### Example 1: two against one

Take `k = 2` and people with (cases, hours) `(1,1)`, `(5,6)`, `(30,50)`, all allowed. By own rate you take the first two: `6/7`. That is in fact the best pair here, since `31/51` and `35/56` are smaller.

**Why this example?** It shows how one long worker pulls the total rate down.

### Brute force

Try every group of `k` people and check the limit. For 50000 people the number of groups is astronomically large.

### Optimal

A team reaches rate `p/q` exactly when `sum(a·q - b·p) >= 0`. For a fixed rate the best team takes values from the largest down and skips stations that are full; this greedy is right because the limit per station is a partition rule. Start with rate 0, build the best team, take its rate, repeat. The rate grows each time and stops at the optimum.

## Writing The Solution

Read the input, call `bestRate`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:task-force-hours-per-station-run]]

The time complexity is O(n log n · I), I is the few rounds of the method and the extra space is O(n).

Common mistake: trimming each station to its `c` best own rates before the search. The right `c` people of a station change with the rate.

**Turn a ratio into "is some sum at least zero", then solve that choice exactly.**
