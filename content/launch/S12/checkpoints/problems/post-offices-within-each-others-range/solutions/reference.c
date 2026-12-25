#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long reach[25005];
static int partners[25005];

typedef struct { long long key, other; int who; } Item;

static int by_key(const void* a, const void* b) {
    long long x = ((const Item*)a)->key, y = ((const Item*)b)->key;
    return x < y ? -1 : x > y ? 1 : 0;
}

static int lower(const long long* a, int n, long long x) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? -1 : x > y ? 1 : 0;
}

static void count_group(const int* node, const long long* dist, int from, int to, int sign) {
    static Item points[25005], asks[25005];
    static long long values[25005];
    static int fen[25005];
    int m = 0;
    for (int i = from; i < to; i++) {
        long long room = reach[node[i]] - dist[i];
        if (room < 0) continue;
        points[m].key = dist[i];
        points[m].other = room;
        asks[m].key = room;
        asks[m].other = dist[i];
        asks[m].who = node[i];
        values[m++] = room;
    }
    qsort(points, m, sizeof(Item), by_key);
    qsort(asks, m, sizeof(Item), by_key);
    qsort(values, m, sizeof(long long), by_value);
    for (int i = 0; i <= m; i++) fen[i] = 0;
    int added = 0;
    for (int q = 0; q < m; q++) {
        while (added < m && points[added].key <= asks[q].key) {
            for (int at = lower(values, m, points[added].other) + 1; at <= m; at += at & -at) fen[at]++;
            added++;
        }
        int smaller = 0;
        for (int at = lower(values, m, asks[q].other); at > 0; at -= at & -at) smaller += fen[at];
        partners[asks[q].who] += sign * (added - smaller);
    }
}

/* r[i] is the range of office i + 1; road j joins u[j] and v[j] with length w[j]. Fill out with n counts. */
void mail_partners(int n, const long long* r, const int* u, const int* v, const int* w, int* out) {
    static int head[25005], next[50010], to[50010], len[50010];
    static int parent[25005], size[25005], roots[25005], order[25005], node[25005];
    static char removed[25005];
    static long long dist[25005];
    for (int i = 1; i <= n; i++) { reach[i] = r[i - 1]; head[i] = -1; }
    int used = 0;
    for (int j = 0; j < n - 1; j++) {
        to[used] = v[j]; len[used] = w[j]; next[used] = head[u[j]]; head[u[j]] = used++;
        to[used] = u[j]; len[used] = w[j]; next[used] = head[v[j]]; head[v[j]] = used++;
    }
    int top = 0;
    roots[top++] = 1;
    while (top > 0) {
        int root = roots[--top];
        parent[root] = 0;
        order[0] = root;
        int total = 1;
        for (int i = 0; i < total; i++) {
            int x = order[i];
            for (int e = head[x]; e >= 0; e = next[e])
                if (to[e] != parent[x] && !removed[to[e]]) { parent[to[e]] = x; order[total++] = to[e]; }
        }
        for (int i = 0; i < total; i++) size[order[i]] = 1;
        int centre = root;
        for (int i = total - 1; i >= 0; i--) {
            int x = order[i];
            if (2 * size[x] >= total) { centre = x; break; }
            size[parent[x]] += size[x];
        }
        node[0] = centre;
        dist[0] = 0;
        int filled = 1;
        count_group(node, dist, 0, 1, -1);
        for (int first = head[centre]; first >= 0; first = next[first]) {
            if (removed[to[first]]) continue;
            int start = filled;
            node[filled] = to[first];
            dist[filled++] = len[first];
            parent[to[first]] = centre;
            for (int i = start; i < filled; i++) {
                int x = node[i];
                for (int e = head[x]; e >= 0; e = next[e])
                    if (to[e] != parent[x] && !removed[to[e]]) {
                        parent[to[e]] = x;
                        node[filled] = to[e];
                        dist[filled++] = dist[i] + len[e];
                    }
            }
            count_group(node, dist, start, filled, -1);
        }
        count_group(node, dist, 0, filled, 1);
        removed[centre] = 1;
        for (int e = head[centre]; e >= 0; e = next[e])
            if (!removed[to[e]]) roots[top++] = to[e];
    }
    for (int i = 0; i < n; i++) out[i] = partners[i + 1];
}

int main(void) {
    static long long r[25005];
    static int u[25005], v[25005], w[25005], out[25005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &r[i]);
    for (int j = 0; j < n - 1; j++) scanf("%d %d %d", &u[j], &v[j], &w[j]);
    mail_partners(n, r, u, v, w, out);
    for (int i = 0; i < n; i++) printf("%d%c", out[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
