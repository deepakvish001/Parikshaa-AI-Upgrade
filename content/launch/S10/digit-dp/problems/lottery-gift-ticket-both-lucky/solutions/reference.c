#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long ways[2][21][100][2], nxt[2][21][100][2];

static long long upto(long long n, long long k, int m, int add_sum) {
    char first[24], second[24];
    sprintf(first, "%lld", n);
    sprintf(second, "%lld", k);
    int positions = (int)(strlen(first) > strlen(second) ? strlen(first) : strlen(second));
    memset(ways, 0, sizeof ways);
    ways[0][0][0][0] = 1;
    long long bound = n, add = k;
    for (int p = 0; p < positions; p++) {
        int top = (int)(bound % 10), a = (int)(add % 10);
        bound /= 10;
        add /= 10;
        memset(nxt, 0, sizeof nxt);
        for (int carry = 0; carry < 2; carry++)
            for (int carries = 0; carries <= p; carries++)
                for (int s = 0; s < m; s++)
                    for (int above = 0; above < 2; above++) {
                        long long w = ways[carry][carries][s][above];
                        if (!w) continue;
                        for (int d = 0; d < 10; d++) {
                            int c = d + a + carry >= 10;
                            int over = d > top || (d == top && above);
                            nxt[c][carries + c][(s + d) % m][over] += w;
                        }
                    }
        memcpy(ways, nxt, sizeof ways);
    }
    long long total = 0;
    for (int carry = 0; carry < 2; carry++)
        for (int carries = 0; carries <= positions; carries++)
            if (((add_sum - 9 * carries) % m + m) % m == 0) total += ways[carry][carries][0][0];
    return total;
}

/* Returns how many x in [lo, hi] have x and x + k both lucky. */
long long lucky_pairs(long long lo, long long hi, long long k, int m) {
    int add_sum = 0;
    for (long long t = k; t > 0; t /= 10) add_sum += (int)(t % 10);
    return upto(hi, k, m, add_sum) - upto(lo - 1, k, m, add_sum);
}

int main(void) {
    long long lo, hi, k;
    int m;
    if (scanf("%lld %lld %lld %d", &lo, &hi, &k, &m) != 4) return 0;
    printf("%lld\n", lucky_pairs(lo, hi, k, m));
    return 0;
}
