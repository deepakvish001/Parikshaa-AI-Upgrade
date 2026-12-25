#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL
static long long fact[(1 << 20) + 1], back[(1 << 20) + 1];
static long long power(long long b, long long e) {
    long long out = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) out = out * b % MOD;
    return out;
}
static long long choose(int a, int b) {
    if (b < 0 || b > a) return 0;
    return fact[a] * back[b] % MOD * back[a - b] % MOD;
}
/* q pairs of ranks l[i]..r[i] in a draw of 2^n wrestlers. Write the q answers modulo 998244353 into out. */
void expected_bouts(int n, int q, const int* l, const int* r, int* out) {
    int size = 1 << n;
    fact[0] = 1;
    for (int i = 1; i <= size; i++) fact[i] = fact[i - 1] * i % MOD;
    back[size] = power(fact[size], MOD - 2);
    for (int i = size; i > 0; i--) back[i - 1] = back[i] * i % MOD;
    long long over[20];
    for (int k = 0; k < n; k++) over[k] = power(choose(size - 1, (1 << k) - 1), MOD - 2);
    for (int i = 0; i < q; i++) {
        long long total = 0;
        for (int k = 0; k < n; k++) {
            int m = (1 << k) - 1;
            long long ways = (choose(size - l[i] + 1, m + 1) - choose(size - r[i], m + 1) + MOD) % MOD;
            total = (total + ways * over[k]) % MOD;
        }
        out[i] = (int)total;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* l = (int*)malloc(q * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    int* out = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d", &l[i], &r[i]);
    expected_bouts(n, q, l, r, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    free(l);
    free(r);
    free(out);
    return 0;
}
