#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* p, const void* r) {
    int u = *(const int*)p, v = *(const int*)r;
    return (u > v) - (u < v);
}

/* Write the total steps of every query into out. a may be reordered. */
void level_steps(int* a, int n, const int* queries, int q, long long* out) {
    qsort(a, n, sizeof(int), by_value);
    long long* pre = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + a[i];
    for (int j = 0; j < q; j++) {
        int x = queries[j];
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] <= x) lo = mid + 1;
            else hi = mid;
        }
        long long low = (long long)x * lo - pre[lo];
        long long high = pre[n] - pre[lo] - (long long)x * (n - lo);
        out[j] = low + high;
    }
    free(pre);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* queries = (int*)malloc(q * sizeof(int));
    long long* out = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < q; i++) scanf("%d", &queries[i]);
    level_steps(a, n, queries, q, out);
    for (int i = 0; i < q; i++) printf("%lld\n", out[i]);
    free(a);
    free(queries);
    free(out);
    return 0;
}
