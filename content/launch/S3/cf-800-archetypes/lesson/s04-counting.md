Some problems care only about how often each value appears. "Can these letters be rearranged into a palindrome?" depends only on the counts: YES when at most 1 letter has an odd count. "Delete the fewest numbers so that all numbers left are equal" keeps the most frequent value (worked example 3).

Tools:

- values up to about 10^6: an array `cnt[v]`, sized for the largest value;
- lowercase letters: an array of 26, index `c - 'a'`;
- large or negative values: a `map` (C++) or `HashMap` (Java), or sort and count runs.

**Digits** are counting too. The last digit of a sum or a product depends only on the last digits. The digit sum of x up to 10^9 is at most 9 · 9 = 81, a tiny range you can loop over.

**The first question to ask yourself:** "If I shuffle the input, does the answer change? If not, count."
