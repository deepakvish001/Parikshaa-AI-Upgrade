#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define TOP 1000000000
#define LOG 15
static int L[950005], R[950005], num[950005];
static int used = 1;
static int up[LOG][30005], depth[30005], root[30005];

static int add(int old, int lo, int hi, int value) {
    int node = used++;
    L[node] = L[old];
    R[node] = R[old];
    num[node] = num[old] + 1;
    if (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (value <= mid) L[node] = add(L[old], lo, mid, value);
        else R[node] = add(R[old], mid + 1, hi, value);
    }
    return node;
}

static void collect(int x, int y, int z, int w, int lo, int hi, int need, int* found, int* count) {
    if (num[x] + num[y] - num[z] - num[w] <= need) return;
    if (lo == hi) {
        found[(*count)++] = lo;
        return;
    }
    int mid = lo + (hi - lo) / 2;
    collect(L[x], L[y], L[z], L[w], lo, mid, need, found, count);
    collect(R[x], R[y], R[z], R[w], mid + 1, hi, need, found, count);
}
/* The codes of question i go to out[5*i .. ] and their number to counts[i]. */
void crowded_codes(int n, const int* c, const int* p, int q, const int* u, const int* v, const int* k, int* out, int* counts) {
    used = 1;
    for (int bit = 0; bit < LOG; bit++) up[bit][0] = 1;
    for (int i = 1; i <= n; i++) {
        up[0][i] = p[i] ? p[i] : 1;
        for (int bit = 1; bit < LOG; bit++) up[bit][i] = up[bit - 1][up[bit - 1][i]];
        depth[i] = depth[p[i]] + 1;
        root[i] = add(root[p[i]], 1, TOP, c[i]);
    }
    for (int i = 0; i < q; i++) {
        int a = u[i], b = v[i];
        if (depth[a] < depth[b]) a = v[i], b = u[i];
        int steps = depth[a] - depth[b];
        for (int bit = 0; bit < LOG; bit++)
            if (steps >> bit & 1) a = up[bit][a];
        for (int bit = LOG - 1; bit >= 0; bit--)
            if (up[bit][a] != up[bit][b]) a = up[bit][a], b = up[bit][b];
        int m = a == b ? a : up[0][a];
        int size = depth[u[i]] + depth[v[i]] - 2 * depth[m] + 1;
        counts[i] = 0;
        collect(root[u[i]], root[v[i]], root[m], root[p[m]], 1, TOP, size / k[i], out + 5 * i, &counts[i]);
    }
}

int main(void) {
    static int c[30005], p[30005], u[15005], v[15005], k[15005], out[75025], counts[15005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 1; i <= n; i++) scanf("%d", &c[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &p[i]);
    for (int i = 0; i < q; i++) scanf("%d %d %d", &u[i], &v[i], &k[i]);
    crowded_codes(n, c, p, q, u, v, k, out, counts);
    for (int i = 0; i < q; i++) {
        printf("%d", counts[i]);
        for (int j = 0; j < counts[i]; j++) printf(" %d", out[5 * i + j]);
        printf("\n");
    }
    return 0;
}
