## Problem

**For a batch of turns make the targets with both networks, and return the mean Huber loss, the targets and the gradient at the network's output.**

```text
Input                              Output
1                                  1.312500
2 2                                2.500000 -0.250000 -0.125000 0.125000
0.5 1                              -1.000000 0.500000 -0.250000 0.250000
1 2 0 1 1 0 1 0 0 3 1 2 1 -1 1 1
0 1 5 1 1 1 -1 1 0 0 0 0 0 0 0 0
```

In the second turn the difference is 3, over the limit 1, so the slope is 1 and not 3; half of it reaches the gradient because `B` is 2.

## Understand The Problem

- The mean uses only the animals that can move.
- A clock that runs out does not make the board worthless.
- The target gets no gradient, although it comes from a network.

> **Note:** The gradients of the advantages of one turn always add up to 0, as adding the same number to all advantages changes no score. This is a fast check.

## Coming Up With The Solution

### Example 1: one next board

Free animals 0 and 2 have the online advantages 1 and 5, blocked animal 1 has 9. The choice is 2. The target network has $v = 2$ and advantages 3, 8, 1: the mean over the free ones is 2, so the value is 2 + 1 - 2 = 1. With $r = 4$ and $\gamma = 0.5$ the target is 4.5.

**Why this example?** The blocked animal has the largest number in both networks, so each forgotten mask gives another answer.

### Brute force

Go turn by turn and number by number. This is quick enough here, but a real batch runs on arrays.

### Optimal

One helper makes scores from an output and a mask and divides by at least 1. Choose with the online scores after setting blocked ones to minus infinity, look up the target score there, and drop it only for flag 1. The slope is $d$ cut at $\pm\kappa$ over `B`. It goes to $v$ as it is, to `act` with plus 1, and to each free animal with minus one over their number.

## Writing The Solution

Read the input, call `learning_step`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(B A) and the extra space is O(B A).

Common mistake: Multiplying minus infinity or a mean over nobody by 0 at a finished game. That gives `nan`, and one `nan` ruins the loss of the whole batch.

**Mask first, choose with one network, ask the other for the price.**
