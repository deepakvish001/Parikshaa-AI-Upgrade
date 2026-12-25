#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of lost pairs and writes the road number. */
long long worst_road(int n, int m, long long* potters, long long* pits, const int* us, const int* vs, int* road_out) {
    static int head[50005], nxt[120005], to[120005], order[50005], low[50005], came[50005], at[50005], stack[50005];
    for (int i = 0; i < m; i++) {
        int u = us[i], v = vs[i], e = 2 * i + 2;
        to[e] = v; nxt[e] = head[u]; head[u] = e;
        to[e + 1] = u; nxt[e + 1] = head[v]; head[v] = e + 1;
    }
    long long all_potters = 0, all_pits = 0;
    for (int i = 1; i <= n; i++) {
        all_potters += potters[i];
        all_pits += pits[i];
        at[i] = head[i];
    }
    int size = 1, timer = 1, road = 0;
    stack[0] = 1;
    order[1] = low[1] = 1;
    long long best = 0;
    while (size > 0) {
        int x = stack[size - 1];
        int e = at[x];
        if (e) {
            at[x] = nxt[e];
            int y = to[e], i = e / 2;
            if (i == came[x]) continue;
            if (order[y]) {
                if (order[y] < low[x]) low[x] = order[y];
            } else {
                order[y] = low[y] = ++timer;
                came[y] = i;
                stack[size++] = y;
            }
            continue;
        }
        size--;
        if (size == 0) break;
        int up = stack[size - 1];
        if (low[x] < low[up]) low[up] = low[x];
        potters[up] += potters[x];
        pits[up] += pits[x];
        if (low[x] > order[up]) {
            long long p = potters[x], q = pits[x];
            long long lost = p * (all_pits - q) + (all_potters - p) * q;
            if (lost > best || (lost == best && lost > 0 && came[x] < road)) {
                best = lost;
                road = came[x];
            }
        }
    }
    *road_out = road;
    return best;
}

int main(void) {
    static long long potters[50005], pits[50005];
    static int us[60005], vs[60005];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 1; i <= n; i++) scanf("%lld", &potters[i]);
    for (int i = 1; i <= n; i++) scanf("%lld", &pits[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &us[i], &vs[i]);
    int road;
    long long best = worst_road(n, m, potters, pits, us, vs, &road);
    printf("%lld %d\n", best, road);
    return 0;
}
