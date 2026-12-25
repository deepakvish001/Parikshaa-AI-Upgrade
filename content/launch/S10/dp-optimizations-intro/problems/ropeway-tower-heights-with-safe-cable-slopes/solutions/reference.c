#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007

static int range_sum(const int* p, int top, int a, int b) {
    if (a < 1) a = 1;
    if (b > top) b = top;
    if (a > b) return 0;
    return (p[b] - p[a - 1] + MOD) % MOD;
}

/* Tower i (0-indexed) may have any height from lo[i] to hi[i]. Returns the count modulo 1000000007. */
int count_towers(int n, int d, int e, const int* lo, const int* hi) {
    static int cur[3001], nxt[3001], p[3001];
    int top = 3000;
    for (int x = lo[0]; x <= hi[0]; x++) cur[x] = 1;
    for (int i = 1; i < n; i++) {
        for (int x = 1; x <= top; x++) p[x] = (p[x - 1] + cur[x]) % MOD;
        memset(nxt, 0, sizeof(nxt));
        for (int x = lo[i]; x <= hi[i]; x++) {
            int ways = range_sum(p, top, x - e, x + e);
            if (d > 0) ways = (ways - range_sum(p, top, x - d + 1, x + d - 1) + MOD) % MOD;
            nxt[x] = ways;
        }
        memcpy(cur, nxt, sizeof(cur));
    }
    int total = 0;
    for (int x = 1; x <= top; x++) total = (total + cur[x]) % MOD;
    return total;
}

int main(void) {
    int n, d, e;
    if (scanf("%d %d %d", &n, &d, &e) != 3) return 0;
    static int lo[1000], hi[1000];
    for (int i = 0; i < n; i++) scanf("%d %d", &lo[i], &hi[i]);
    printf("%d\n", count_towers(n, d, e, lo, hi));
    return 0;
}
