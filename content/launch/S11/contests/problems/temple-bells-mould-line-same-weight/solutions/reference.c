#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int lft[400000], rgt[400000], num[400000], used = 1;
static long long tot[400000];

static int add_one(int old, int lo, int hi, int at, int weight) {
    int now = used++;
    lft[now] = lft[old];
    rgt[now] = rgt[old];
    num[now] = num[old] + 1;
    tot[now] = tot[old] + weight;
    if (lo < hi) {
        int mid = (lo + hi) / 2;
        if (at <= mid) lft[now] = add_one(lft[old], lo, mid, at, weight);
        else rgt[now] = add_one(rgt[old], mid + 1, hi, at, weight);
    }
    return now;
}

static int by_value(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

/* w[i] and parent[i] are for moulds numbered from 1 (parent[1] is 0). Order j is u[j], v[j], a[j], b[j]. */
void recast_cost(int n, const int* w, const int* parent, int q, const int* u, const int* v, const int* a, const int* b, long long* costs) {
    int* values = (int*)malloc(sizeof(int) * n);
    memcpy(values, w + 1, sizeof(int) * n);
    qsort(values, n, sizeof(int), by_value);
    int top = 0;
    for (int i = 1; i < n; i++)
        if (values[i] != values[top]) values[++top] = values[i];
    int* root = (int*)calloc(n + 1, sizeof(int));
    int* depth = (int*)calloc(n + 1, sizeof(int));
    static int up[15][20005];
    for (int i = 1; i <= n; i++) {
        int f = parent[i];
        up[0][i] = f;
        for (int j = 1; j < 15; j++) up[j][i] = up[j - 1][up[j - 1][i]];
        depth[i] = depth[f] + 1;
        int lo = 0, hi = top;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (values[mid] < w[i]) lo = mid + 1;
            else hi = mid;
        }
        root[i] = add_one(root[f], 0, top, lo, w[i]);
    }
    for (int t = 0; t < q; t++) {
        int x = u[t], y = v[t];
        if (depth[x] < depth[y]) {
            x = v[t];
            y = u[t];
        }
        int gap = depth[x] - depth[y];
        for (int j = 0; j < 15; j++)
            if (gap >> j & 1) x = up[j][x];
        if (x != y) {
            for (int j = 14; j >= 0; j--) {
                if (up[j][x] != up[j][y]) {
                    x = up[j][x];
                    y = up[j][y];
                }
            }
            x = parent[x];
        }
        int c = root[u[t]], d = root[v[t]], e = root[x], f = root[parent[x]];
        long long m = num[c] + num[d] - num[e] - num[f];
        long long total = tot[c] + tot[d] - tot[e] - tot[f];
        long long k = (m * b[t] + a[t] + b[t] - 1) / (a[t] + b[t]);
        int lo = 0, hi = top;
        long long below = 0, low_sum = 0;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            int here = num[lft[c]] + num[lft[d]] - num[lft[e]] - num[lft[f]];
            if (k <= here) {
                c = lft[c];
                d = lft[d];
                e = lft[e];
                f = lft[f];
                hi = mid;
            } else {
                k -= here;
                below += here;
                low_sum += tot[lft[c]] + tot[lft[d]] - tot[lft[e]] - tot[lft[f]];
                c = rgt[c];
                d = rgt[d];
                e = rgt[e];
                f = rgt[f];
                lo = mid + 1;
            }
        }
        long long best = values[lo];
        costs[t] = a[t] * (best * below - low_sum) + b[t] * (total - low_sum - best * (m - below));
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* w = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &w[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    int* u = (int*)malloc(sizeof(int) * q);
    int* v = (int*)malloc(sizeof(int) * q);
    int* a = (int*)malloc(sizeof(int) * q);
    int* b = (int*)malloc(sizeof(int) * q);
    long long* costs = (long long*)calloc(q, sizeof(long long));
    for (int j = 0; j < q; j++) scanf("%d %d %d %d", &u[j], &v[j], &a[j], &b[j]);
    recast_cost(n, w, parent, q, u, v, a, b, costs);
    for (int j = 0; j < q; j++) printf("%lld\n", costs[j]);
    return 0;
}
