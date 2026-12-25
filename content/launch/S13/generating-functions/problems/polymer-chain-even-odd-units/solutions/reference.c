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

/* Returns the number of valid chains of n units, modulo MOD. */
long long count_chains(long long n, int a, int b, int c) {
    int top = a > b ? a : b;
    long long* fact = (long long*)malloc((top + 1) * sizeof(long long));
    long long* back = (long long*)malloc((top + 1) * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % MOD;
    for (int i = 0; i <= top; i++) back[i] = power(fact[i], MOD - 2);
    long long* left = (long long*)malloc((a + 1) * sizeof(long long));
    long long* right = (long long*)malloc((b + 1) * sizeof(long long));
    for (int i = 0; i <= a; i++) left[i] = fact[a] * back[i] % MOD * back[a - i] % MOD;
    for (int i = 0; i <= b; i++) {
        right[i] = fact[b] * back[i] % MOD * back[b - i] % MOD;
        if ((b - i) % 2 == 1) right[i] = MOD - right[i];
    }
    long long* coef = multiply(left, a + 1, right, b + 1, a + b + 1);
    long long e = n % (MOD - 1), total = 0;
    for (int j = 0; j <= a + b; j++) {
        long long base = 2 * j - a - b + c;
        long long term = base == 0 ? 0 : power((base + MOD) % MOD, e);
        total = (total + coef[j] * term) % MOD;
    }
    free(fact);
    free(back);
    free(left);
    free(right);
    free(coef);
    return total * power(power(2, a + b), MOD - 2) % MOD;
}

int main(void) {
    long long n;
    int a, b, c;
    if (scanf("%lld %d %d %d", &n, &a, &b, &c) != 4) return 0;
    printf("%lld\n", count_chains(n, a, b, c));
    return 0;
}
