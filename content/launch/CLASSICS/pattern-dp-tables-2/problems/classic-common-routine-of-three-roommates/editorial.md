## Problem

**Find the length of the longest list of activities that all three strings contain in order.**

```text
Input   Output
abc     2
acb
aabc
```

`ab` is in `abc`, in `acb` and in `aabc`. No list of 3 is in all three, so the answer is 2.

## Understand The Problem

- The activities must keep their order but need not be next to each other.
- All three strings must contain the same list.
- With nothing shared the answer is 0.

> **Note:** Do not solve two strings first and then the third. Two strings can have several longest lists, and the third may fit only one of them.

## Coming Up With The Solution

### Example 1: two strings with several longest lists

Take `abab`, `baba` and `aaaa`. The first two share `aba` and `bab`, both of length 3. The third has only `a`, so `aba` gives 2 and `bab` gives 1. The best answer is 2, and keeping only `bab` would have lost it.

**Why this example?** It shows that fixing the routine of the first two strings too early throws away the right one.

### Brute force

Try every subsequence of the first string and test it in the other two. A string of 150 letters has 2^150 subsequences, which no computer can try.

### Optimal

Let the value be the answer for the first `i`, `j` and `k` letters. If the three last letters are equal, take the value for one letter less in every string and add one. If they are not equal, at least one of the three last letters is useless, so drop one letter from one string and take the largest of the three choices. This is about 3.4 million cells. Only the previous layer of `i` is needed, so memory stays small.

## Writing The Solution

Read the input, call `commonRoutine`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-common-routine-of-thre-run]]

The time complexity is O(n · p · q) and the extra space is O(p · q).

Common mistake: taking the smallest of the three pairwise answers. Each pair may use a different list.

**Common to three means a table with three indexes, one for each string.**
