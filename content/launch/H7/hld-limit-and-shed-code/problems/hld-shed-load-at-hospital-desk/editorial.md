## Problem

**Keep a short queue in which important requests are done first and unimportant ones are dropped first.**

```text
Input               Output
8                   kept all
2 10                kept all
add 0 report 5      dropped report
add 1 bill 3        dropped visit
add 2 ambulance 1   doing ambulance
add 3 visit 3       doing bill
take 4              idle
take 5
take 6
```

The `ambulance` pushes out the `report`, the least important of the 3. The `visit` is no more important than the `bill` and came later, so it is turned away itself.

## Understand The Problem

- A server can do only so much. If more comes, something is lost; the only choice is what.
- A long queue does not save anybody: the answer comes when the person has already left.
- A drop is quick and honest. The app can say at once that it should be tried later.

> **Note:** Those who have left are not drops. They take no place, so they must go before you count.

## Coming Up With The Solution

### Example 1: an empty place that looks taken

Take `size` 2 and `patience` 5. `x` of level 1 arrives at 0 and `y` of level 3 at 4. At 6 `z` of level 4 arrives. `x` has waited 6 and has left, so only `y` is inside and `z` goes in. At 9 `y` has waited 5 and is still there: `take` returns it.

**Why this example?** If `x` still counted, `z` would be dropped for a request that nobody waits for.

### Brute force

Keep a plain list and sort it at each call. With 500 places and 2000 calls this is still quick, but it does the whole order again to find just its 2 ends.

### Optimal

Give each level a line of its own. Arrivals join at the back, so in every line the front is the oldest. Old requests leave from the front. `take` goes to the most important line that has anybody and takes its front. A drop goes to the least important line and takes its back. Put the newcomer in before you choose: then it is compared by the same rule as all others.

## Writing The Solution

Make one `Desk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per call, spread over all calls, for the 5 levels and the extra space is O(size).

Common mistake: Refusing at the door whenever the queue is full. It is the easiest code, and it works while all requests are equal. On a bad day it keeps reports inside and sends the ambulance away.

**When you must lose something, lose what matters least and has waited least.**
