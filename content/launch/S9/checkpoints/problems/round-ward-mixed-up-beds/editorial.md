## Problem

**Put every patient in the right bed with as few porter trips as possible.**

```text
Input             Output
8                 2
5 1 6 3 4 2 7 8
```

In sample 1 two odd beds hold even patients. Free swaps can never change which colour a patient is on, so two trips are needed, and two are enough.

## Understand The Problem

- Colour odd beds red and even beds blue.
- A patient is on the wrong colour when patient and bed differ in parity.
- There are as many wrong patients on red beds as on blue beds.

> **Note:** In a circle of odd length, beds `n` and `2` also have one bed between them, and they are an odd and an even bed.

## Coming Up With The Solution

### Example 1: five beds and six beds

With 5 beds, skip swaps go 1, 3, 5, 2, 4 and back to 1. That chain touches every bed, so any order can be made for free. With 6 beds the chains are 1, 3, 5 and 2, 4, 6. Take `2 1 3 4 5 6`: one red bed holds an even patient, so one trip.

**Why this example?** The two sizes behave completely differently, which is the heart of the problem.

### Brute force

Search over every arrangement with cost 0 and cost 1 moves. It works for 8 beds and nothing much larger.

### Optimal

Free swaps along a chain can arrange the chain in any way. For odd `n` there is one chain, so the answer is 0. For even `n` there are two chains. A side swap joins the chains and changes the number of wrong red beds by at most one, so we need at least that many trips. It is also enough: bring one wrong red and one wrong blue patient next to each other with free swaps, and use one trip to exchange them. Then sort each chain for free.

## Writing The Solution

Read the input, call `fewestPorterTrips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:round-ward-mixed-up-beds-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: forgetting that the ward is a circle, or counting wrong patients on both colours and paying twice.

**Find what the free moves can never change, then check whether the shape of the board breaks it.**
