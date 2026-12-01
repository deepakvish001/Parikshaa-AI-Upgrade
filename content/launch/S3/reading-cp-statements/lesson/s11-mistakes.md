**The misconception: "memset the whole array in every test is fine; memset is fast."**

`memset` is fast per byte, but it still touches every byte. `int cnt[1000000]` is 4·10^6 bytes; clearing it in each of 10^4 tests writes 4·10^10 bytes, many seconds of work, while the tests hold only 2·10^5 numbers. Your work must follow the sum of n, not t × the array size. The fix is 1 line: `fill(cnt, cnt + n + 1, 0)`.

Other common mistakes:

- **"The sample passed, so I read it right."** Samples often hide the tricky case.
- **"Subsequence means subarray."** Only a subarray is contiguous.
- **"My answer differs from the sample, so it is wrong."** Not under "print any".
- **"t ≤ 10^4 and n ≤ 2·10^5 means 2·10^9 steps."** Not when the sum of n is limited.
- **"I reset the array, so all is clean."** Check counters, `vector`s and graph lists too.
