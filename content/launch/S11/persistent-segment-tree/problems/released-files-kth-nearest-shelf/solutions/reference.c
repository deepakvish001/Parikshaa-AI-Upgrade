#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int L[800005], R[800005], num[800005];
static int used = 1;

static int put(int old, int lo, int hi, int pos) {
    int node = used++;
    L[node] = L[old];
    R[node] = R[old];
    num[node] = num[old] + 1;
    if (lo < hi) {
        int mid = (lo + hi) / 2;
        if (pos <= mid) L[node] = put(L[old], lo, mid, pos);
        else R[node] = put(R[old], mid + 1, hi, pos);
    }
    return node;
}

static int upto(int node, int n, int end) {
    if (end >= n) return num[node];
    if (end <= 0) return 0;
    int lo = 1, hi = n, found = 0;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (end <= mid) {
            node = L[node], hi = mid;
        } else {
            found += num[L[node]];
            node = R[node], lo = mid + 1;
        }
    }
    return found + num[node];
}

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}
/* Writes the reach of every visitor into out. */
void walk_distance(int n, const int* y, int q, const int* p, const int* year, const int* k, int* out) {
    long long* order = (long long*)malloc(n * sizeof(long long));
    int* root = (int*)calloc(n + 1, sizeof(int));
    used = 1;
    for (int i = 0; i < n; i++) order[i] = (long long)y[i] * 100000 + i + 1;
    qsort(order, n, sizeof(long long), by_value);
    for (int i = 0; i < n; i++) root[i + 1] = put(root[i], 1, n, (int)(order[i] % 100000));
    for (int i = 0; i < q; i++) {
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (order[mid] / 100000 <= year[i]) lo = mid + 1;
            else hi = mid;
        }
        int version = root[lo];
        if (num[version] < k[i]) {
            out[i] = -1;
            continue;
        }
        int low = 0, high = n - 1;
        while (low < high) {
            int d = (low + high) / 2;
            if (upto(version, n, p[i] + d) - upto(version, n, p[i] - d - 1) >= k[i]) high = d;
            else low = d + 1;
        }
        out[i] = low;
    }
    free(order);
    free(root);
}

int main(void) {
    static int y[40005], p[15005], year[15005], k[15005], out[15005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &y[i]);
    for (int i = 0; i < q; i++) scanf("%d %d %d", &p[i], &year[i], &k[i]);
    walk_distance(n, y, q, p, year, k, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    return 0;
}
