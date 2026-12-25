## Problem

**For each race, count the boats with no other boat of close length in the race.**

```text
Input          Output
5 3 2          1
5 12 6 20 13   1
1 3            3
1 5
2 4
```

In race 1 of sample 1 the lengths are 5, 12 and 6 with D = 2. The boats 5 and 6 differ by 1 and pair up. The boat of length 12 has nobody, so the answer is 1.

## Understand The Problem

- The partner must be inside the same race.
- One boat can be the partner of many boats.
- A difference equal to D is allowed.

> **Note:** A longer race can only lower the need to sit out for a boat already in it.

## Coming Up With The Solution

### Example 1: three boats

Take D = 1 and lengths 4, 9, 5. In race 1 to 3 the boats 4 and 5 pair up and only 9 sits out. In race 1 to 2 the lengths 4 and 9 both sit out.

**Why this example?** The same boat sits out in one race and not in a longer one.

### Brute force

For each race, sort its lengths and check neighbours. With 40000 races of 40000 boats this is far too slow.

### Optimal

For boat i let L be the nearest earlier entry with a length within D, and R the nearest later one. A segment tree over lengths that stores the latest position finds them. Boat i sits out of race l..r exactly when L < l ≤ i ≤ r < R. Answer the races in order of l. Boat i is switched on when l becomes L + 1 and off after l passes i. For switched-on boats, count those with i ≤ r and subtract those with R ≤ r. Two Fenwick trees do both.

## Writing The Solution

Read the input, call `sitOut`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:boats-with-no-one-to-race-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: keeping only the boat of the closest length as the partner. A boat that is a little less close may stand nearer in the list.

**Turn "no partner inside" into two walls, one on each side, and sweep.**
