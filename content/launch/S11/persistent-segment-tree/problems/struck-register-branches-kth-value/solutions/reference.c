#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define TOP 1000000000
#define LOG 15
static int L[1000005], R[1000005], num[1000005];
static int used = 1;
static int up[LOG][30005], depth[30005];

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

static int ancestor(int node, int level) {
    int steps = depth[node] - level;
    for (int bit = 0; bit < LOG; bit++)
        if (steps >> bit & 1) node = up[bit][node];
    return node;
}
/* Writes the answers of kind 3 into out and returns how many there are. */
int register_kth(int q, const int* t, const int* v, const int* x, const int* y, const int* z, int* out) {
    static int root[30005], end[30005];
    int nodes = 1, editions = 1, m = 0;
    used = 1;
    for (int o = 0; o < q; o++) {
        int here = end[v[o]];
        if (t[o] == 1) {
            up[0][nodes] = here;
            for (int bit = 1; bit < LOG; bit++) up[bit][nodes] = up[bit - 1][up[bit - 1][nodes]];
            depth[nodes] = depth[here] + 1;
            root[nodes] = add(root[here], 1, TOP, x[o]);
            end[editions++] = nodes++;
        } else if (t[o] == 2) {
            end[editions++] = ancestor(here, depth[here] - x[o]);
        } else {
            int high = root[ancestor(here, y[o])];
            int low = root[ancestor(here, x[o] - 1)];
            int k = z[o], lo = 1, hi = TOP;
            while (lo < hi) {
                int mid = lo + (hi - lo) / 2;
                int count = num[L[high]] - num[L[low]];
                if (k <= count) {
                    high = L[high], low = L[low], hi = mid;
                } else {
                    k -= count;
                    high = R[high], low = R[low], lo = mid + 1;
                }
            }
            out[m++] = lo;
        }
    }
    return m;
}

int main(void) {
    static int t[30005], v[30005], x[30005], y[30005], z[30005], out[30005];
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int o = 0; o < q; o++) {
        scanf("%d %d %d", &t[o], &v[o], &x[o]);
        if (t[o] == 3) scanf("%d %d", &y[o], &z[o]);
    }
    int m = register_kth(q, t, v, x, y, z, out);
    for (int i = 0; i < m; i++) printf("%d\n", out[i]);
    return 0;
}
