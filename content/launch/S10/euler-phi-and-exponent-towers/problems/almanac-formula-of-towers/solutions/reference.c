#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long phi_of(long long n) {
    long long result = n;
    for (long long p = 2; p * p <= n; p++) {
        if (n % p) continue;
        result -= result / p;
        while (n % p == 0) n /= p;
    }
    if (n > 1) result -= result / n;
    return result;
}
static long long pow_mod(long long b, long long e, long long mod) {
    long long r = 1 % mod;
    b %= mod;
    while (e > 0) {
        if (e & 1) r = r * b % mod;
        b = b * b % mod;
        e >>= 1;
    }
    return r;
}

long long almanac_value(long long m, int n, char (*tokens)[12]) {
    long long mods[70];
    int levels = 1;
    mods[0] = m;
    while (mods[levels - 1] > 1) {
        mods[levels] = phi_of(mods[levels - 1]);
        levels++;
    }
    int* caps = (int*)malloc(n * sizeof(int));
    long long* rows = (long long*)malloc((size_t)n * levels * sizeof(long long));
    int top = 0;
    for (int t = 0; t < n; t++) {
        char c = tokens[t][0];
        if (c == '+' || c == '*' || c == '^') {
            int cy = caps[top - 1], cx = caps[top - 2], cap;
            long long* ry = rows + (size_t)(top - 1) * levels;
            long long* rx = rows + (size_t)(top - 2) * levels;
            if (c == '+') {
                cap = cx + cy;
                for (int i = 0; i < levels; i++) rx[i] = (rx[i] + ry[i]) % mods[i];
            } else if (c == '*') {
                cap = cx * cy;
                for (int i = 0; i < levels; i++) rx[i] = rx[i] * ry[i] % mods[i];
            } else {
                cap = 1;
                for (int j = 0; j < cy && cx > 1 && cap < 64; j++) cap *= cx;
                for (int i = 0; i < levels; i++) {
                    if (mods[i] == 1) rx[i] = 0;
                    else if (cy < 64) rx[i] = pow_mod(rx[i], cy, mods[i]);
                    else rx[i] = pow_mod(rx[i], ry[i + 1] + mods[i + 1], mods[i]);
                }
            }
            top--;
            caps[top - 1] = cap < 64 ? cap : 64;
        } else {
            long long number = atoll(tokens[t]);
            for (int i = 0; i < levels; i++) rows[(size_t)top * levels + i] = number % mods[i];
            caps[top++] = number < 64 ? (int)number : 64;
        }
    }
    long long answer = rows[0];
    free(caps);
    free(rows);
    return answer;
}

int main(void) {
    long long m;
    int n;
    if (scanf("%lld %d", &m, &n) != 2) return 0;
    char (*tokens)[12] = malloc((size_t)n * 12);
    for (int i = 0; i < n; i++) scanf("%11s", tokens[i]);
    printf("%lld\n", almanac_value(m, n, tokens));
    free(tokens);
    return 0;
}
