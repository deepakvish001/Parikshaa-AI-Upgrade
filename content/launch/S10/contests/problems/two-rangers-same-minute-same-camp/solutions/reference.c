#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Trail i goes from a[i] to b[i]. Returns the number of pairs. */
long long count_pairs(int n, int m, const int* a, const int* b) {
    static int head[40005], next[60005], to[60005], order[40005], low[40005], zone[40005], edge[40005];
    static int stk[40005], path[40005], level[40005], cnt[40005], q[40005];
    for (int i = 1; i <= m; i++) {
        to[i] = b[i - 1];
        next[i] = head[a[i - 1]];
        head[a[i - 1]] = i;
    }
    int clock_now = 0, top = 0, zones = 0;
    long long total = 0;
    for (int s = 1; s <= n; s++) {
        if (order[s]) continue;
        order[s] = low[s] = ++clock_now;
        edge[s] = head[s];
        stk[top++] = s;
        int depth = 0;
        path[depth++] = s;
        while (depth > 0) {
            int u = path[depth - 1];
            if (edge[u]) {
                int v = to[edge[u]];
                edge[u] = next[edge[u]];
                if (!order[v]) {
                    order[v] = low[v] = ++clock_now;
                    edge[v] = head[v];
                    stk[top++] = v;
                    path[depth++] = v;
                } else if (!zone[v] && order[v] < low[u]) {
                    low[u] = order[v];
                }
                continue;
            }
            depth--;
            if (depth > 0 && low[u] < low[path[depth - 1]]) low[path[depth - 1]] = low[u];
            if (low[u] != order[u]) continue;
            zones++;
            int end = top, w;
            do {
                w = stk[--top];
                zone[w] = zones;
            } while (w != u);
            if (end - top < 2) continue;
            for (int i = top; i < end; i++) level[stk[i]] = -1;
            level[u] = 0;
            q[0] = u;
            int size = 1, g = 0;
            for (int i = 0; i < size; i++) {
                int x = q[i];
                for (int e = head[x]; e; e = next[e]) {
                    int y = to[e];
                    if (zone[y] != zones) continue;
                    if (level[y] < 0) {
                        level[y] = level[x] + 1;
                        q[size++] = y;
                    }
                    int d = level[x] + 1 - level[y];
                    if (d < 0) d = -d;
                    while (d) {
                        int r = g % d;
                        g = d;
                        d = r;
                    }
                }
            }
            for (int i = top; i < end; i++) total += cnt[level[stk[i]] % g]++;
            for (int i = top; i < end; i++) cnt[level[stk[i]] % g] = 0;
        }
    }
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    static int a[60005], b[60005];
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%lld\n", count_pairs(n, m, a, b));
    return 0;
}
