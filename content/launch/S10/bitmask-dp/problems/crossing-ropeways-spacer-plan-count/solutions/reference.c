#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* cost is an n * n array, row by row. Returns the cost and writes the number of plans. */
long long cheapest_ropes(int n, long long p, const long long* cost, long long* plans) {
    int size = 1 << n;
    long long* best = (long long*)malloc(size * sizeof(long long));
    long long* ways = (long long*)calloc(size, sizeof(long long));
    best[0] = 0;
    for (int mask = 1; mask < size; mask++) best[mask] = 0x7fffffffffffffffLL;
    ways[0] = 1;
    for (int mask = 0; mask < size - 1; mask++) {
        if (ways[mask] == 0) continue;
        int row = __builtin_popcount(mask);
        for (int j = 0; j < n; j++) {
            if ((mask >> j & 1) || cost[row * n + j] < 0) continue;
            long long total = best[mask] + cost[row * n + j] + p * __builtin_popcount(mask >> (j + 1));
            int to = mask | (1 << j);
            if (total < best[to]) {
                best[to] = total;
                ways[to] = ways[mask];
            } else if (total == best[to]) {
                ways[to] += ways[mask];
            }
        }
    }
    *plans = ways[size - 1];
    long long answer = *plans == 0 ? -1 : best[size - 1];
    free(best);
    free(ways);
    return answer;
}

int main(void) {
    int n;
    long long p, plans;
    static long long cost[18 * 18];
    if (scanf("%d %lld", &n, &p) != 2) return 0;
    for (int i = 0; i < n * n; i++) scanf("%lld", &cost[i]);
    long long total = cheapest_ropes(n, p, cost, &plans);
    printf("%lld %lld\n", total, plans);
    return 0;
}
