#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL
static long long power(long long b, long long e) {
    long long r = 1;
    for (b %= MOD; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

static void ntt(long long* a, int n, int back) {
    for (int i = 1, j = 0; i < n; i++) {
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j ^= bit;
        if (i < j) {
            long long t = a[i];
            a[i] = a[j];
            a[j] = t;
        }
    }
    long long* root = (long long*)malloc((n / 2 + 1) * sizeof(long long));
    for (int len = 2; len <= n; len <<= 1) {
        int half = len / 2;
        long long w = power(3, (MOD - 1) / len);
        if (back) w = power(w, MOD - 2);
        root[0] = 1;
        for (int i = 1; i < half; i++) root[i] = root[i - 1] * w % MOD;
        for (int s = 0; s < n; s += len)
            for (int i = 0; i < half; i++) {
                long long u = a[s + i], v = a[s + i + half] * root[i] % MOD;
                a[s + i] = u + v >= MOD ? u + v - MOD : u + v;
                a[s + i + half] = u - v < 0 ? u - v + MOD : u - v;
            }
    }
    free(root);
    if (back) {
        long long f = power(n, MOD - 2);
        for (int i = 0; i < n; i++) a[i] = a[i] * f % MOD;
    }
}

/* The first keep terms of a(x) * b(x), in a new array. */
static long long* multiply(const long long* a, int na, const long long* b, int nb, int keep) {
    int n = 1;
    while (n < na + nb - 1 || n < keep) n <<= 1;
    long long* x = (long long*)calloc(n, sizeof(long long));
    long long* y = (long long*)calloc(n, sizeof(long long));
    memcpy(x, a, na * sizeof(long long));
    memcpy(y, b, nb * sizeof(long long));
    ntt(x, n, 0);
    ntt(y, n, 0);
    for (int i = 0; i < n; i++) x[i] = x[i] * y[i] % MOD;
    ntt(x, n, 1);
    free(y);
    return x;
}

static long long *s, *f, *total, *inv;

/* f[0..l) is known, and total[i] already holds its part of the sum for l <= i < r. */
static void solve(int l, int r) {
    if (r - l <= 64) {
        for (int i = l > 0 ? l : 1; i < r; i++) {
            long long here = total[i];
            for (int j = l; j < i; j++) here = (here + f[j] * s[i - j]) % MOD;
            f[i] = here * inv[i] % MOD;
        }
        return;
    }
    int mid = (l + r) / 2;
    solve(l, mid);
    long long* part = multiply(f + l, mid - l, s, r - l, r - l);
    for (int i = mid; i < r; i++) total[i] = (total[i] + part[i - l]) % MOD;
    free(part);
    solve(mid, r);
}

/* counts[i] is the number of beads of shade i + 1. Returns the number of rows that need k swaps. */
long long count_rows(int k, int m, const long long* counts) {
    long long beads = 0;
    long long* big = (long long*)calloc(k + 2, sizeof(long long));
    for (int i = 0; i < m; i++) {
        beads += counts[i];
        big[counts[i] < k + 1 ? counts[i] : k + 1]++;
    }
    s = (long long*)calloc(k + 1, sizeof(long long));
    f = (long long*)calloc(k + 1, sizeof(long long));
    total = (long long*)calloc(k + 1, sizeof(long long));
    inv = (long long*)calloc(k + 2, sizeof(long long));
    long long blocks = big[k + 1]; /* shades with at least i beads */
    for (int i = k; i > 0; i--) {
        blocks += big[i];
        long long power_of_i = blocks - (i <= beads ? 1 : 0);
        for (int j = i; j <= k; j += i) s[j] += power_of_i * i;
    }
    for (int i = 0; i <= k; i++) s[i] = (s[i] % MOD + MOD) % MOD;
    inv[1] = 1;
    for (int i = 2; i <= k; i++) inv[i] = (MOD - MOD / i) * inv[MOD % i] % MOD;
    f[0] = 1;
    solve(0, k + 1);
    long long answer = f[k];
    free(big);
    free(s);
    free(f);
    free(total);
    free(inv);
    return answer;
}

int main(void) {
    int m, k;
    if (scanf("%d %d", &m, &k) != 2) return 0;
    long long* counts = (long long*)malloc(m * sizeof(long long));
    for (int i = 0; i < m; i++) scanf("%lld", &counts[i]);
    printf("%lld\n", count_rows(k, m, counts));
    free(counts);
    return 0;
}
