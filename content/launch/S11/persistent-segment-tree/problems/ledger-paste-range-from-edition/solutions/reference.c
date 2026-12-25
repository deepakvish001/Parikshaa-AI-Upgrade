#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int L[2500005], R[2500005];
static long long total[2500005];
static int used = 1;

static int make(int l, int r) {
    L[used] = l;
    R[used] = r;
    total[used] = total[l] + total[r];
    return used++;
}

static int leaf(long long w) {
    total[used] = w;
    return used++;
}

static int build(const int* a, int lo, int hi) {
    if (lo == hi) return leaf(a[lo - 1]);
    int mid = (lo + hi) / 2;
    int l = build(a, lo, mid);
    int r = build(a, mid + 1, hi);
    return make(l, r);
}

static int put(int old, int lo, int hi, int pos, int w) {
    if (lo == hi) return leaf(w);
    int mid = (lo + hi) / 2;
    if (pos <= mid) return make(put(L[old], lo, mid, pos, w), R[old]);
    return make(L[old], put(R[old], mid + 1, hi, pos, w));
}

static int paste(int base, int source, int lo, int hi, int first, int last) {
    if (last < lo || hi < first) return base;
    if (first <= lo && hi <= last) return source;
    int mid = (lo + hi) / 2;
    int l = paste(L[base], L[source], lo, mid, first, last);
    int r = paste(R[base], R[source], mid + 1, hi, first, last);
    return make(l, r);
}

static long long read_sum(int node, int lo, int hi, int first, int last) {
    if (last < lo || hi < first) return 0;
    if (first <= lo && hi <= last) return total[node];
    int mid = (lo + hi) / 2;
    return read_sum(L[node], lo, mid, first, last) + read_sum(R[node], mid + 1, hi, first, last);
}
/* Writes the totals of kind 3 into out and returns how many there are. */
int ledger_sums(int n, const int* a, int q, const int* t, const int* v, const int* x, const int* y, const int* z, long long* out) {
    int* root = (int*)calloc(q + 1, sizeof(int));
    int editions = 1, m = 0;
    used = 1;
    root[0] = build(a, 1, n);
    for (int i = 0; i < q; i++) {
        int base = root[v[i]];
        if (t[i] == 1) root[editions++] = put(base, 1, n, x[i], y[i]);
        else if (t[i] == 2) root[editions++] = paste(base, root[x[i]], 1, n, y[i], z[i]);
        else out[m++] = read_sum(base, 1, n, x[i], y[i]);
    }
    free(root);
    return m;
}

int main(void) {
    static int a[30005], t[20005], v[20005], x[20005], y[20005], z[20005];
    static long long out[20005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < q; i++) {
        scanf("%d %d %d %d", &t[i], &v[i], &x[i], &y[i]);
        if (t[i] == 2) scanf("%d", &z[i]);
    }
    int m = ledger_sums(n, a, q, t, v, x, y, z, out);
    for (int i = 0; i < m; i++) printf("%lld\n", out[i]);
    return 0;
}
