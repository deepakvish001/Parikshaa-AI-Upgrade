#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_key(const void* x, const void* y) {
    long long p = *(const long long*)x, q = *(const long long*)y;
    return (p > q) - (p < q);
}
/* a[0..n-1] are the tokens in arrival order. Returns the total steps. */
long long total_walk(int n, const int* a) {
    long long* keys = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) keys[i] = (long long)a[i] * 100000LL + i;
    qsort(keys, n, sizeof(long long), by_key);
    int* rank = (int*)malloc(n * sizeof(int));
    for (int r = 0; r < n; r++) rank[keys[r] % 100000LL] = r;
    int* before = (int*)malloc(n * sizeof(int));
    int* after = (int*)malloc(n * sizeof(int));
    int* low = (int*)malloc(n * sizeof(int));
    int* high = (int*)malloc(n * sizeof(int));
    for (int r = 0; r < n; r++) { before[r] = r - 1; after[r] = r + 1; }
    for (int i = n - 1; i >= 0; i--) {
        int r = rank[i];
        low[i] = before[r];
        high[i] = after[r];
        if (low[i] >= 0) after[low[i]] = high[i];
        if (high[i] < n) before[high[i]] = low[i];
    }
    int size = 1;
    while (size < n) size *= 2;
    int far = n + 1;
    int* seg = (int*)malloc(2 * size * sizeof(int));
    int* depth = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < 2 * size; i++) seg[i] = far;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int r = rank[i];
        int x = low[i] >= 0 ? depth[low[i]] : 0;
        int y = high[i] < n ? depth[high[i]] : 0;
        depth[r] = (x > y ? x : y) + 1;
        for (int node = size + r; node && seg[node] > depth[r]; node /= 2) seg[node] = depth[r];
        if (i == 0) continue;
        int last = rank[i - 1];
        int top = far;
        int left = size + (r < last ? r : last), right = size + (r > last ? r : last) + 1;
        for (; left < right; left /= 2, right /= 2) {
            if (left & 1) { if (seg[left] < top) top = seg[left]; left++; }
            if (right & 1) { --right; if (seg[right] < top) top = seg[right]; }
        }
        total += depth[r] + depth[last] - 2 * top;
    }
    free(keys); free(rank); free(before); free(after); free(low); free(high); free(seg); free(depth);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", total_walk(n, a));
    free(a);
    return 0;
}
