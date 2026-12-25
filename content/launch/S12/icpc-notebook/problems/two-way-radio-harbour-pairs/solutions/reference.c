#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long d, a; } Point;
static int by_d(const void* x, const void* y) {
    long long p = ((const Point*)x)->d, q = ((const Point*)y)->d;
    return (p > q) - (p < q);
}

static int by_a(const void* x, const void* y) {
    long long p = ((const Point*)x)->a, q = ((const Point*)y)->a;
    return (p > q) - (p < q);
}

static int lower(const Point* keys, int m, long long x) {
    int lo = 0, hi = m;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (keys[mid].a < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

static long long good_pairs(const Point* points, int m) {
    static Point low[30005], high[30005];
    static int tree[30005];
    if (m < 2) return 0;
    memcpy(low, points, m * sizeof(Point));
    memcpy(high, points, m * sizeof(Point));
    qsort(low, m, sizeof(Point), by_d);
    qsort(high, m, sizeof(Point), by_a);
    memset(tree, 0, (m + 1) * sizeof(int));
    long long total = 0;
    int at = 0;
    for (int k = 0; k < m; k++) {
        for (; at < m && low[at].d <= high[k].a; at++)
            for (int i = lower(high, m, low[at].a) + 1; i <= m; i += i & -i) tree[i]++;
        int below = 0;
        for (int i = lower(high, m, high[k].d); i > 0; i -= i & -i) below += tree[i];
        total += at - below;
    }
    for (int k = 0; k < m; k++)
        if (points[k].d <= points[k].a) total--;
    return total / 2;
}

/* r[0] is harbour 1. channels holds u, v, len for each channel. Return the number of pairs. */
long long talking_pairs(int n, const long long* r, const int* channels) {
    static int first[30005], to[60010], len[60010], after[60010], used[30005], size[30005];
    static int order[30005], from[30005], todo[30005], at_node[30005], at_from[30005];
    static long long at_d[30005];
    static Point everyone[30005];
    int arcs = 0, held = 0;
    for (int i = 1; i <= n; i++) first[i] = -1;
    for (int j = 0; j < n - 1; j++) {
        int u = channels[3 * j], v = channels[3 * j + 1], w = channels[3 * j + 2];
        to[arcs] = v; len[arcs] = w; after[arcs] = first[u]; first[u] = arcs++;
        to[arcs] = u; len[arcs] = w; after[arcs] = first[v]; first[v] = arcs++;
    }
    todo[held++] = 1;
    long long total = 0;
    while (held) {
        int root = todo[--held], seen = 1;
        order[0] = root;
        from[root] = 0;
        for (int k = 0; k < seen; k++) {
            int x = order[k];
            size[x] = 0;
            for (int e = first[x]; e >= 0; e = after[e])
                if (to[e] != from[x] && !used[to[e]]) { from[to[e]] = x; order[seen++] = to[e]; }
        }
        int centre = 0;
        for (int k = seen - 1; k >= 0; k--) {
            int x = order[k];
            size[x]++;
            if (from[x]) size[from[x]] += size[x];
            if (!centre && 2 * size[x] >= seen) centre = x;
        }
        used[centre] = 1;
        everyone[0].d = 0;
        everyone[0].a = r[centre - 1];
        int m = 1;
        long long inside = 0;
        for (int e = first[centre]; e >= 0; e = after[e]) {
            if (used[to[e]]) continue;
            int start = m, deep = 0;
            at_node[deep] = to[e]; at_from[deep] = centre; at_d[deep] = len[e]; deep++;
            while (deep) {
                deep--;
                int x = at_node[deep], p = at_from[deep];
                long long d = at_d[deep];
                if (r[x - 1] >= d) { everyone[m].d = d; everyone[m].a = r[x - 1] - d; m++; }
                for (int f = first[x]; f >= 0; f = after[f])
                    if (to[f] != p && !used[to[f]]) {
                        at_node[deep] = to[f]; at_from[deep] = x; at_d[deep] = d + len[f]; deep++;
                    }
            }
            inside += good_pairs(everyone + start, m - start);
            todo[held++] = to[e];
        }
        total += good_pairs(everyone, m) - inside;
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    static long long r[30005];
    static int channels[90010];
    for (int i = 0; i < n; i++) scanf("%lld", &r[i]);
    for (int i = 0; i < 3 * (n - 1); i++) scanf("%d", &channels[i]);
    printf("%lld\n", talking_pairs(n, r, channels));
    return 0;
}
