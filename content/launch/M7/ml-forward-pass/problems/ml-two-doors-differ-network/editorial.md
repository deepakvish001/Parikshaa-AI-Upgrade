## Problem

**Choose weights and biases so that two layers of step neurons tell for every pair whether its two sensors differ.**

```text
Input   Output
2       0
2 1 4   1
0 1     1
0 0     0
0 1     0 1
1 0     1 1
1 1
3 2 2
0 2
1 2
1 0 1
0 0 1
```

For two doors the rows 0 1 and 1 0 give 1, and the rows 0 0 and 1 1 give 0.

## Understand The Problem

- A sum of exactly 0 gives 1, so the bias has to keep equal doors below 0.
- The network answers all pairs of all rows at once; you only choose numbers.
- A pair with the same door twice must always give 0.

> **Note:** This small question once showed the limit of a single neuron. No line separates the rows 0 1 and 1 0 from 0 0 and 1 1.

## Coming Up With The Solution

### Example 1: door p open, door q shut

The first hidden neuron has 1 - 0 - 0.5 = 0.5, so it is on. The second has 0 - 1 - 0.5 = -1.5, so it is off. The output has 1 + 0 - 0.5 = 0.5: on. With both doors open the hidden sums are -0.5 and -0.5, and the output is -0.5: off.

**Why this example?** It shows that equal doors cancel, whether they are both open or both shut.

### Brute force

Compare the two values directly for each pair and row. That gives the right table, and it is a good check, but it is not a network.

### Optimal

"They differ" means "p without q" or "q without p". Each half is one step neuron with weights 1 and -1 and bias -0.5. The output neuron adds the two with weight 1 and bias -0.5, so one of them is enough. With `m` pairs, put these small networks side by side; all other weights are 0.

## Writing The Solution

Read the input, call `differ_network`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k · m + n · k · m) and the extra space is O(k · m).

Common mistake: Writing weights into place instead of adding them. When both doors of a pair are the same, 1 and -1 must cancel to 0.

**A hidden layer turns one hard question into two easy ones.**
