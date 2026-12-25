#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
static void times(long long x[4][4], long long y[4][4]) {
    long long z[4][4] = {{0}};
    for (int i = 0; i < 4; i++)
        for (int k = 0; k < 4; k++)
            for (int j = 0; j < 4; j++) z[i][j] = (z[i][j] + x[i][k] * y[k][j]) % MOD;
    memcpy(x, z, sizeof(z));
}

long long total_area(long long n, long long a, long long b, long long p, long long q) {
    a %= MOD, b %= MOD, p %= MOD, q %= MOD;
    if (n == 1) return a * a % MOD;
    long long pp = p * p % MOD, qq = q * q % MOD;
    long long cross = 2 * p % MOD * q % MOD;
    long long step[4][4] = {{pp, qq, cross, 0}, {1, 0, 0, 0}, {p, 0, q, 0}, {pp, qq, cross, 1}};
    long long state[4] = {b * b % MOD, a * a % MOD, a * b % MOD, (a * a + b * b) % MOD};
    for (long long e = n - 2; e > 0; e >>= 1) {
        if (e & 1) {
            long long out[4] = {0};
            for (int i = 0; i < 4; i++)
                for (int j = 0; j < 4; j++) out[i] = (out[i] + step[i][j] * state[j]) % MOD;
            memcpy(state, out, sizeof(out));
        }
        times(step, step);
    }
    return state[3];
}

int main(void) {
    long long n, a, b, p, q;
    if (scanf("%lld %lld %lld %lld %lld", &n, &a, &b, &p, &q) != 5) return 0;
    printf("%lld\n", total_area(n, a, b, p, q));
    return 0;
}
