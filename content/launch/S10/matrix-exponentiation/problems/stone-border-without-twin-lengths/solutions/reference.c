#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
static void times(long long x[9][9], long long y[9][9]) {
    long long z[9][9] = {{0}};
    for (int i = 0; i < 9; i++)
        for (int k = 0; k < 9; k++)
            for (int j = 0; j < 9; j++) z[i][j] = (z[i][j] + x[i][k] * y[k][j]) % MOD;
    memcpy(x, z, sizeof(z));
}

long long count_borders(long long n, long long c1, long long c2, long long c3) {
    long long pair12 = c1 % MOD * c2 % MOD;
    long long first[3][3] = {{c1, 0, 0}, {0, c2, 0}, {pair12, pair12, c3}};
    if (n <= 3) return (first[n - 1][0] + first[n - 1][1] + first[n - 1][2]) % MOD;
    long long colours[3] = {c1, c2, c3};
    long long step[9][9] = {{0}};
    for (int last = 0; last < 3; last++)
        for (int other = 0; other < 3; other++)
            if (other != last) step[last][3 * last + other] = colours[last];
    for (int i = 0; i < 6; i++) step[3 + i][i] = 1;
    long long state[9];
    for (int i = 0; i < 9; i++) state[i] = first[2 - i / 3][i % 3];
    for (long long e = n - 3; e > 0; e >>= 1) {
        if (e & 1) {
            long long out[9] = {0};
            for (int i = 0; i < 9; i++)
                for (int j = 0; j < 9; j++) out[i] = (out[i] + step[i][j] * state[j]) % MOD;
            memcpy(state, out, sizeof(out));
        }
        times(step, step);
    }
    return (state[0] + state[1] + state[2]) % MOD;
}

int main(void) {
    long long n, c1, c2, c3;
    if (scanf("%lld %lld %lld %lld", &n, &c1, &c2, &c3) != 4) return 0;
    printf("%lld\n", count_borders(n, c1, c2, c3));
    return 0;
}
