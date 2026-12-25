#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int L[750005], R[750005], num[750005];
static long long mark[750005], weight[40005];
static int used = 1;

static int put(int old, int lo, int hi, int pos, long long w) {
    int node = used++;
    L[node] = L[old];
    R[node] = R[old];
    num[node] = num[old] + 1;
    mark[node] = mark[old] + w;
    if (lo < hi) {
        int mid = (lo + hi) / 2;
        if (pos <= mid) L[node] = put(L[old], lo, mid, pos, w);
        else R[node] = put(R[old], mid + 1, hi, pos, w);
    }
    return node;
}

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}
/* Writes three numbers per comparison into out: code, first count, second count. */
void first_difference(int n, const int* a, int q, const int* l1, const int* r1, const int* l2, const int* r2, int* out) {
    int* codes = (int*)malloc(n * sizeof(int));
    int* root = (int*)calloc(n + 1, sizeof(int));
    int m = 0;
    used = 1;
    memcpy(codes, a, n * sizeof(int));
    qsort(codes, n, sizeof(int), by_value);
    for (int i = 0; i < n; i++)
        if (m == 0 || codes[m - 1] != codes[i]) codes[m++] = codes[i];
    unsigned long long seed = 20261225;
    for (int i = 0; i < m; i++) {
        seed += 0x9e3779b97f4a7c15ULL;
        unsigned long long z = seed;
        z = (z ^ (z >> 30)) * 0xbf58476d1ce4e5b9ULL;
        z = (z ^ (z >> 27)) * 0x94d049bb133111ebULL;
        weight[i] = (long long)((z ^ (z >> 31)) >> 33) + 1;
    }
    for (int i = 0; i < n; i++) {
        int* found = (int*)bsearch(&a[i], codes, m, sizeof(int), by_value);
        int pos = (int)(found - codes);
        root[i + 1] = put(root[i], 0, m - 1, pos, weight[pos]);
    }
    for (int i = 0; i < q; i++) {
        int p = root[r1[i]], o = root[l1[i] - 1], s = root[r2[i]], t = root[l2[i] - 1];
        if (num[p] - num[o] == num[s] - num[t] && mark[p] - mark[o] == mark[s] - mark[t]) {
            out[3 * i] = -1;
            out[3 * i + 1] = out[3 * i + 2] = 0;
            continue;
        }
        int lo = 0, hi = m - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            int x = L[p], y = L[o], z = L[s], w = L[t];
            if (num[x] - num[y] != num[z] - num[w] || mark[x] - mark[y] != mark[z] - mark[w]) {
                p = x, o = y, s = z, t = w, hi = mid;
            } else {
                p = R[p], o = R[o], s = R[s], t = R[t], lo = mid + 1;
            }
        }
        out[3 * i] = codes[lo];
        out[3 * i + 1] = num[p] - num[o];
        out[3 * i + 2] = num[s] - num[t];
    }
    free(codes);
    free(root);
}

int main(void) {
    static int a[40005], l1[15005], r1[15005], l2[15005], r2[15005], out[45015];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < q; i++) scanf("%d %d %d %d", &l1[i], &r1[i], &l2[i], &r2[i]);
    first_difference(n, a, q, l1, r1, l2, r2, out);
    for (int i = 0; i < q; i++) {
        if (out[3 * i] < 0) printf("-1\n");
        else printf("%d %d %d\n", out[3 * i], out[3 * i + 1], out[3 * i + 2]);
    }
    return 0;
}
