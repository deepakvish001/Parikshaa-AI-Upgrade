#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
static void times(long long x[64][64], long long y[64][64], int size) {
    static long long z[64][64];
    memset(z, 0, sizeof(z));
    for (int i = 0; i < size; i++)
        for (int k = 0; k < size; k++)
            for (int j = 0; j < size; j++) z[i][j] = (z[i][j] + x[i][k] * y[k][j]) % MOD;
    memcpy(x, z, sizeof(z));
}

static int ones(int mask) {
    int c = 0;
    for (; mask; mask >>= 1) c += mask & 1;
    return c;
}

long long count_calendars(long long n, int k, int m) {
    int place[64], states[64], size = 0;
    for (int mask = 0; mask < (1 << (k - 1)); mask++)
        if (ones(mask) <= m) {
            place[mask] = size;
            states[size++] = mask;
        }
    static long long step[64][64];
    for (int a = 0; a < size; a++)
        for (int day = 0; day < 2; day++)
            if (ones(states[a]) + day <= m) {
                int after = ((states[a] << 1) | day) & ((1 << (k - 1)) - 1);
                step[place[after]][a]++;
            }
    long long now[64] = {1};
    for (long long e = n; e > 0; e >>= 1) {
        if (e & 1) {
            long long out[64] = {0};
            for (int i = 0; i < size; i++)
                for (int j = 0; j < size; j++) out[i] = (out[i] + step[i][j] * now[j]) % MOD;
            memcpy(now, out, sizeof(out));
        }
        times(step, step, size);
    }
    long long total = 0;
    for (int i = 0; i < size; i++) total = (total + now[i]) % MOD;
    return total;
}

int main(void) {
    long long n;
    int k, m;
    if (scanf("%lld %d %d", &n, &k, &m) != 3) return 0;
    printf("%lld\n", count_calendars(n, k, m));
    return 0;
}
