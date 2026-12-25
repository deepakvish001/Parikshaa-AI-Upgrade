#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define P 998244353LL

/* price[i * (c - 1) + j] is for the point after row i and column j (both from 0). */
long long turning_cost(int r, int c, const long long* price) {
    int full = 1 << c;
    /* lines[k * full + mask] = ways to fill k rows so that exactly the cells of mask stick out below */
    long long* lines = (long long*)calloc((size_t)(r + 1) * full, sizeof(long long));
    long long* cur = (long long*)calloc(full, sizeof(long long));
    long long* nxt = (long long*)calloc(full, sizeof(long long));
    cur[0] = lines[0] = 1;
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            memset(nxt, 0, full * sizeof(long long));
            for (int mask = 0; mask < full; mask++) {
                long long ways = cur[mask];
                if (ways == 0) continue;
                if (mask >> j & 1) {
                    nxt[mask ^ (1 << j)] += ways;
                } else {
                    nxt[mask | (1 << j)] += ways;
                    if (j + 1 < c && !(mask >> (j + 1) & 1)) nxt[mask | (2 << j)] += ways;
                }
            }
            for (int mask = 0; mask < full; mask++) cur[mask] = nxt[mask] % P;
        }
        memcpy(lines + (size_t)(i + 1) * full, cur, full * sizeof(long long));
    }
    long long answer = 0;
    for (int k = 1; k < r; k++) {
        /* table[j][x + 8] = layouts whose signed count at this point is x */
        long long table[12][17];
        memset(table, 0, sizeof table);
        for (int mask = 0; mask < full; mask++) {
            long long ways = lines[(size_t)k * full + mask] * lines[(size_t)(r - k) * full + mask] % P;
            if (ways == 0) continue;
            int level = 8;
            for (int j = 0; j + 1 < c; j++) {
                if (mask >> j & 1) level += (j & 1) ? -1 : 1;
                table[j][level] = (table[j][level] + ways) % P;
            }
        }
        for (int j = 0; j + 1 < c; j++) {
            long long pairs = 0;
            for (int a = 0; a < 17; a++) {
                for (int b = a + 1; b < 17; b++) {
                    pairs = (pairs + table[j][a] * table[j][b] % P * (b - a)) % P;
                }
            }
            answer = (answer + 2 * pairs % P * (price[(k - 1) * (c - 1) + j] % P)) % P;
        }
    }
    free(lines);
    free(cur);
    free(nxt);
    return answer;
}

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    int points = (r - 1) * (c - 1);
    long long* price = (long long*)calloc(points + 1, sizeof(long long));
    for (int i = 0; i < points; i++) scanf("%lld", &price[i]);
    printf("%lld\n", turning_cost(r, c, price));
    free(price);
    return 0;
}
