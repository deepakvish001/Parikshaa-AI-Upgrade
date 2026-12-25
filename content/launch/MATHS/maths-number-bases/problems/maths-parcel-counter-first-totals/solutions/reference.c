#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* queries[i] is {b, c, K}. Writes the t sums modulo 1000000007 into res. */
void first_totals(int t, long long queries[][3], long long* res) {
    const long long mod = 1000000007LL;
    for (int i = 0; i < t; i++) {
        long long b = queries[i][0], k = queries[i][2];
        long long m = queries[i][1] + 1, numbers = k + 1, worth = 1, total = 0;
        for (long long p = 1; p <= k; p *= m) {
            long long full = numbers / (p * m);
            long long rem = numbers % (p * m);
            long long q = rem / p;
            long long digits = (full % mod) * (p % mod) % mod * (m * (m - 1) / 2) % mod;
            digits = (digits + (p % mod) * (q * (q - 1) / 2) + (rem % p % mod) * q) % mod;
            total = (total + digits * worth) % mod;
            worth = worth * b % mod;
        }
        res[i] = total;
    }
}

int main(void) {
    static long long queries[1000][3], res[1000];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int i = 0; i < t; i++) scanf("%lld %lld %lld", &queries[i][0], &queries[i][1], &queries[i][2]);
    first_totals(t, queries, res);
    for (int i = 0; i < t; i++) printf("%lld\n", res[i]);
    return 0;
}
