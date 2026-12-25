#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns 0 when there is no voyage; otherwise writes total, legs and count. */
int best_voyages(int n, int m, const int* u, const int* v, const int* gold, long long* total, int* legs, long long* count) {
    static int head[100001], after[200000], waiting[100001], fewest[100001], ready[100001];
    static long long best[100001], ways[100001];
    static char seen[100001];
    for (int p = 1; p <= n; p++) head[p] = -1;
    for (int j = 0; j < m; j++) {
        after[j] = head[u[j]];
        head[u[j]] = j;
        waiting[v[j]]++;
    }
    seen[1] = 1;
    ways[1] = 1;
    int size = 0;
    for (int p = 1; p <= n; p++)
        if (!waiting[p]) ready[size++] = p;
    while (size > 0) {
        int at = ready[--size];
        for (int j = head[at]; j >= 0; j = after[j]) {
            int to = v[j];
            if (seen[at]) {
                long long coins = best[at] + gold[j];
                int used = fewest[at] + 1;
                if (!seen[to] || coins > best[to] || (coins == best[to] && used < fewest[to])) {
                    seen[to] = 1;
                    best[to] = coins;
                    fewest[to] = used;
                    ways[to] = ways[at];
                } else if (coins == best[to] && used == fewest[to]) {
                    ways[to] = (ways[to] + ways[at]) % 1000000007;
                }
            }
            if (--waiting[to] == 0) ready[size++] = to;
        }
    }
    *total = best[n];
    *legs = fewest[n];
    *count = ways[n];
    return seen[n];
}

int main(void) {
    int n, m;
    static int u[200000], v[200000], gold[200000];
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int j = 0; j < m; j++) scanf("%d %d %d", &u[j], &v[j], &gold[j]);
    long long total, count;
    int legs;
    if (best_voyages(n, m, u, v, gold, &total, &legs, &count)) printf("%lld %d %lld\n", total, legs, count);
    else printf("NO\n");
    return 0;
}
