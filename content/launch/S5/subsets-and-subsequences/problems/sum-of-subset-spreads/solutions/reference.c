#include <stdio.h>
#include <stdlib.h>

#define MOD 1000000007LL

static long long pow2[100000];

static int cmp_ll(const void *x, const void *y) {
    long long p = *(const long long *)x, q = *(const long long *)y;
    return (p > q) - (p < q);
}

long long spread_sum(long long *a, int n) {
    /* After sorting, the max of a subset is its item with the largest index, the min the smallest. */
    qsort(a, n, sizeof(long long), cmp_ll);
    /* pow2[j] = 2^j mod MOD, built by doubling. */
    pow2[0] = 1;
    for (int j = 1; j < n; j++) pow2[j] = pow2[j - 1] * 2 % MOD;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        /* a[i] is the max in 2^i subsets and the min in 2^(n - 1 - i) subsets.
           up - down can be negative and % keeps the sign in C: add MOD. */
        long long diff = ((pow2[i] - pow2[n - 1 - i]) % MOD + MOD) % MOD;
        total = (total + a[i] % MOD * diff) % MOD;
    }
    return total;
}

static long long a[100000];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++)
        if (scanf("%lld", &a[i]) != 1) return 0;
    printf("%lld\n", spread_sum(a, n));
    return 0;
}
