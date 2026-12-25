#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* lane i joins a[i] and b[i]; yard[v][k] is the price of hamlet v + 1 with k lanes coming in. */
long long cheapest_yards(int n, int m, const int* a, const int* b, long long yard[18][18]) {
    int near[18] = {0};
    for (int i = 0; i < m; i++) {
        near[a[i] - 1] |= 1 << (b[i] - 1);
        near[b[i] - 1] |= 1 << (a[i] - 1);
    }
    int size = 1 << n;
    long long* best = (long long*)malloc(size * sizeof(long long));
    best[0] = 0;
    for (int mask = 1; mask < size; mask++) best[mask] = 0x7fffffffffffffffLL;
    for (int mask = 0; mask < size - 1; mask++) {
        for (int v = 0; v < n; v++) {
            if (mask >> v & 1) continue;
            long long total = best[mask] + yard[v][__builtin_popcount(near[v] & mask)];
            if (total < best[mask | (1 << v)]) best[mask | (1 << v)] = total;
        }
    }
    long long answer = best[size - 1];
    free(best);
    return answer;
}

int main(void) {
    int n, m, a[153], b[153], deg[18] = {0};
    static long long yard[18][18];
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) {
        scanf("%d %d", &a[i], &b[i]);
        deg[a[i] - 1]++;
        deg[b[i] - 1]++;
    }
    for (int v = 0; v < n; v++)
        for (int k = 0; k <= deg[v]; k++) scanf("%lld", &yard[v][k]);
    printf("%lld\n", cheapest_yards(n, m, a, b, yard));
    return 0;
}
