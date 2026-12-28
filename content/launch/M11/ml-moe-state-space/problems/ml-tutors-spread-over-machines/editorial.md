## Problem

**Count the parameters of a model with tutors, the bytes on the fullest machine, the bytes that travel, and the fewest machines that fit.**

```text
Input                     Output
1                         740 284 872 96 2
4 8 2 4 1 100 2 2 3 900
```

Four tutors on two machines give 2 a machine and 872 bytes. That fits in 900, so 2 machines are enough.

## Understand The Problem

- Total counts all tutors, active only `k` a layer. Both count the routers in full.
- The shared part is copied, so it is paid on every machine and more machines never shrink it.
- Sent bytes count both ways: `d` numbers go and `d` come back.

> **Note:** This is why such models are called sparse: memory follows the total, the arithmetic follows the active count.

## Coming Up With The Solution

### Example 1: six tutors, one layer

Take d = 10, h = 20, k = 2, shared 1000, width 2. A tutor has 430 parameters and the router 60. Total 3640, active 1920. On 4 machines the fullest has 2 tutors: 2 x (1060 + 860) = 3840 bytes. With 5 tokens a machine, 5 x 2 x 3 = 30 visits leave, and 30 x 20 x 2 = 1200 bytes are sent. With 3000 bytes of memory, 880 are left after the copied part, room for one tutor of 860: 6 machines.

**Why this example?** Six tutors do not divide evenly by 4, so the ceiling matters.

### Brute force

Deal out the tutors, test every pair of machine and tutor, and try all machine counts. With 2,000 of each that is millions of steps a case.

### Optimal

Machine i holds a share of the tutors, and just that share of its visits is free. The shares add up to 1 over all machines, so `machines - 1` machines' worth of visits travel. For the last answer, find how many tutors a layer fit in the free memory, then divide the tutors by it and round up.

## Writing The Solution

Read the input, call `tutor_bill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) and the extra space is O(1).

Common mistake: Dividing the bytes of all tutors by the free memory. A machine cannot hold half a tutor, so the space left at the end is wasted.

**Tutors are whole: round up what a machine holds, round down what it has room for.**
