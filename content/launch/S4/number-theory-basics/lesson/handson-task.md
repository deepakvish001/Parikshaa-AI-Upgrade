A hostel has lockers numbered from 2 to 10^6. The warden sets the code of locker x to its **smallest prime factor**: locker 9 gets code 3, locker 10 gets 2, and a prime locker such as 7 gets its own number. Each query names a number n.

**For each query, print the sum of the codes of lockers 2 to n.**

The input is q on the first line, then q lines with 1 number n each. 1 ≤ q ≤ 10^5 and 2 ≤ n ≤ 10^6. Print q lines.

For n = 10 the codes of lockers 2 to 10 are 2, 3, 2, 5, 2, 7, 2, 3 and 2, so print 28. For n = 2 print 2, and for n = 6 print 14.

Use this chapter's tool. Build `spf[x]` for every x up to 10^6 once with the SPF sieve: start each prime at `p * p`, set `spf[j] = p` only while it is still 0, and give every x that nothing reached `spf[x] = x`. Then build `total[n] = total[n - 1] + spf[n]` once, and answer each query with a look-up. For n = 10^6 the sum is about 3.8 · 10^10, past 2^31 − 1, so keep `total` in `long long`. The starter reads the input; replace the line that prints 0.
