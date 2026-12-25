#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL
static long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

/* beads[j] of the n beads are in jar j. Returns the expectation modulo MOD. */
long long expected_moves(int m, int n, const int* width, const int* beads) {
    long long total = 0;
    for (int j = 0; j < m; j++) total += width[j];
    long long* inverse = (long long*)malloc((n + 1) * sizeof(long long));
    for (int x = 1; x <= n; x++) inverse[x] = power(x, MOD - 2);
    long long shares = 0, value = MOD + 1 - m;
    for (int j = 0; j < m; j++) {
        long long w = width[j], up = power(w, MOD - 2), step = 0;
        long long full = 0, left = 0; /* time to all n beads, from empty and from now */
        for (int a = 0; a < n; a++) {
            /* step = time from a beads to a + 1 beads */
            step = (n * total + a * (total - w) % MOD * step) % MOD * inverse[n - a] % MOD * up % MOD;
            full = (full + step) % MOD;
            if (a >= beads[j]) left = (left + step) % MOD;
        }
        /* shares proportional to 1 / full: at the end each empty jar counts the same */
        long long share = power(full, MOD - 2);
        shares = (shares + share) % MOD;
        value = (value + left * share) % MOD;
    }
    free(inverse);
    return value * power(shares, MOD - 2) % MOD;
}

int main(void) {
    int m, n, width[1000], beads[1000];
    if (scanf("%d %d", &m, &n) != 2) return 0;
    for (int j = 0; j < m; j++) scanf("%d", &width[j]);
    for (int j = 0; j < m; j++) scanf("%d", &beads[j]);
    printf("%lld\n", expected_moves(m, n, width, beads));
    return 0;
}
