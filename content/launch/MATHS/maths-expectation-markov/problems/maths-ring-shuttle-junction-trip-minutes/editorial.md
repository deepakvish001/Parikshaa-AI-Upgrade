## Problem

**For each junction, find the expected number of minutes until the patient gets off.**

```text
Input     Output
4 1       2
1
25 25 1
25 25 1
25 25 1
25 25 1
```

Every minute the patient gets off with chance 1/2, so the average is 2.

## Understand The Problem

- A minute passes for riding, for a link jump and for getting off.
- `h[i]` is a junction number, not a station number.
- Only the junction values are printed.

> **Note:** The ride is an absorbing Markov chain: getting off is the state you never leave.

## Coming Up With The Solution

### Example 1: two stations on a ring, one junction

Take n = 2 with junction 1. Station 1 rides on with 1/2, else gets off. Station 2 rides back with 1/2, else gets off. Put x = E[1]. Then E[2] = 1 + x/2, and x = 1 + E[2]/2 = 3/2 + x/4. So x = 2.

**Why this example?** It shows one unknown, one walk backwards and one equation.

### Brute force

Solve all n station equations together. That is about n^3 steps, impossible for 80000.

### Optimal

One minute always passes, then the future depends only on the new station, so E[i] = 1 + a E[next] + b E[junction h]. Name the k junction values x. Start at one junction and walk backwards round the ring. Each station's value is the next one times a, plus b times one unknown, plus 1: just k + 1 numbers. At junction m this gives an equation for x[m], and the walk restarts from x[m] alone. Solve the k equations by Gaussian elimination. There is one solution because the chance to get off is at least 1 percent everywhere.

## Writing The Solution

Read the input, call `rideMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-ring-shuttle-junction-tr-run]]

The time complexity is O(n k + k^3) and the extra space is O(n + k^2).

Common mistake: giving every station its own unknown, or forgetting that the ring closes from n to 1.

**When jumps go to few places, only those places need to be unknowns.**
