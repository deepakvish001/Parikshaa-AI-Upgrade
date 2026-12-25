#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const long long MOD = 1000000007;

static long long fact[200001], inv[200001];
static int phi[200001];

static long long power(long long b, long long e) {
    long long r = 1;
    while (e) {
        if (e & 1) r = r * b % MOD;
        b = b * b % MOD;
        e >>= 1;
    }
    return r;
}

static long long choose(int a, int b) {
    return fact[a] * inv[b] % MOD * inv[a - b] % MOD;
}

/* queries holds t values of n. Write the answers, modulo 1000000007, into out. */
void thread_patterns(int t, const int* queries, long long* out) {
    int top = 0;
    for (int i = 0; i < t; i++) if (2 * queries[i] > top) top = 2 * queries[i];
    fact[0] = 1;
    for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[top] = power(fact[top], MOD - 2);
    for (int i = top; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    for (int i = 0; i <= top; i++) phi[i] = i;
    for (int p = 2; p <= top; p++)
        if (phi[p] == p)
            for (int x = p; x <= top; x += p) phi[x] -= phi[x] / p;
    for (int q = 0; q < t; q++) {
        int n = queries[q];
        long long total = 0;
        for (int low = 1; low * low <= 2 * n; low++) {
            if (2 * n % low) continue;
            int pair[2] = {low, 2 * n / low};
            int m = low * low == 2 * n ? 1 : 2;
            for (int k = 0; k < m; k++) {
                int d = pair[k];
                long long fixed = 0;
                if (d == 1) fixed = choose(2 * n, n) * power(n + 1, MOD - 2) % MOD;
                else if (d == 2) fixed = choose(n, n / 2);
                else if (n % d == 0) fixed = choose(2 * n / d, n / d);
                total = (total + phi[d] * fixed) % MOD;
            }
        }
        out[q] = total * power(2 * n, MOD - 2) % MOD;
    }
}

int main(void) {
    int t, queries[1000];
    long long out[1000];
    if (scanf("%d", &t) != 1) return 0;
    for (int i = 0; i < t; i++) if (scanf("%d", &queries[i]) != 1) return 0;
    thread_patterns(t, queries, out);
    for (int i = 0; i < t; i++) printf("%lld\n", out[i]);
    return 0;
}
