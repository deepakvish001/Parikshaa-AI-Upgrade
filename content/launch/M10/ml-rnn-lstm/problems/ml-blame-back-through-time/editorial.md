## Problem

**Find the loss of a recurrent tagger and the exact slope of that loss for all five weights.**

```text
Input       Output
1           0.244450
1 2 1 1 2   -0.107074
1 0         -0.194171
-1 0        -0.362028
1           -0.139231 0.139231
1           -0.216865 0.216865
0
1 -1
0 0
```

The marked step gives the slope -0.433730 at its state, -0.254954 inside its tanh, and -0.194171 for U after meeting the state 0.761594.

## Understand The Problem

- `-1` in `Y` drops a piece from the loss, not from the states.
- $M$ counts marked pieces over the whole batch, not in each row.
- `db` and `dc` are sums of slopes, since the bias has input 1.

> **Note:** One backward pass costs about as much as one forward pass, however many weights there are.

## Coming Up With The Solution

### Example 1: two steps with one number

Let U = 0.5 and the slopes at the two states from their own scores be 0.2 and 0.4, with states 0 and 0.6. Inside step 2: 0.4 * (1 - 0.36) = 0.256. It sends 0.256 * 0.5 = 0.128 back. State 1 has 0.2 + 0.128 = 0.328.

**Why this example?** It shows the two sources of slope at state 1; leaving out 0.128 is the classic error.

### Brute force

Nudge each weight and run forward again. With 7,000 weights that is 7,000 full runs.

### Optimal

Keep all states going forward. Subtract the largest score before `exp`. The slope at the scores is probabilities minus the right kind, over M, and 0 at unmarked pieces. From the last step down, add the slope from the scores and the slope from the next step, multiply by one minus the state squared, and pass it on through U turned over. Then sum: with `X` for W, with the state before for U.

## Writing The Solution

Read the input, call `loss_and_blame`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N T H (D + H + K)) and the extra space is O(N T (H + K)).

Common mistake: Using U and not its transpose on the way back. The shapes fit, so nothing complains.

**Forward keeps the states; backward adds what is owed now to what comes from later.**
