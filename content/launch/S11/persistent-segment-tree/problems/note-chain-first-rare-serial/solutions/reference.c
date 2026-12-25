#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int L[500005], R[500005], low[500005];
static int used = 1;

static int put(int old, int lo, int hi, int pos, int value) {
    int node = used++;
    L[node] = L[old];
    R[node] = R[old];
    if (lo == hi) {
        low[node] = value;
        return node;
    }
    int mid = (lo + hi) / 2;
    if (pos <= mid) L[node] = put(L[old], lo, mid, pos, value);
    else R[node] = put(R[old], mid + 1, hi, pos, value);
    low[node] = low[L[node]] < low[R[node]] ? low[L[node]] : low[R[node]];
    return node;
}
/* Writes the answer of every question into out. */
void missing_serial(int n, int t, const int* s, const int* p, int q, const int* x, const int* y, int* out) {
    static int first[30005], next[30005], root[30005], depth[30005], todo[60010];
    static int held[30005], begin[30005], pile[60010], total[30005];
    int top = n + 1, size = 0;
    used = 1;
    for (int i = n; i >= 2; i--) {
        next[i] = first[p[i]];
        first[p[i]] = i;
    }
    for (int i = 1; i <= n; i++) total[s[i]]++;
    for (int i = 1, at = 0; i <= n; i++) {
        begin[i] = at;
        at += total[i];
    }
    todo[size++] = 1;
    while (size > 0) {
        int v = todo[--size];
        if (v < 0) {
            held[s[-v]]--;
            continue;
        }
        int c = s[v];
        depth[v] = depth[p[v]] + 1;
        pile[begin[c] + held[c]++] = depth[v];
        root[v] = root[p[v]];
        if (held[c] >= t) root[v] = put(root[p[v]], 1, top, c, pile[begin[c] + held[c] - t]);
        todo[size++] = -v;
        for (int child = first[v]; child != 0; child = next[child]) todo[size++] = child;
    }
    int last = 0;
    for (int i = 0; i < q; i++) {
        int v = x[i] ^ last, m = y[i] ^ last;
        int limit = depth[v] - m + 1;
        int node = root[v], lo = 1, hi = top;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (low[L[node]] < limit) node = L[node], hi = mid;
            else node = R[node], lo = mid + 1;
        }
        last = lo;
        out[i] = lo;
    }
}

int main(void) {
    static int s[30005], p[30005], x[15005], y[15005], out[15005];
    int n, q, t;
    if (scanf("%d %d %d", &n, &q, &t) != 3) return 0;
    for (int i = 1; i <= n; i++) scanf("%d", &s[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &p[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &x[i], &y[i]);
    missing_serial(n, t, s, p, q, x, y, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    return 0;
}
