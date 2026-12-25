#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

static long long power(long long b, long long e) {
    long long r = 1;
    for (; e; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

/* Lagrange weights of the nodes 0 .. count-1 at the point t */
static void weights(int count, long long t, const long long* inv, long long* out) {
    static long long after[2100];
    after[count] = 1;
    for (int i = count - 1; i >= 0; i--) after[i] = after[i + 1] * ((t - i + MOD) % MOD) % MOD;
    long long before = 1;
    for (int i = 0; i < count; i++) {
        long long w = before * after[i + 1] % MOD * inv[i] % MOD * inv[count - 1 - i] % MOD;
        out[i] = (count - 1 - i) & 1 ? (MOD - w) % MOD : w;
        before = before * ((t - i + MOD) % MOD) % MOD;
    }
}

static long long dot(const long long* a, const long long* b, int count) {
    long long s = 0;
    for (int i = 0; i < count; i++) s = (s + a[i] * b[i]) % MOD;
    return s;
}

/* Writes one score modulo 998244353 for every pair (l[i], r[i]) into res. */
void season_scores(int k, const long long* points, int count, const long long* l, const long long* r, long long* res) {
    static long long inv[2100], f[2100], p[2100], q[2100], high[2100], low[2100];
    int top = k + 3;
    long long fact = 1;
    inv[0] = 1;
    for (int i = 1; i < top; i++) {
        fact = fact * i % MOD;
        inv[i] = power(fact, MOD - 2);
    }
    for (int i = 1; i <= k + 1; i++) f[i] = points[i - 1];
    weights(k + 1, MOD - 1, inv, high);
    f[0] = dot(high, points, k + 1);
    weights(k + 1, k + 1, inv, high);
    f[k + 2] = dot(high, points, k + 1);
    for (int x = 1; x < top; x++) {
        p[x] = (p[x - 1] + f[x]) % MOD;
        q[x] = (q[x - 1] + x * f[x]) % MOD;
    }
    for (int i = 0; i < count; i++) {
        weights(top, r[i] % MOD, inv, high);
        weights(top, (l[i] - 1) % MOD, inv, low);
        long long gain = (dot(high, p, top) - dot(low, p, top) + MOD) % MOD;
        long long moved = (dot(high, q, top) - dot(low, q, top) + MOD) % MOD;
        res[i] = ((r[i] + 1) % MOD * gain - moved + MOD) % MOD;
    }
}

int main(void) {
    int k, q;
    if (scanf("%d %d", &k, &q) != 2) return 0;
    static long long points[2100], l[400], r[400], res[400];
    for (int i = 0; i <= k; i++) scanf("%lld", &points[i]);
    for (int i = 0; i < q; i++) scanf("%lld %lld", &l[i], &r[i]);
    season_scores(k, points, q, l, r, res);
    for (int i = 0; i < q; i++) printf("%lld\n", res[i]);
    return 0;
}
