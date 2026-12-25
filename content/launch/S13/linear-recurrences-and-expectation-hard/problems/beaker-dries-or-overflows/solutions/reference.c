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

/* r = x^n modulo x^order = sum tail[e] * x^e */
static void power_of_x(long long n, int order, const long long* tail, long long* r) {
    int bits = 0;
    while (n >> bits) bits++;
    for (int i = 0; i < order; i++) r[i] = i == 0;
    for (int b = bits - 1; b >= 0; b--) {
        long long square[100] = {0};
        int shift = n >> b & 1;
        for (int i = 0; i < order; i++)
            for (int j = 0; j < order; j++) square[i + j + shift] = (square[i + j + shift] + r[i] * r[j]) % MOD;
        for (int e = 2 * order - 1; e >= order; e--)
            for (int j = 0; j < order; j++) square[e - order + j] = (square[e - order + j] + square[e] * tail[j]) % MOD;
        for (int i = 0; i < order; i++) r[i] = square[i];
    }
}

/* w[0] is the weight of losing one drop, w[j] of gaining j drops. Writes one answer for each start. */
void expected_minutes(long long N, int k, const long long* w, int q, const long long* starts, long long* answer) {
    int order = k + 2;
    long long inv = power(w[0], MOD - 2), total = 0;
    for (int j = 0; j <= k; j++) total += w[j];
    total = total % MOD * inv % MOD;
    /* f(y) = value at N - y drops:  f(y+1) = total * f(y) - sum w[j]/w[0] * f(y-j) - total */
    long long plain[50] = {0}, tail[50], r[50];
    plain[0] = 1;
    plain[1] = (MOD - total) % MOD;
    for (int j = 1; j <= k; j++) plain[j + 1] = w[j] * inv % MOD;
    for (int i = 1; i <= order; i++) tail[order - i] = (plain[i - 1] - plain[i] + MOD) % MOD;
    /* f(y) = (r[k] + second) * c - second, where c is the value at N - 1 drops */
    power_of_x(N + k - 1, order, tail, r);
    long long second = r[k + 1] * total % MOD;
    long long c = second * power((r[k] + second) % MOD, MOD - 2) % MOD;
    for (int t = 0; t < q; t++) {
        power_of_x(N - starts[t] + k - 1, order, tail, r);
        second = r[k + 1] * total % MOD;
        answer[t] = ((r[k] + second) % MOD * c + MOD - second) % MOD;
    }
}

int main(void) {
    long long N, w[50], starts[10], answer[10];
    int k, q;
    if (scanf("%lld %d %d", &N, &k, &q) != 3) return 0;
    for (int j = 0; j <= k; j++) scanf("%lld", &w[j]);
    for (int t = 0; t < q; t++) scanf("%lld", &starts[t]);
    expected_minutes(N, k, w, q, starts, answer);
    for (int t = 0; t < q; t++) printf("%lld\n", answer[t]);
    return 0;
}
