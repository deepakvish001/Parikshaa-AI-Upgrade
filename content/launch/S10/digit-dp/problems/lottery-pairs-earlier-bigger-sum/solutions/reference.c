#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* n is the number N as a string. Returns the count modulo 1000000007. */
long long count_upsets(const char* n) {
    const long long MOD = 1000000007LL;
    static long long ways[4][1801], nxt[4][1801];
    int len = (int)strlen(n), off = 9 * len, size = 2 * off + 1;
    memset(ways, 0, sizeof ways);
    ways[2][off] = 1;
    for (int i = 0; i < len; i++) {
        int top = n[i] - '0';
        memset(nxt, 0, sizeof nxt);
        for (int s = 0; s < 4; s++) {
            int tight = s / 2, less = s % 2;
            long long moves[4][19] = {{0}};
            for (int dy = 0; dy <= (tight ? top : 9); dy++)
                for (int dx = 0; dx <= (less ? 9 : dy); dx++) {
                    int t = (tight && dy == top) * 2 + (less || dx < dy);
                    moves[t][dx - dy + 9]++;
                }
            for (int t = 0; t < 4; t++)
                for (int k = -9; k <= 9; k++) {
                    long long weight = moves[t][k + 9];
                    if (!weight) continue;
                    for (int j = 0; j < size; j++) {
                        if (j + k < 0 || j + k >= size) continue;
                        nxt[t][j + k] = (nxt[t][j + k] + weight * ways[s][j]) % MOD;
                    }
                }
        }
        memcpy(ways, nxt, sizeof ways);
    }
    long long total = 0;
    for (int s = 1; s < 4; s += 2)
        for (int j = off + 1; j < size; j++) total = (total + ways[s][j]) % MOD;
    return total;
}

int main(void) {
    static char n[105];
    if (scanf("%104s", n) != 1) return 0;
    printf("%lld\n", count_upsets(n));
    return 0;
}
