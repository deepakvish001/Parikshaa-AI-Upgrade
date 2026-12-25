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

static int atoms;
static long long elements, copies;
static long long *f, *s, *total, *inv;

/* a[l..r) and zeros behind it, len numbers in all */
static long long* piece(const long long* a, int l, int r, int len) {
    long long* out = (long long*)calloc(len, sizeof(long long));
    memcpy(out, a + l, (r - l) * sizeof(long long));
    return out;
}

/* f[0..l) is known, and total[i] already holds its part of the sum for l <= i < r. */
static void grow(int l, int r) {
    if (l >= atoms) return;
    if (r - l <= 64) {
        for (int i = l; i < r && i < atoms; i++) {
            long long here = total[i];
            for (int a = l; a < i; a++) here = (here + f[a] * s[i - a]) % MOD;
            if (l > 0)
                for (int b = l; b <= i; b++) here = (here + s[b] * f[i - b]) % MOD;
            f[i] = i == 0 ? 1 : here * inv[i] % MOD;
            long long d = i + 1, add = elements * f[i] % MOD * d % MOD, far = (copies + 1) * d;
            for (long long j = d; j < atoms; j += d) s[j] = (s[j] + add) % MOD;
            for (long long j = far; j < atoms; j += far) s[j] = (s[j] + (MOD - add) * (copies + 1)) % MOD;
        }
        return;
    }
    int mid = (l + r) / 2;
    grow(l, mid);
    if (mid >= atoms) return;
    int len = r - l; /* sums that pass len wrap around to places before mid, which are not read */
    long long *a = piece(f, l, mid, len), *b = piece(s, 0, l == 0 ? mid : len, len);
    ntt(a, len, 0);
    ntt(b, len, 0);
    for (int i = 0; i < len; i++) a[i] = a[i] * b[i] % MOD;
    free(b);
    if (l > 0) {
        long long *x = piece(s, l, mid, len), *y = piece(f, 0, len, len);
        ntt(x, len, 0);
        ntt(y, len, 0);
        for (int i = 0; i < len; i++) a[i] = (a[i] + x[i] * y[i]) % MOD;
        free(x);
        free(y);
    }
    ntt(a, len, 1);
    for (int i = mid; i < r; i++) total[i] = (total[i] + a[i - l]) % MOD;
    free(a);
    grow(mid, r);
}

long long count_molecules(int n, long long c, long long k) {
    int size = 1;
    while (size < n) size *= 2;
    atoms = n;
    elements = c % MOD;
    copies = k < n ? k : n;
    f = (long long*)calloc(size, sizeof(long long)); /* f[i]: sets of branches with i atoms in total */
    s = (long long*)calloc(size, sizeof(long long));
    total = (long long*)calloc(size, sizeof(long long));
    inv = (long long*)calloc(n + 2, sizeof(long long));
    inv[1] = 1;
    for (int i = 2; i <= n; i++) inv[i] = (MOD - MOD / i) * inv[MOD % i] % MOD;
    grow(0, size);
    long long answer = elements * f[n - 1] % MOD;
    free(f);
    free(s);
    free(total);
    free(inv);
    return answer;
}

int main(void) {
    int n;
    long long c, k;
    if (scanf("%d %lld %lld", &n, &c, &k) != 3) return 0;
    printf("%lld\n", count_molecules(n, c, k));
    return 0;
}
