#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

long long power(long long b, long long e) {
    long long r = 1;
    for (b %= MOD; e > 0; e >>= 1, b = b * b % MOD) {
        if (e & 1) r = r * b % MOD;
    }
    return r;
}

/* k + k^2 + ... + k^x */
long long powers(long long k, long long x, long long back) {
    if (k == 1) return x % MOD;
    return (power(k, x + 1) - k + MOD) % MOD * back % MOD;
}

/* Return the sum of quiet turns over all patterns of length 1..n, modulo MOD. */
long long quiet_turns(long long n, long long k) {
    k %= MOD;
    long long back = power(k - 1 + MOD, MOD - 2);
    long long want = (long long)pow((double)n, 2.0 / 3) + 1;
    int size = (int)(want < n ? want : n);
    int* phi = (int*)malloc((size + 1) * sizeof(int));
    for (int i = 0; i <= size; i++) phi[i] = i;
    for (int p = 2; p <= size; p++) {
        if (phi[p] != p) continue;
        for (int j = p; j <= size; j += p) phi[j] -= phi[j] / p;
    }
    long long* small = (long long*)calloc(size + 1, sizeof(long long));
    for (int i = 1; i <= size; i++) small[i] = small[i - 1] + phi[i];
    int far = (int)(n / size);
    long long* big = (long long*)calloc(far + 1, sizeof(long long));
    for (int j = far; j >= 1; j--) {
        long long x = n / j;
        long long s = (long long)sqrt((double)x);
        while (s * s > x) s--;
        while ((s + 1) * (s + 1) <= x) s++;
        long long value = x * (x + 1) / 2 + s * small[s];
        for (long long v = 1; v <= s; v++) value -= phi[v] * (x / v);
        for (long long i = 2; i <= s; i++) value -= j * i <= far ? big[j * i] : small[x / i];
        big[j] = value;
    }
    long long total = 0, before = 0;
    for (long long left = 1; left <= n;) {
        long long v = n / left, right = n / v;
        long long upto = right <= size ? small[right] : big[v];
        total = (total + (upto - before) % MOD * powers(k, v, back)) % MOD;
        before = upto;
        left = right + 1;
    }
    free(phi);
    free(small);
    free(big);
    return total;
}

int main(void) {
    long long n, k;
    if (scanf("%lld %lld", &n, &k) != 2) return 0;
    printf("%lld\n", quiet_turns(n, k));
    return 0;
}
