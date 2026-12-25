#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int L[2000005], R[2000005], full[2000005];
static int used = 1;

static int put(int old, int lo, int hi, int pos, int value) {
    int node = used++;
    L[node] = L[old];
    R[node] = R[old];
    if (lo == hi) {
        full[node] = value;
        return node;
    }
    int mid = lo + (hi - lo) / 2;
    if (pos <= mid) L[node] = put(L[old], lo, mid, pos, value);
    else R[node] = put(R[old], mid + 1, hi, pos, value);
    full[node] = full[L[node]] + full[R[node]];
    return node;
}

static int first_empty(int node, int n, int start) {
    int lo = 1, hi = n, spare = -1, slo = 0, shi = 0;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (start <= mid) {
            if (full[R[node]] < hi - mid) spare = R[node], slo = mid + 1, shi = hi;
            node = L[node], hi = mid;
        } else {
            node = R[node], lo = mid + 1;
        }
    }
    if (full[node] == 0) return lo;
    if (spare < 0) return -1;
    node = spare, lo = slo, hi = shi;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (full[L[node]] < mid - lo + 1) node = L[node], hi = mid;
        else node = R[node], lo = mid + 1;
    }
    return lo;
}
/* Writes the answers of the orders with t = 1 into out and returns how many there are. */
int free_boxes(int n, int q, const int* t, const int* v, const int* p, int* out) {
    int* root = (int*)calloc(q + 1, sizeof(int));
    int m = 0;
    used = 1;
    for (int i = 0; i < q; i++) {
        int base = root[v[i]], box = p[i], value = 0;
        if (t[i] == 1) {
            box = first_empty(base, n, p[i]), value = 1;
            out[m++] = box;
        }
        root[i + 1] = box > 0 ? put(base, 1, n, box, value) : base;
    }
    free(root);
    return m;
}

int main(void) {
    static int t[40005], v[40005], p[40005], out[40005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < q; i++) scanf("%d %d %d", &t[i], &v[i], &p[i]);
    int m = free_boxes(n, q, t, v, p, out);
    for (int i = 0; i < m; i++) printf("%d\n", out[i]);
    return 0;
}
