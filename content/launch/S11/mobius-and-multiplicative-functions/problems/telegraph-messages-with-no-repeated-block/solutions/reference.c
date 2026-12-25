#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
static long long powers[41][10][10];
static long long ds[4096];
static int sg[4096];
long long fresh_messages(int k, const int* lengths, long long T) {
    memset(powers, 0, sizeof(powers));
    for (int i = 0; i < k; i++) powers[0][0][lengths[i] - 1]++;
    for (int i = 1; i < 10; i++) powers[0][i][i - 1] = 1;
    for (int p = 1; (1LL << p) <= T; p++)
        for (int i = 0; i < 10; i++)
            for (int j = 0; j < 10; j++)
                for (int m = 0; m < 10; m++) powers[p][i][j] = (powers[p][i][j] + powers[p - 1][i][m] * powers[p - 1][m][j]) % MOD;
    ds[0] = 1;
    sg[0] = 1;
    int size = 1;
    long long rest = T;
    for (long long p = 2; p <= rest; p++) {
        if (p * p > rest) p = rest;
        if (rest % p != 0) continue;
        for (int i = 0; i < size; i++) {
            ds[size + i] = ds[i] * p;
            sg[size + i] = -sg[i];
        }
        size *= 2;
        while (rest % p == 0) rest /= p;
    }
    long long total = 0;
    for (int q = 0; q < size; q++) {
        long long t = T / ds[q];
        long long state[10] = {1};
        for (int bit = 0; t > 0; t >>= 1, bit++) {
            if (t & 1) {
                long long nx[10] = {0};
                for (int i = 0; i < 10; i++)
                    for (int j = 0; j < 10; j++) nx[i] = (nx[i] + powers[bit][i][j] * state[j]) % MOD;
                memcpy(state, nx, sizeof(nx));
            }
        }
        total = (total + sg[q] * state[0] + MOD) % MOD;
    }
    return total;
}

int main(void) {
    int k, lengths[10];
    long long T;
    if (scanf("%d %lld", &k, &T) != 2) return 0;
    for (int i = 0; i < k; i++) scanf("%d", &lengths[i]);
    printf("%lld\n", fresh_messages(k, lengths, T));
    return 0;
}
