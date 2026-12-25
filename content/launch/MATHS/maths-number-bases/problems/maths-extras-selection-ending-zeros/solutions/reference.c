#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long power_in_factorial(long long x, long long p) {
    long long total = 0;
    while (x) {
        x /= p;
        total += x;
    }
    return total;
}
/* queries[i] is {n, r, b}. Writes the t zero counts into res. */
void ending_zeros(int t, long long queries[][3], long long* res) {
    for (int i = 0; i < t; i++) {
        long long n = queries[i][0], r = queries[i][1];
        long long best = -1, rest = queries[i][2];
        for (long long p = 2; rest > 1; p++) {
            if (p * p > rest) p = rest;
            if (rest % p != 0) continue;
            int a = 0;
            while (rest % p == 0) {
                rest /= p;
                a++;
            }
            long long e = power_in_factorial(n, p) - power_in_factorial(r, p) - power_in_factorial(n - r, p);
            long long z = e / a;
            if (best < 0 || z < best) best = z;
        }
        res[i] = best;
    }
}

int main(void) {
    static long long queries[2000][3], res[2000];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int i = 0; i < t; i++) scanf("%lld %lld %lld", &queries[i][0], &queries[i][1], &queries[i][2]);
    ending_zeros(t, queries, res);
    for (int i = 0; i < t; i++) printf("%lld\n", res[i]);
    return 0;
}
