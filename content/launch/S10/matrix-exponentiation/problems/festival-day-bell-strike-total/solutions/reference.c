#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
static void times(long long* x, const long long* y, int size) {
    long long z[16] = {0};
    for (int i = 0; i < size; i++)
        for (int k = 0; k < size; k++)
            for (int j = 0; j < size; j++)
                z[i * size + j] = (z[i * size + j] + x[i * size + k] * y[k * size + j]) % MOD;
    memcpy(x, z, size * size * sizeof(long long));
}

static void power(long long* base, long long e, long long* result) {
    result[0] = 1, result[1] = 0, result[2] = 0, result[3] = 1;
    long long b[4];
    memcpy(b, base, sizeof(b));
    for (; e > 0; e >>= 1) {
        if (e & 1) times(result, b, 2);
        times(b, b, 2);
    }
}

long long festival_total(long long x, long long y, long long p, long long q, long long f, long long g, long long c) {
    long long day[4] = {p % MOD, q % MOD, 1, 0};
    long long start[4], jump[4];
    power(day, f - 1, start);
    power(day, g, jump);
    long long step[16] = {jump[0], jump[1], 0, 0, jump[2], jump[3], 0, 0, 1, 0, 1, 0, 0, 1, 0, 1};
    long long state[4] = {0};
    for (int i = 0; i < 2; i++) state[i] = (start[2 * i] * (y % MOD) + start[2 * i + 1] * (x % MOD)) % MOD;
    for (long long e = c; e > 0; e >>= 1) {
        if (e & 1) {
            long long out[4] = {0};
            for (int i = 0; i < 4; i++)
                for (int j = 0; j < 4; j++) out[i] = (out[i] + step[4 * i + j] * state[j]) % MOD;
            memcpy(state, out, sizeof(out));
        }
        times(step, step, 4);
    }
    return state[3];
}

int main(void) {
    long long x, y, p, q, f, g, c;
    if (scanf("%lld %lld %lld %lld %lld %lld %lld", &x, &y, &p, &q, &f, &g, &c) != 7) return 0;
    printf("%lld\n", festival_total(x, y, p, q, f, g, c));
    return 0;
}
