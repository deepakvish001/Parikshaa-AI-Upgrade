#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* p, const void* q) {
    int a = *(const int*)p, b = *(const int*)q;
    return (a > b) - (a < b);
}

long long count_bundles(int n, const int* x, const int* y, int K, int P, int Q) {
    int* a = (int*)calloc(n + 1, sizeof(int));
    int* b = (int*)calloc(n + 1, sizeof(int));
    int* vals = (int*)malloc((n + 1) * sizeof(int));
    int* rk = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < n; i++) {
        a[i + 1] = a[i] + x[i] - P;
        b[i + 1] = b[i] + y[i] - Q;
    }
    for (int i = 0; i <= n; i++) vals[i] = b[i];
    qsort(vals, n + 1, sizeof(int), by_value);
    int top = 0;
    for (int i = 0; i <= n; i++)
        if (i == 0 || vals[i] != vals[i - 1]) vals[top++] = vals[i];
    for (int i = 0; i <= n; i++) {
        int lo = 0, hi = top - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (vals[mid] < b[i]) lo = mid + 1;
            else hi = mid;
        }
        rk[i] = lo + 1;
    }
    int m = 2 * (n - K + 1);
    int* key = (int*)malloc(m * sizeof(int));
    int* spot = (int*)malloc(m * sizeof(int));
    int* tree = (int*)calloc(top + 1, sizeof(int));
    int* order = (int*)malloc(m * sizeof(int));
    int* merged = (int*)malloc(m * sizeof(int));
    int* used = (int*)malloc(m * sizeof(int));
    for (int r = K; r <= n; r++) {
        int at = 2 * (r - K);
        key[at] = 2 * a[r - K];
        spot[at] = rk[r - K];
        key[at + 1] = 2 * a[r] + 1;
        spot[at + 1] = rk[r];
    }
    for (int i = 0; i < m; i++) order[i] = i;
    long long total = 0;
    for (int width = 1; width < m; width *= 2) {
        for (int lo = 0; lo + width < m; lo += 2 * width) {
            int mid = lo + width, hi = lo + 2 * width < m ? lo + 2 * width : m;
            int i = lo, out = lo, usedCount = 0;
            for (int q = mid; q < hi; q++) {
                int j = order[q];
                while (i < mid && key[order[i]] < key[j]) {
                    int t = order[i++];
                    merged[out++] = t;
                    if (key[t] & 1) continue;
                    used[usedCount++] = spot[t];
                    for (int k = spot[t]; k <= top; k += k & -k) tree[k]++;
                }
                merged[out++] = j;
                if (!(key[j] & 1)) continue;
                long long s = 0;
                for (int k = spot[j]; k > 0; k &= k - 1) s += tree[k];
                total += s;
            }
            for (int c = 0; c < usedCount; c++)
                for (int k = used[c]; k <= top && tree[k]; k += k & -k) tree[k] = 0;
            while (i < mid) merged[out++] = order[i++];
            for (int t = lo; t < hi; t++) order[t] = merged[t];
        }
    }
    free(a);
    free(b);
    free(vals);
    free(rk);
    free(key);
    free(spot);
    free(tree);
    free(order);
    free(merged);
    free(used);
    return total;
}

int main(void) {
    int n, K, P, Q;
    if (scanf("%d %d %d %d", &n, &K, &P, &Q) != 4) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    int* y = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &x[i], &y[i]);
    printf("%lld\n", count_bundles(n, x, y, K, P, Q));
    free(x);
    free(y);
    return 0;
}
