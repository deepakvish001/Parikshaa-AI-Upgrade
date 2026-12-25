## Problem

**Give each costume to an allowed tailor so that the sum of finishing hours is smallest, and report that sum and the last hour.**

```text
Input   Output
4 3     5 2
2 1 2
1 1
1 1
2 2 3
```

Two costumes are stuck with tailor 1. The other two can each go to their own free tailor, so the sum is 1 + 2 + 1 + 1 = 5.

## Understand The Problem

- Only the number of costumes of each tailor matters.
- A tailor with `L` costumes adds `L(L+1)/2`.
- Every costume has at least one tailor, so a plan always exists.

> **Note:** Choosing the least busy tailor for each costume and never looking back can trap a later costume.

## Coming Up With The Solution

### Example 1: a moved costume

Costume A can go to tailor 1 or 2, costume B only to tailor 1. If A went to tailor 1 first, B would wait till hour 2. Moving A to tailor 2 gives hours 1 and 1.

**Why this example?** It shows that the tailor whose load grows may be far from the new costume.

### Brute force

Trying every tailor for every costume grows as a power of the number of costumes.

### Optimal

Loads should be as even as the permissions allow, since each extra costume on a tailor costs one more than the previous. Add a costume. Search from its tailors, and from each tailor follow the costumes he holds to their other tailors. Every tailor reached can receive one more costume by shifting along the path, while the loads in between stay equal. Choose the smallest load among them and shift. No chain of moves can lower the sum afterwards.

## Writing The Solution

Read the input, call `totalWaiting`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tailors-total-waiting-hours-run]]

The time complexity is O(n · (n + m + K)), K is the sum of t and the extra space is O(n + m + K).

Common mistake: only limiting the largest load. That gets the last hour right but not the sum.

**Move old work along a path so that the lightest reachable worker grows.**
