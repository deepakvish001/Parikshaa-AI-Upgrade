#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
static long long power(long long base, long long exponent) {
    long long result = 1;
    for (base %= MOD; exponent > 0; exponent >>= 1) {
        if (exponent & 1) result = result * base % MOD;
        base = base * base % MOD;
    }
    return result;
}

/* Type i has amount[i] jumps: jump[i][0], jump[i][1], ... */
int first_wins(int n, long long r, int t, const int* amount, int jump[][4]) {
    /* state: the numbers of the next stones in base 5, the nearest one in the lowest digit */
    static long long cnt[625], after[625];
    const int shift[5] = {0, 1, 5, 25, 125};
    long long front[8] = {0};
    cnt[0] = 1;
    for (int behind = 0; behind < n; behind++) {
        memset(after, 0, sizeof(after));
        memset(front, 0, sizeof(front));
        for (int state = 0; state < 625; state++) {
            if (cnt[state] == 0) continue;
            for (int i = 0; i < t; i++) {
                int reached = 0;
                for (int a = 0; a < amount[i]; a++) {
                    int j = jump[i][a];
                    if (j <= behind) reached |= 1 << (state / shift[j] % 5);
                }
                int g = 0;
                while (reached >> g & 1) g++;
                int to = (state * 5 + g) % 625;
                after[to] = (after[to] + cnt[state]) % MOD;
                front[g] = (front[g] + cnt[state]) % MOD;
            }
        }
        memcpy(cnt, after, sizeof(cnt));
    }
    long long everything = 0, zero = 0;
    for (int x = 0; x < 8; x++) {
        long long value = 0;
        for (int g = 0; g < 8; g++) {
            int both = g & x;
            int odd = (both ^ (both >> 1) ^ (both >> 2)) & 1;
            value += odd ? MOD - front[g] : front[g];
        }
        long long lanes = power(value, r);
        if (x == 0) everything = lanes;
        zero = (zero + lanes) % MOD;
    }
    return (int)((everything - zero * power(8, MOD - 2) % MOD + MOD) % MOD);
}

int main(void) {
    int n, t, amount[6], jump[6][4];
    long long r;
    if (scanf("%d %lld %d", &n, &r, &t) != 3) return 0;
    for (int i = 0; i < t; i++) {
        scanf("%d", &amount[i]);
        for (int a = 0; a < amount[i]; a++) scanf("%d", &jump[i][a]);
    }
    printf("%d\n", first_wins(n, r, t, amount, jump));
    return 0;
}
