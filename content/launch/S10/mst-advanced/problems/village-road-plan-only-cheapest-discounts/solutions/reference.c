#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int jumpTo[30005];
static int root(int x) {
    while (jumpTo[x] != x) x = jumpTo[x] = jumpTo[jumpTo[x]];
    return x;
}
static int by_key(const void* p, const void* q) {
    long long a = *(const long long*)p, b = *(const long long*)q;
    return (a > b) - (a < b);
}
/* the first n - 1 roads are the plan. Return the smallest total lowering. */
long long discount_total(int n, int m, const int* u, const int* v, const int* w) {
    static int head[30005], next_edge[60010], to[60010], id[60010], up[30005], depth[30005], cost[30005], order[30005];
    static long long extra[40005];
    int k = 0, size = 1, count_extra = 0;
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < n - 1; i++) {
        to[k] = v[i]; id[k] = i; next_edge[k] = head[u[i]]; head[u[i]] = k++;
        to[k] = u[i]; id[k] = i; next_edge[k] = head[v[i]]; head[v[i]] = k++;
    }
    order[0] = 1;
    for (int h = 0; h < size; h++) {
        int x = order[h];
        for (int e = head[x]; e >= 0; e = next_edge[e]) {
            int y = to[e];
            if (y != up[x]) {
                up[y] = x;
                depth[y] = depth[x] + 1;
                cost[y] = w[id[e]];
                order[size++] = y;
            }
        }
    }
    for (int i = 0; i <= n; i++) jumpTo[i] = i;
    for (int i = n - 1; i < m; i++) extra[count_extra++] = (long long)w[i] * 100000 + i;
    qsort(extra, count_extra, sizeof(long long), by_key);
    long long total = 0;
    for (int j = 0; j < count_extra; j++) {
        int i = (int)(extra[j] % 100000), price = w[i];
        int a = root(u[i]), b = root(v[i]);
        while (a != b) {
            if (depth[a] < depth[b]) { int t = a; a = b; b = t; }
            if (cost[a] - price + 1 > 0) total += cost[a] - price + 1;
            jumpTo[a] = up[a];
            a = root(a);
        }
    }
    return total;
}

int main(void) {
    static int u[40005], v[40005], w[40005];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    printf("%lld\n", discount_total(n, m, u, v, w));
    return 0;
}
