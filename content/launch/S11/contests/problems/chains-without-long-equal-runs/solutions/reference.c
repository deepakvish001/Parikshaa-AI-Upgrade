#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

static long long f[100005], inverse[262144], p[262144], q[262144], w[131072];
static long long power_of(long long base, long long e) {
    long long r = 1;
    for (; e; e >>= 1, base = base * base % MOD)
        if (e & 1) r = r * base % MOD;
    return r;
}
static void ntt(long long* x, int n, int back) {
    for (int i = 1, j = 0; i < n; i++) {
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j |= bit;
        if (i < j) { long long t = x[i]; x[i] = x[j]; x[j] = t; }
    }
    for (int len = 2; len <= n; len <<= 1) {
        long long root = power_of(3, (MOD - 1) / len);
        if (back) root = power_of(root, MOD - 2);
        w[0] = 1;
        for (int i = 1; i < len / 2; i++) w[i] = w[i - 1] * root % MOD;
        for (int i = 0; i < n; i += len)
            for (int j = 0; j < len / 2; j++) {
                long long u = x[i + j], v = x[i + j + len / 2] * w[j] % MOD;
                x[i + j] = (u + v) % MOD;
                x[i + j + len / 2] = (u - v + MOD) % MOD;
            }
    }
    if (back) {
        long long inv = power_of(n, MOD - 2);
        for (int i = 0; i < n; i++) x[i] = x[i] * inv % MOD;
    }
}
/* Returns the number of chains of this length that are not weak, mod 998244353. */
long long count_chains(int length, int c, int d, const int* a) {
    int size = length + 1;
    memset(f, 0, sizeof(long long) * size);
    f[0] = 1;
    for (int k = 0; k < d; k++) {
        long long step = (long long)a[k] * (c + 1);
        for (long long j = a[k]; j < size; j += step) f[j] -= 1;
        for (long long j = step; j < size; j += step) f[j] += 1;
    }
    for (int i = 0; i < size; i++) f[i] = ((f[i] % MOD) + MOD) % MOD;
    inverse[0] = 1;
    int have = 1;
    while (have < size) {
        have *= 2;
        memset(p, 0, sizeof(long long) * 2 * have);
        memset(q, 0, sizeof(long long) * 2 * have);
        memcpy(p, f, sizeof(long long) * (have < size ? have : size));
        memcpy(q, inverse, sizeof(long long) * (have / 2));
        ntt(p, 2 * have, 0);
        ntt(q, 2 * have, 0);
        for (int i = 0; i < 2 * have; i++) p[i] = q[i] * ((2 - p[i] * q[i] % MOD + MOD) % MOD) % MOD;
        ntt(p, 2 * have, 1);
        memcpy(inverse, p, sizeof(long long) * have);
    }
    return inverse[length];
}

int main(void) {
    static int a[100005];
    int length, c, d;
    if (scanf("%d %d %d", &length, &c, &d) != 3) return 0;
    for (int i = 0; i < d; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_chains(length, c, d, a));
    return 0;
}
