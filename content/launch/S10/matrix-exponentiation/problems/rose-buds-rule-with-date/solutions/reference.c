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

long long buds_on_day(long long n, long long a, long long b, long long p, long long q, long long r, long long s) {
    if (n == 1) return a % MOD;
    long long step[4][4] = {{p % MOD, q % MOD, r % MOD, (r + s) % MOD}, {1, 0, 0, 0}, {0, 0, 1, 1}, {0, 0, 0, 1}};
    long long state[4] = {b % MOD, a % MOD, 2, 1};
    for (long long e = n - 2; e > 0; e >>= 1) {
        if (e & 1) {
            long long out[4] = {0};
            for (int i = 0; i < 4; i++)
                for (int j = 0; j < 4; j++) out[i] = (out[i] + step[i][j] * state[j]) % MOD;
            memcpy(state, out, sizeof(out));
        }
        times(step, step);
    }
    return state[0];
}

int main(void) {
    long long n, a, b, p, q, r, s;
    if (scanf("%lld %lld %lld %lld %lld %lld %lld", &n, &a, &b, &p, &q, &r, &s) != 7) return 0;
    printf("%lld\n", buds_on_day(n, a, b, p, q, r, s));
    return 0;
}
