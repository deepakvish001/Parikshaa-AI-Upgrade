#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const long long MOD = 1000000007;

static long long power(long long b, long long e) {
    long long r = 1;
    b %= MOD;
    while (e) {
        if (e & 1) r = r * b % MOD;
        b = b * b % MOD;
        e >>= 1;
    }
    return r;
}

static long long all_used(const long long* choose, int k, long long c) {
    long long s = 0;
    for (int j = 0; j <= k; j++) {
        long long term = choose[j] * power(k - j, c) % MOD;
        s = (s + (j % 2 ? MOD - term : term)) % MOD;
    }
    return s;
}

/* ns[i], ks[i] are the i-th question. Write the answers, modulo 1000000007, into out. */
void lamp_rings(int t, const long long* ns, const int* ks, long long* out) {
    for (int x = 0; x < t; x++) {
        long long n = ns[x];
        int k = ks[x];
        long long choose[61] = {1};
        for (int row = 1; row <= k; row++)
            for (int j = row; j > 0; j--) choose[j] = (choose[j] + choose[j - 1]) % MOD;
        long long total = 0;
        for (long long d = 1; d * d <= n; d++) {
            if (n % d) continue;
            long long turns[2] = {d, n / d};
            int m = d * d == n ? 1 : 2;
            for (int i = 0; i < m; i++) {
                long long turn = turns[i], phi = turn, rest = turn;
                for (long long p = 2; p * p <= rest; p++) {
                    if (rest % p) continue;
                    phi -= phi / p;
                    while (rest % p == 0) rest /= p;
                }
                if (rest > 1) phi -= phi / rest;
                total = (total + phi % MOD * all_used(choose, k, n / turn)) % MOD;
            }
        }
        if (n % 2) total = (total + n % MOD * all_used(choose, k, (n + 1) / 2)) % MOD;
        else total = (total + n / 2 % MOD * ((all_used(choose, k, n / 2 + 1) + all_used(choose, k, n / 2)) % MOD)) % MOD;
        out[x] = total * power(2 * n, MOD - 2) % MOD;
    }
}

int main(void) {
    int t;
    long long ns[3], out[3];
    int ks[3];
    if (scanf("%d", &t) != 1) return 0;
    for (int i = 0; i < t; i++) if (scanf("%lld %d", &ns[i], &ks[i]) != 2) return 0;
    lamp_rings(t, ns, ks, out);
    for (int i = 0; i < t; i++) printf("%lld\n", out[i]);
    return 0;
}
