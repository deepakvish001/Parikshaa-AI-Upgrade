Counting sort needs a small range. Radix sort uses it several times to sort big numbers.

**Radix sort, last digit first.** Sort the numbers by their last digit with a stable counting sort (keys 0 to 9). Then sort them by the tens digit, again stably. Then by the hundreds digit. After the pass on the top digit, the list is sorted. It works because each pass is stable: when 2 numbers have the same tens digit, they keep the order that the units pass gave them.

| pass | key | list after the pass |
|---|---|---|
| start | none | 329 57 614 208 53 701 436 |
| 1 | units | 701 53 614 436 57 208 329 |
| 2 | tens | 701 208 614 329 436 53 57 |
| 3 | hundreds | 53 57 208 329 436 614 701 |

Look at 53 and 57 in pass 2. Both have tens digit 5, and 53 stays in front because pass 1 put it there. With d digits in base 10 the cost is O(d · (n + 10)). For values up to 10^9 you can use base 2^16 = 65536 and 2 passes: about 2 · (n + 65536) steps. Radix sort is fast for many integers, but it needs care with negative numbers, and in a contest the library sort is almost always enough.

**Bucket sort.** Split the range into n equal buckets, drop each value into its bucket, sort each bucket (they are small), and join them. If the values are spread evenly, each bucket holds about 1 value, and the whole sort is O(n) on average. If they all land in 1 bucket, it is as slow as the sort used inside.

**The pigeonhole idea for the largest gap.** The question: given n values, what is the largest gap between neighbours in sorted order? Sorting gives O(n log n), but there is an O(n) way.

1. Let mn and mx be the smallest and the largest value. If mx = mn, the answer is 0.
2. The n - 1 gaps add up to exactly mx - mn, so the largest gap is at least their average, (mx - mn) / (n - 1). This is the **pigeonhole** idea: the gaps cannot all be below their average.
3. Make buckets of width b = max(1, (mx - mn) / (n - 1)), with integer division, so b is at most the average. Value v goes to bucket (v - mn) / b. Keep only the smallest and the largest value of each bucket.
4. 2 values in the same bucket differ by at most b - 1, which is less than the largest gap. So the largest gap is never inside a bucket. It is between the largest value of 1 non-empty bucket and the smallest value of the next non-empty bucket. Walk the buckets once.

An example: `3 41 17 9 30`, so n = 5. mn = 3, mx = 41, the average gap is 38 / 4 = 9.5, and b = 9. Bucket 0 holds 3 and 9, bucket 1 holds 17, bucket 2 is empty, bucket 3 holds 30, and bucket 4 holds 41. The gaps between buckets are 17 - 9 = 8, 30 - 17 = 13 and 41 - 30 = 11, so the answer is 13. Sorted, the list is `3 9 17 30 41` with gaps 6, 8, 13 and 11: the same 13. The gap 6 inside bucket 0 was never needed.

> **Note:** There are (mx - mn) / b + 1 buckets, which is about n. Each value is touched once and each bucket once, so the method takes O(n) time and O(n) memory.
