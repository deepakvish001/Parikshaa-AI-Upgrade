## Problem

**For every clinic give the average fever, the error of that average and the range of z errors on each side.**

```text
Input       Output
1           100.00000000 0.81649658 98.36700684 101.63299316
4 2 2       2.00000000 0.57735027 0.84529946 3.15470054
98.0 1.0
100.0 1.0
102.0 3.0
100.0 3.0
```

Clinic 1 has the fevers 98, 100, 102, 100. The patient spread is 1.633, but the average of four is twice as steady: 0.816.

## Understand The Problem

- Rows are patients and columns are clinics, so everything runs along axis 0.
- The spread of a patient and the error of an average are two different things.
- The `-1` is only a sign for "not known"; it never enters the range.

> **Note:** The error is called the standard error. For many patients, z = 1.96 gives a range that covers the true average about 95 times in 100.

## Coming Up With The Solution

### Example 1: three patients

Fevers 99, 100, 104: the mean is 101 and the squared distances are 4, 1, 9, together 14. Divided by 2 that is 7, and by 3 patients 2.333. The root, 1.528, is the error.

**Why this example?** The two divisions, by n - 1 and then by n, are easy to mix up.

### Brute force

Compare all pairs of patients. Half the mean squared gap of a pair is the variance. This is slow for 50,000 patients.

### Optimal

Find the mean and the spread of all columns in one pass each. Divide by the root of n and place z errors on both sides. One patient is handled before any division.

## Writing The Solution

Read the input, call `error_bars`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d) and the extra space is O(n d).

Common mistake: Calling `std` without `ddof=1`. With few patients the range then comes out too narrow.

**More patients do not make people more alike, they only make the average steadier.**
