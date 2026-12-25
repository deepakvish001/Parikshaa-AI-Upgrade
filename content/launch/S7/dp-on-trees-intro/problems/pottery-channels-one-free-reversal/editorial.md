## Problem

**Choose the tank shed so that re-laying wrong channels costs the least, with the costliest one free.**

```text
Input       Output
6           5 3
1 1 2 2 3
1 1 0 1 1
4 7 2 5 3
```

From shed 5 only two channels are wrong, costing 7 and 3. The helper takes the 7, so the payment is 3.

## Understand The Problem

- A channel is wrong when it points towards the tank.
- The free channel is chosen among the wrong ones of that tank shed.
- One shed means no channels and no payment.

> **Note:** The best shed for the plain sum can be a different shed after the free channel is taken off.

## Coming Up With The Solution

### Example 1: two channels into one shed

Sheds 2 and 3 both send water into shed 1, with costs 5 and 8. From shed 1 both are wrong: pay 13 - 8 = 5. From shed 2 only channel 3 is wrong: pay 8 - 8 = 0. From shed 3 only channel 2 is wrong: pay 0 too. Shed 2 wins the tie.

**Why this example?** A sum of 8 costs nothing while a sum of 13 costs 5.

### Brute force

Search the lane from every shed. That is about 10 billion steps.

### Optimal

Moving the tank across channel v flips only that channel, so the wrong total moves by plus or minus cost[v]. For the maximum, look at the path from shed 1 to v. Channels off the path are wrong if they point up. Channels on the path are wrong if they point down. Find the largest upward cost in every branch from the bottom, keeping the best two at each shed. Going down, a child takes the other best branch of its parent, adds its own subtree, and keeps the largest downward cost on the path. The payment is total minus that maximum.

## Writing The Solution

Read the input, call `clayShed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pottery-channels-one-free-reve-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: choosing the shed by the sum alone and subtracting the maximum afterwards.

**When rerooting needs a maximum, remember the two best branches.**
