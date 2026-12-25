#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* lo and hi are strings of the same length. Returns the count modulo 1000000007. */
long long count_both_ways(const char* lo, const char* hi) {
    const long long MOD = 1000000007LL;
    int w = (int)strlen(lo);
    long long ways[36] = {0}, nxt[36];
    ways[(1 * 2 + 1) * 9 + 4] = 1;
    for (int i = 0; i < w; i++) {
        int low = lo[i] - '0', high = hi[i] - '0';
        int mirror_low = lo[w - 1 - i] - '0', mirror_high = hi[w - 1 - i] - '0';
        memset(nxt, 0, sizeof nxt);
        for (int s = 0; s < 36; s++) {
            if (!ways[s]) continue;
            int tl = s / 18, th = s / 9 % 2, a = s % 9 / 3, b = s % 3;
            for (int d = tl ? low : 0; d <= (th ? high : 9); d++) {
                int na = d == mirror_low ? a : (d > mirror_low ? 2 : 0);
                int nb = d == mirror_high ? b : (d > mirror_high ? 2 : 0);
                int t = ((tl && d == low) * 2 + (th && d == high)) * 9 + na * 3 + nb;
                nxt[t] = (nxt[t] + ways[s]) % MOD;
            }
        }
        memcpy(ways, nxt, sizeof ways);
    }
    long long total = 0;
    for (int s = 0; s < 36; s++)
        if (s % 9 / 3 >= 1 && s % 3 <= 1) total = (total + ways[s]) % MOD;
    return total;
}

int main(void) {
    static char lo[5005], hi[5005];
    if (scanf("%5004s %5004s", lo, hi) != 2) return 0;
    printf("%lld\n", count_both_ways(lo, hi));
    return 0;
}
