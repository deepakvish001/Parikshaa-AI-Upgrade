## Problem

**Turn plain draws into delays by solving the chance formula for the minutes, and turn minutes back into chances with the same formula.**

```text
Input               Output
2                   6.931471806 23.025850930
2 2 10.0            0.632120559 0.000000000
0.500000 0.900000   0.000000000
10.00 0.00          0.393469340 0.632120559 0.864664717
1 3 4.0
0.000000
2.00 4.00 8.00
```

For mean 10 and draw 0.5 we need e^(-x/10) = 0.5, so x = 10 · 0.693147 = 6.931472. For the mark 10 the chance is 1 - e^(-1) = 0.632121.

## Understand The Problem

- A draw is a chance, and the answer to it is a time.
- `mean` is the average delay, not the number of trains in a minute.
- Before 0 minutes nothing can happen, so those chances are 0.

> **Note:** The same method works for every distribution whose chance formula can be read backwards. Simulations, dropout masks and random starts of a network all begin with plain draws.

## Coming Up With The Solution

### Example 1: a bus with mean 4 minutes

Draws 0.2 and 0.8. For 0.2: 1 - u = 0.8, its natural log is -0.223, so the delay is 0.89 minutes. For 0.8: 1 - u = 0.2, the log is -1.609, so the delay is 6.44 minutes.

**Why this example?** The two draws lie equally far from the middle, yet the delays do not: long delays are rare but really long.

### Brute force

Search the minutes for each draw by halving a range. It is right but takes about 100 steps for one number, and the formula needs one.

### Optimal

From u = 1 - e^(-x/mean) follows e^(-x/mean) = 1 - u. The natural log gives x = -mean · log(1 - u). It works on a whole array at once. For the marks, replace negative values by 0 and use the formula: F(0) is 0.

## Writing The Solution

Read the input, call `late_minutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + k) and the extra space is O(n + k).

Common mistake: Taking the log of u. The delays then look believable, but a small draw gets a long delay, and a draw of 0 breaks the log.

**A plain draw is a height on the chance curve; go across and read the value below.**
