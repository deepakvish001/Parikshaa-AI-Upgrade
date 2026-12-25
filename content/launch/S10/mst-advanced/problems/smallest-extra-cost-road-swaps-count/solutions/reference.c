#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int a, ca, b, cb; } Path;
static Path join_path(Path p, Path q) {
    if (p.a < q.a) { Path t = p; p = q; q = t; }
    if (p.a == q.a) {
        p.ca += q.ca;
        if (q.b > p.b) { p.b = q.b; p.cb = q.cb; }
        else if (q.b == p.b) p.cb += q.cb;
    } else {
        if (q.a > p.b) { p.b = q.a; p.cb = q.ca; }
        else if (q.a == p.b) p.cb += q.ca;
    }
    return p;
}
/* the first n - 1 roads are the plan. Returns the rise and writes the number of swaps. */
int cheapest_swaps(int n, int m, const int* u, const int* v, const int* w, long long* ways_out) {
    static int head[15005], next_edge[30005], to[30005], cost[30005], up[14][15005], depth[15005], order[15005];
    static Path best[14][15005];
    Path empty = {0, 0, 0, 0};
    int e = 0, size = 1;
    for (int x = 0; x <= n; x++) {
        head[x] = -1;
        up[0][x] = 1;
        best[0][x] = empty;
        depth[x] = 0;
    }
    for (int i = 0; i < n - 1; i++) {
        to[e] = v[i]; cost[e] = w[i]; next_edge[e] = head[u[i]]; head[u[i]] = e++;
        to[e] = u[i]; cost[e] = w[i]; next_edge[e] = head[v[i]]; head[v[i]] = e++;
    }
    order[0] = 1;
    for (int h = 0; h < size; h++) {
        int x = order[h];
        for (int k = head[x]; k >= 0; k = next_edge[k]) {
            int y = to[k];
            if (y != up[0][x]) {
                up[0][y] = x;
                depth[y] = depth[x] + 1;
                Path one = {cost[k], 1, 0, 0};
                best[0][y] = one;
                order[size++] = y;
            }
        }
    }
    for (int k = 1; k < 14; k++)
        for (int x = 0; x <= n; x++) {
            up[k][x] = up[k - 1][up[k - 1][x]];
            best[k][x] = join_path(best[k - 1][x], best[k - 1][up[k - 1][x]]);
        }
    int rise = -1;
    long long ways = 0;
    for (int i = n - 1; i < m; i++) {
        int a = u[i], b = v[i], price = w[i];
        Path path = empty;
        if (depth[a] < depth[b]) { int t = a; a = b; b = t; }
        for (int k = 13; k >= 0; k--)
            if (depth[a] - (1 << k) >= depth[b]) {
                path = join_path(path, best[k][a]);
                a = up[k][a];
            }
        if (a != b) {
            for (int k = 13; k >= 0; k--)
                if (up[k][a] != up[k][b]) {
                    path = join_path(path, join_path(best[k][a], best[k][b]));
                    a = up[k][a];
                    b = up[k][b];
                }
            path = join_path(path, join_path(best[0][a], best[0][b]));
        }
        int top = path.a, count = path.ca;
        if (top == price) { top = path.b; count = path.cb; }
        if (count) {
            if (rise < 0 || price - top < rise) { rise = price - top; ways = count; }
            else if (price - top == rise) ways += count;
        }
    }
    *ways_out = ways;
    return rise;
}

int main(void) {
    static int u[35005], v[35005], w[35005];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    long long ways;
    int rise = cheapest_swaps(n, m, u, v, w, &ways);
    printf("%d %lld\n", rise, ways);
    return 0;
}
