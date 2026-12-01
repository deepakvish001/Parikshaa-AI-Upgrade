In interviews, Kadane comes up as "maximum subarray sum", "the most profitable stretch of days", or "buy once and sell once" on daily price changes. It also hides inside bigger problems. "Flip 1 segment of a 0/1 string to get the most 1s" becomes Kadane on +1 and -1 values. "The best sub-rectangle of a grid" fixes 2 rows, adds up each column between them, and runs Kadane on those sums.

Start with the brute force and its cost. Then give the rule (start fresh when the run is negative) and why it is correct. Then name your edge cases: all negative, empty block allowed or not, ties, and 64-bit sums.

In contests (ratings about 1000 to 1400, and ICPC), Kadane is often 1 step of a bigger idea: on a changed array such as `a[i] - k`, twice on a circular array, or with prefix sums for a length limit.
