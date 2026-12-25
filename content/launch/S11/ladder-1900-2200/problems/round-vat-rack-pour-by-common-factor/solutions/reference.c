#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? -1 : x > y;
}

/* Operation t is (type[t], first[t], second[t]). Writes the answers of the type 2 operations and returns their number. */
int rack_totals(long long n, int q, const int* type, const long long* first, const long long* second, long long* answers) {
    static long long primes[64], divisors[20000], weight[20000], hs[1 << 12], ws[1 << 12];
    int np = 0, len = 1, out = 0;
    long long rest = n;
    for (long long d = 2; d * d <= rest; d++) {
        if (rest % d) continue;
        primes[np++] = d;
        while (rest % d == 0) rest /= d;
    }
    if (rest > 1) primes[np++] = rest;
    divisors[0] = 1;
    for (int k = 0; k < np; k++) {
        long long p = primes[k];
        int old = len;
        for (int i = 0; i < len; i++) {
            if (i < old && divisors[i] % p == 0) continue;
            if (n % (divisors[i] * p) == 0) divisors[len++] = divisors[i] * p;
        }
    }
    qsort(divisors, len, sizeof divisors[0], by_value);
    for (int t = 0; t < q; t++) {
        if (type[t] == 1) {
            long long g = first[t];
            int count = 1;
            hs[0] = g;
            ws[0] = second[t];
            for (int k = 0; k < np; k++) {
                if ((n / g) % primes[k]) continue;
                for (int i = 0; i < count; i++) {
                    hs[count + i] = hs[i] * primes[k];
                    ws[count + i] = -ws[i];
                }
                count *= 2;
            }
            for (int i = 0; i < count; i++) {
                long long* found = (long long*)bsearch(&hs[i], divisors, len, sizeof divisors[0], by_value);
                long long at = found - divisors;
                weight[at] = (weight[at] + ws[i] + MOD) % MOD;
            }
        } else {
            long long total = 0;
            for (int i = 0; i < len; i++) total = (total + weight[i] * (first[t] / divisors[i] % MOD)) % MOD;
            answers[out++] = total;
        }
    }
    return out;
}

int main(void) {
    static int type[1500];
    static long long first[1500], second[1500], answers[1500];
    long long n;
    int q;
    if (scanf("%lld %d", &n, &q) != 2) return 0;
    for (int t = 0; t < q; t++) {
        scanf("%d %lld", &type[t], &first[t]);
        if (type[t] == 1) scanf("%lld", &second[t]);
    }
    int count = rack_totals(n, q, type, first, second, answers);
    for (int i = 0; i < count; i++) printf("%lld\n", answers[i]);
    return 0;
}
