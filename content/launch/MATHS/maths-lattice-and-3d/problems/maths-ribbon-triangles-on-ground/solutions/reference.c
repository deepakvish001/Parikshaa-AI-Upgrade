#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static long long choose3(long long k) {
    long long a = k, b = k - 1, c = k - 2;
    if (a % 2 == 0) a /= 2; else b /= 2;
    if (a % 3 == 0) a /= 3; else if (b % 3 == 0) b /= 3; else c /= 3;
    return (a % MOD) * (b % MOD) % MOD * (c % MOD) % MOD;
}

/* Return the number of peg triangles modulo 10^9 + 7. */
long long count_ribbons(long long n, long long m) {
    int low = (int)(n < m ? n : m);
    int* phi = (int*)malloc((low + 1) * sizeof(int));
    for (int i = 0; i <= low; i++) phi[i] = i;
    for (int p = 2; p <= low; p++)
        if (phi[p] == p)
            for (int j = p; j <= low; j += p) phi[j] -= phi[j] / p;
    long long total = choose3((n + 1) * (m + 1));
    long long straight = ((m + 1) * choose3(n + 1) + (n + 1) * choose3(m + 1)) % MOD;
    long long slanted = 0;
    for (long long d = 2; d <= low; d++) {
        long long s = n / d, t = m / d;
        long long a = s * (n + 1) - d * s * (s + 1) / 2;
        long long b = t * (m + 1) - d * t * (t + 1) / 2;
        slanted = (slanted + phi[d] * (a % MOD) % MOD * (b % MOD)) % MOD;
    }
    free(phi);
    return ((total - straight - 2 * slanted) % MOD + MOD) % MOD;
}

int main(void) {
    long long n, m;
    if (scanf("%lld %lld", &n, &m) != 2) return 0;
    printf("%lld\n", count_ribbons(n, m));
    return 0;
}
