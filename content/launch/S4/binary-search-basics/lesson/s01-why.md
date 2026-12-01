You have searched a sorted list many times without thinking about it. In a dictionary you do not read from page 1. You open it near the middle, see that "mango" comes after the words there, and throw away the first half. Then you do it again on the half that is left. A few opens later you are on the right page. That is **binary search**: look at the middle, and throw away the half that cannot hold the answer.

In `library-algorithms-and-utilities` you called `lower_bound` and `Arrays.binarySearch` and trusted them. This chapter opens the box. You will learn:

- **the halving idea**, and why it needs only about log2 n looks instead of n;
- **1 fixed template** with `lo`, `hi` and `mid`, and the 1 sentence that proves it correct;
- the 2 classic bugs: **overflow in mid** and the **infinite loop**;
- what the **library** returns in C++ and in Java, and when to write your own `lowerBound`;
- how to **dry-run** a search frame by frame, so you can find a bug by hand.

Why does it matter so much? Speed. A scan of 10^6 sorted values reads up to 10^6 of them. Binary search reads at most 20. With 10^5 queries on 10^5 values, scanning is about 10^10 steps and fails any time limit. Binary search is about 1.7 · 10^6 steps and finishes in a few milliseconds.

| n | a scan reads up to | binary search reads at most |
|---|---|---|
| 10 | 10 | 4 |
| 1000 | 1000 | 10 |
| 10^6 | 10^6 | 20 |
| 10^9 | 10^9 | 30 |

It is also the idea that interviewers love most. It is short to write and easy to get wrong. Most wrong versions fail only on 1 or 2 inputs, like an empty range, a missing value or the last element. So we learn 1 version that is always right and use it every time.

> **Note:** Binary search needs the data in **sorted order** (or, more generally, a yes/no test that flips only once). On an unsorted array it gives wrong answers with no error.
