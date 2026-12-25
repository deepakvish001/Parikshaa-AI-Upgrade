#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int dsuOf[20005];
static int root(int x) {
    while (dsuOf[x] != x) x = dsuOf[x] = dsuOf[dsuOf[x]];
    return x;
}
typedef struct { int need, lo, hi; } Ask;
static int by_key(const void* p, const void* q) {
    long long a = *(const long long*)p, b = *(const long long*)q;
    return (a > b) - (a < b);
}
static int by_need(const void* p, const void* q) {
    int a = ((const Ask*)p)->need, b = ((const Ask*)q)->need;
    return (a < b) - (a > b);
}
/* a[0] belongs to village 1. Return the number of pairs that can convoy. */
long long convoy_pairs(int n, int m, const int* a, const int* u, const int* v, const int* w) {
    static int size[20005], head[20005], tail[20005], nxt[20005], order[20005], pos[20005], tree[20005], merges[20005][5];
    static long long roads[30005], strong[20005];
    static Ask asks[300005];
    for (int x = 1; x <= n; x++) {
        dsuOf[x] = head[x] = tail[x] = x;
        size[x] = 1;
        nxt[x] = 0;
    }
    for (int i = 0; i < m; i++) roads[i] = (long long)w[i] * 100000 + i;
    qsort(roads, m, sizeof(long long), by_key);
    int merged = 0;
    for (int j = 0; j < m; j++) {
        int i = (int)(roads[j] % 100000);
        int p = root(u[i]), r = root(v[i]);
        if (p == r) continue;
        if (size[p] < size[r]) { int t = p; p = r; r = t; }
        int* g = merges[merged++];
        g[0] = head[p]; g[1] = size[p]; g[2] = head[r]; g[3] = size[r]; g[4] = w[i];
        nxt[tail[p]] = head[r];
        tail[p] = tail[r];
        size[p] += size[r];
        dsuOf[r] = p;
    }
    int count = 0;
    for (int r = 1; r <= n; r++)
        if (root(r) == r)
            for (int t = head[r]; t; t = nxt[t]) {
                order[count++] = t;
                pos[t] = count;
            }
    long long total = 0;
    int asked = 0;
    for (int j = 0; j < merged; j++) {
        int* g = merges[j];
        int lo = pos[g[0]], start = pos[g[2]] - 1;
        for (int k = start; k < start + g[3]; k++) {
            int need = g[4] - a[order[k] - 1];
            if (need <= 0) total += g[1];
            else {
                asks[asked].need = need;
                asks[asked].lo = lo;
                asks[asked++].hi = lo + g[1] - 1;
            }
        }
    }
    qsort(asks, asked, sizeof(Ask), by_need);
    for (int t = 1; t <= n; t++) strong[t - 1] = (long long)a[t - 1] * 100000 + t;
    qsort(strong, n, sizeof(long long), by_key);
    int k = n - 1;
    for (int j = 0; j < asked; j++) {
        Ask q = asks[j];
        while (k >= 0 && strong[k] / 100000 >= q.need)
            for (int i = pos[strong[k--] % 100000]; i <= n; i += i & -i) tree[i]++;
        for (int i = q.hi; i > 0; i &= i - 1) total += tree[i];
        for (int i = q.lo - 1; i > 0; i &= i - 1) total -= tree[i];
    }
    return total;
}

int main(void) {
    static int a[20005], u[30005], v[30005], w[30005];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int j = 0; j < n; j++) scanf("%d", &a[j]);
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    printf("%lld\n", convoy_pairs(n, m, a, u, v, w));
    return 0;
}
