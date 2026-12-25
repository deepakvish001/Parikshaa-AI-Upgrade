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

/* The coefficients 0..top of (c_0 + c_1 y + ... + c_m y^m)^e, in a new array. */
static long long* power_terms(const long long* kinds, int m, long long e, int top, const long long* inv) {
    long long under = power(kinds[0], MOD - 2);
    long long* f = (long long*)malloc((top + 1) * sizeof(long long));
    f[0] = power(kinds[0], e);
    for (int g = 1; g <= top; g++) {
        long long total = 0;
        for (int i = 1; i <= m && i <= g; i++) {
            long long factor = (i * (e + 1) - g) % MOD;
            total = (total + factor * kinds[i] % MOD * f[g - i]) % MOD;
        }
        f[g] = (total + MOD) % MOD * inv[g] % MOD * under % MOD;
    }
    return f;
}

static long long phi(long long d) {
    long long out = d;
    for (long long p = 2; p * p <= d; p++)
        if (d % p == 0) {
            out -= out / p;
            while (d % p == 0) d /= p;
        }
    return d > 1 ? out - out / d : out;
}

/* phi(d) times the rows that a turn with groups of d equal beads keeps */
static long long turn(long long n, long long d, int w, const long long* kinds, int m, const long long* inv) {
    if (w % d != 0) return 0;
    int top = (int)(w / d);
    long long* f = power_terms(kinds, m, n / d, top, inv);
    long long out = phi(d) * f[top] % MOD;
    free(f);
    return out;
}

/* kinds[0..m]: kinds[i] is the number of kinds of beads with i grams. Returns the number of bracelets. */
long long count_bracelets(long long n, int w, int m, const long long* kinds) {
    long long* inv = (long long*)malloc((w + 2) * sizeof(long long));
    inv[0] = 0;
    inv[1] = 1;
    for (int i = 2; i <= w; i++) inv[i] = (MOD - MOD / i) * inv[MOD % i] % MOD;
    long long fixed = 0;
    for (long long d = 1; d * d <= n; d++)
        if (n % d == 0) {
            fixed += turn(n, d, w, kinds, m, inv);
            if (d * d != n) fixed += turn(n, n / d, w, kinds, m, inv);
        }
    fixed %= MOD;
    if (n % 2 == 1) {
        long long* pairs = power_terms(kinds, m, n / 2, w / 2, inv);
        for (int i = 0; i <= m; i++)
            if (i <= w && (w - i) % 2 == 0) fixed = (fixed + n * kinds[i] % MOD * pairs[(w - i) / 2]) % MOD;
        free(pairs);
    } else {
        long long* pairs = power_terms(kinds, m, n / 2, w / 2, inv);
        if (w % 2 == 0) fixed = (fixed + n / 2 * pairs[w / 2]) % MOD;
        free(pairs);
        pairs = power_terms(kinds, m, n / 2 - 1, w / 2, inv);
        for (int i = 0; i <= m; i++)
            for (int j = 0; j <= m; j++)
                if (i + j <= w && (w - i - j) % 2 == 0) {
                    long long ends = kinds[i] * kinds[j] % MOD * (n / 2) % MOD;
                    fixed = (fixed + ends * pairs[(w - i - j) / 2]) % MOD;
                }
        free(pairs);
    }
    free(inv);
    return fixed * power(2 * n, MOD - 2) % MOD;
}

int main(void) {
    long long n, kinds[8];
    int m, w;
    if (scanf("%lld %d %d", &n, &m, &w) != 3) return 0;
    for (int i = 0; i <= m; i++) scanf("%lld", &kinds[i]);
    printf("%lld\n", count_bracelets(n, w, m, kinds));
    return 0;
}
