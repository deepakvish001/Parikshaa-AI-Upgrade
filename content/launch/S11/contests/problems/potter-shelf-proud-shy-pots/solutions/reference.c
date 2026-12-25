#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* mood[i] is the mood of pot i + 1. Returns the number of happy rows modulo 1000000007. */
long long shelf_rows(int n, const char* mood) {
    const long long mod = 1000000007;
    static long long ways[3][2010], next[3][2010];
    if (n == 1) return 1;
    memset(ways, 0, sizeof(ways));
    if (mood[0] != 'P') {
        ways[0][1] = 1;
        ways[1][1] = 2;
    }
    for (int i = 1; i < n; i++) {
        char kind = mood[i];
        memset(next, 0, sizeof(next));
        int top = (i < n - i ? i : n - i) + 1;
        for (int w = 0; w < 3; w++) {
            long long open = 2 - w;
            for (int k = 1; k <= top; k++) {
                long long v = ways[w][k];
                if (!v) continue;
                if (kind != 'P') {
                    next[w][k + 1] = (next[w][k + 1] + v * (k + 1 - w)) % mod;
                    if (open) next[w + 1][k + 1] = (next[w + 1][k + 1] + v * open) % mod;
                }
                if (kind != 'S') {
                    next[w][k - 1] = (next[w][k - 1] + v * (k - 1)) % mod;
                    if (open) next[w + 1][k] = (next[w + 1][k] + v * open) % mod;
                }
                if (kind == 'A') next[w][k] = (next[w][k] + v * (2 * k - w)) % mod;
            }
        }
        memcpy(ways, next, sizeof(ways));
    }
    return ways[2][1];
}

int main(void) {
    int n;
    static char mood[2010];
    if (scanf("%d %2005s", &n, mood) != 2) return 0;
    printf("%lld\n", shelf_rows(n, mood));
    return 0;
}
