## Problem

**Say when each student gets food, or that they walk away because too many are at the counter.**

```text
Input   Output
4       6
1 5 0   9
2 3 1   -1
3 4 1   11
6 2 1
```

Student 3 sees students 1 and 2 and has limit 1, so walks away. Student 4 arrives when student 1 has just left.

## Understand The Problem

- The count includes the one being served.
- A student who walks away adds no work.
- After an idle gap the counter starts at the arrival minute.

> **Note:** Food is ready in the order of joining, so ready minutes only increase.

## Coming Up With The Solution

### Example 1: a short rush

Arrivals at 10, 11 and 14, each needing 4 minutes, limit 1. The first is ready at 14. The second joins and is ready at 18. At 14 the first has gone, so the third sees one person, joins and is ready at 22.

**Why this example?** The third student arrives exactly when food is ready, which is where `<` and `<=` differ.

### Brute force

Count at each arrival all earlier students who are still there. With 40000 students that is about 800 million looks.

### Optimal

Keep a queue of ready minutes. At arrival `t`, remove from the front while it is at most `t`. If the size is more than `p`, answer -1. Otherwise start at the last ready minute, or at `t` if the queue is empty, add `d`, and push it.

## Writing The Solution

Read the input, call `foodMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:canteen-counter-walk-away-if-c-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting a student whose food became ready at this very minute.

**When things leave in the order they came, a queue is enough.**
