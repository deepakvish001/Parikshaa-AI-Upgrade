#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* leg i goes a[i] to b[i]; no two steep legs in a row. Returns the shortest length or -1, and writes the routes. */
long long shortest_walk(int n, int m, const int* a, const int* b, const int* len, const int* steep,
                        long long* routes) {
    const long long mod = 1000000007, far = 1LL << 60;
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((m + 1) * sizeof(int));
    int* waiting = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc((n + 1) * sizeof(int));
    long long* dist = (long long*)malloc(2 * (n + 1) * sizeof(long long));
    long long* ways = (long long*)calloc(2 * (n + 1), sizeof(long long));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < 2 * (n + 1); i++) dist[i] = far;
    for (int i = 0; i < m; i++) {
        nxt[i] = head[a[i]];
        head[a[i]] = i;
        waiting[b[i]]++;
    }
    dist[2] = 0;
    ways[2] = 1;
    int size = 0;
    for (int u = 1; u <= n; u++)
        if (waiting[u] == 0) order[size++] = u;
    for (int at = 0; at < size; at++) {
        int u = order[at];
        for (int i = head[u]; i >= 0; i = nxt[i]) {
            int v = b[i], h = steep[i];
            for (int last = 0; last < 2; last++) {
                if (ways[2 * u + last] == 0 || (last && h)) continue;
                long long total = dist[2 * u + last] + len[i];
                if (total < dist[2 * v + h]) {
                    dist[2 * v + h] = total;
                    ways[2 * v + h] = ways[2 * u + last];
                } else if (total == dist[2 * v + h]) {
                    ways[2 * v + h] = (ways[2 * v + h] + ways[2 * u + last]) % mod;
                }
            }
            if (--waiting[v] == 0) order[size++] = v;
        }
    }
    long long best = dist[2 * n] < dist[2 * n + 1] ? dist[2 * n] : dist[2 * n + 1];
    long long count = 0;
    if (best < far)
        for (int t = 0; t < 2; t++)
            if (dist[2 * n + t] == best) count = (count + ways[2 * n + t]) % mod;
    free(head);
    free(nxt);
    free(waiting);
    free(order);
    free(dist);
    free(ways);
    *routes = count;
    return best < far ? best : -1;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    int* len = (int*)malloc((m + 1) * sizeof(int));
    int* steep = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d %d", &a[i], &b[i], &len[i], &steep[i]);
    long long routes;
    long long best = shortest_walk(n, m, a, b, len, steep, &routes);
    if (best < 0) printf("-1\n");
    else printf("%lld %lld\n", best, routes);
    free(a);
    free(b);
    free(len);
    free(steep);
    return 0;
}
