#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int L[900005], R[900005], num[900005];
static long long total[900005];
#define TOP 1000000
static int used = 1;

static int put(int old, int lo, int hi, int x) {
    int node = used++;
    L[node] = L[old];
    R[node] = R[old];
    num[node] = num[old] + 1;
    total[node] = total[old] + x;
    if (lo < hi) {
        int mid = (lo + hi) / 2;
        if (x <= mid) L[node] = put(L[old], lo, mid, x);
        else R[node] = put(R[old], mid + 1, hi, x);
    }
    return node;
}
/* Writes T and the cost of every question into out_t and out_cost. */
void best_thickness(int n, const int* a, int q, const int* l, const int* r, const int* u, const int* d, int* out_t, long long* out_cost) {
    int* root = (int*)calloc(n + 1, sizeof(int));
    used = 1;
    for (int i = 0; i < n; i++) root[i + 1] = put(root[i], 1, TOP, a[i]);
    for (int i = 0; i < q; i++) {
        int high = root[r[i]], low = root[l[i] - 1];
        long long size = r[i] - l[i] + 1, whole = total[high] - total[low];
        long long k = (d[i] * size + u[i] + d[i] - 1) / (u[i] + d[i]);
        long long count = 0, add = 0;
        int lo = 1, hi = TOP;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            int here = num[L[high]] - num[L[low]];
            if (k <= here) {
                high = L[high], low = L[low], hi = mid;
            } else {
                k -= here;
                count += here;
                add += total[L[high]] - total[L[low]];
                high = R[high], low = R[low], lo = mid + 1;
            }
        }
        long long same = num[high] - num[low];
        count += same;
        add += same * lo;
        out_t[i] = lo;
        out_cost[i] = u[i] * (lo * count - add) + d[i] * (whole - add - lo * (size - count));
    }
    free(root);
}

int main(void) {
    static int a[40005], l[20005], r[20005], u[20005], d[20005], t[20005];
    static long long cost[20005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < q; i++) scanf("%d %d %d %d", &l[i], &r[i], &u[i], &d[i]);
    best_thickness(n, a, q, l, r, u, d, t, cost);
    for (int i = 0; i < q; i++) printf("%d %lld\n", t[i], cost[i]);
    return 0;
}
