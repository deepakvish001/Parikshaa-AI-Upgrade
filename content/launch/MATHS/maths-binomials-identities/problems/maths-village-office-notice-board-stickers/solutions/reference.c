#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const long long MOD = 1000000007;

static long long fact[1000001], inv[1000001];

static long long choose(int a, int b) {
    return fact[a] * inv[b] % MOD * inv[a - b] % MOD;
}

/* ns[i], ms[i], gs[i] are the i-th question. Write the answers, modulo 1000000007, into out. */
void board_patterns(int t, const int* ns, const int* ms, const int* gs, long long* out) {
    int top = 1;
    for (int i = 0; i < t; i++) if (ns[i] * ns[i] + 1 > top) top = ns[i] * ns[i] + 1;
    fact[0] = 1;
    for (int i = 1; i < top; i++) fact[i] = fact[i - 1] * i % MOD;
    long long base = fact[top - 1], e = MOD - 2, r = 1;
    while (e) {
        if (e & 1) r = r * base % MOD;
        base = base * base % MOD;
        e >>= 1;
    }
    inv[top - 1] = r;
    for (int i = top - 1; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    for (int x = 0; x < t; x++) {
        int n = ns[x], m = ms[x], g = gs[x];
        int cells = n * n, odd = n % 2;
        /* fixed cells, cycle length, how many moves look like this */
        int moves[5][3] = {{cells, 1, 1}, {odd, 2, 1}, {odd, 4, 2}, {n * odd, 2, 2}, {n, 2, 2}};
        int used = g ? 5 : 3;
        long long total = 0;
        for (int i = 0; i < used; i++) {
            int f = moves[i][0], len = moves[i][1], times = moves[i][2];
            long long fixed = 0;
            if (f == cells) {
                fixed = choose(cells, m);
            } else {
                int rest = (cells - f) / len;
                for (int c = 0; c <= f && c <= m; c++)
                    if ((m - c) % len == 0 && (m - c) / len <= rest)
                        fixed = (fixed + choose(f, c) * choose(rest, (m - c) / len)) % MOD;
            }
            total = (total + times * fixed) % MOD;
        }
        long long inverse = g ? 125000001LL : 250000002LL; /* 1/8 and 1/4 */
        out[x] = total * inverse % MOD;
    }
}

int main(void) {
    int t, ns[200], ms[200], gs[200];
    long long out[200];
    if (scanf("%d", &t) != 1) return 0;
    for (int i = 0; i < t; i++) if (scanf("%d %d %d", &ns[i], &ms[i], &gs[i]) != 3) return 0;
    board_patterns(t, ns, ms, gs, out);
    for (int i = 0; i < t; i++) printf("%lld\n", out[i]);
    return 0;
}
