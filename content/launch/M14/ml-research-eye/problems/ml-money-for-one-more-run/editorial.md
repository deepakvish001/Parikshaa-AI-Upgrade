## Problem

**Find how much one more run of each variant is expected to raise the true score of the shipped variant, and which run gives most per rupee.**

```text
Input                      Output
2                          0.00048901 0.12082590
2 1                        2 0.15103238
70.00 1.00 1.00 500 0.00   0.00000000 0.48351274 0.35418569
68.00 3.00 4.00 800 0.00   2 1.20878186
3 1
72.00 0.50 2.00 600 0.00
70.00 0.00 1.00 400 2.00
70.50 1.00 3.00 900 3.00
```

In case 1 the first variant could lose its place only if a noisy run pulled it down by 2 or lifted it, and neither is likely to change much: its gain is tiny. The second variant is far less known, so its run has the larger gain and also wins per rupee.

## Understand The Problem

- The run is worth something only when it can change which variant is shipped.
- A run changes the beliefs about all variants that share a part with it.
- The reading is a noisy look at the score, so beliefs move less than the reading.

> **Note:** Running today's best can be the right choice: bad news about it lets the team switch to the second.

## Coming Up With The Solution

### Example 1: two variants with nothing shared

Take m = 70 and 68, own spreads 1 and 3, errors 1 and 4. The second run has spread sqrt(9 + 16) = 5, so its slope is 9 / 5 = 1.8. The lines 70 and 68 + 1.8·Z cross at Z = 1.111. There φ = 0.2152 and Φ(−1.111) = 0.1333, so the gain is 1.8 · (0.2152 − 1.111 · 0.1333) = 0.121.

**Why this example?** One crossing is the whole formula; more variants only add more crossings.

### Brute force

Cut the axis of Z at all crossings, about n²/2 of them, and look for the top line in each piece. With 400 variants this is done 400 times: over ten billion steps.

### Optimal

Write the reading as expected value plus its standard deviation times Z. Conditioning a Gaussian gives each new expected score as m_j + b_j·Z, a line. The largest of lines is a convex broken line. Sort by slope and keep the lines that are on top somewhere, dropping a line when the next one overtakes it too early. The average of the broken line above today's best is a sum over its corners: change of slope times φ(z) − |z|·Φ(−|z|). Using |z| at every corner takes away today's best without a subtraction of large numbers.

## Writing The Solution

Read the input, call `next_run`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 (d + log n)) and the extra space is O(n d).

Common mistake: Moving only the variant that was run. Its relatives may be the ones that end up being shipped.

**Pay for the run that can change your mind, not for the one that looks best.**
