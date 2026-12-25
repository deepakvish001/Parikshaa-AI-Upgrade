#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* pairs holds 2 * m parcel numbers from 1. */
int fewest_trips(long long cap, int n, const long long* weight, int m, const int* pairs) {
    static int enemy[14], best[1 << 14];
    static char ok[1 << 14];
    static long long load[1 << 14];
    for (int i = 0; i < m; i++) {
        int u = pairs[2 * i] - 1, v = pairs[2 * i + 1] - 1;
        enemy[u] |= 1 << v;
        enemy[v] |= 1 << u;
    }
    int size = 1 << n;
    ok[0] = 1;
    for (int mask = 1; mask < size; mask++) {
        int low = __builtin_ctz(mask), rest = mask & (mask - 1);
        load[mask] = load[rest] + weight[low];
        ok[mask] = ok[rest] && load[mask] <= cap && !(enemy[low] & rest);
    }
    for (int mask = 1; mask < size; mask++) {
        int low = mask & -mask, rest = mask ^ low, sub = rest, top = n;
        while (1) {
            if (ok[sub | low] && best[rest ^ sub] + 1 < top) top = best[rest ^ sub] + 1;
            if (!sub) break;
            sub = (sub - 1) & rest;
        }
        best[mask] = top;
    }
    return best[size - 1];
}

int main(void) {
    int n, m;
    long long cap, weight[14];
    static int pairs[400];
    if (scanf("%d %d %lld", &n, &m, &cap) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &weight[i]);
    for (int i = 0; i < 2 * m; i++) scanf("%d", &pairs[i]);
    printf("%d\n", fewest_trips(cap, n, weight, m, pairs));
    return 0;
}
