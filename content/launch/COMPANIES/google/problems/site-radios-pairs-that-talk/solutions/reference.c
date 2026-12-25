#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int by_value(const void* a, const void* b) {
    long long u = *(const long long*)a, v = *(const long long*)b;
    return u < v ? -1 : u > v;
}

long long count_pairs(int n, int d, const int* x, const int* r) {
    long long* keys = malloc(sizeof(long long) * n);
    long long* ends = malloc(sizeof(long long) * n);
    int* order = malloc(sizeof(int) * n);
    int* pos = malloc(sizeof(int) * n);
    int* tree = calloc(n + 1, sizeof(int));
    for (int i = 0; i < n; i++) keys[i] = (long long)x[i] * 1000000 + i;
    qsort(keys, n, sizeof(long long), by_value);
    int size = 0;
    for (int k = 0; k < n; k++) {
        order[k] = (int)(keys[k] % 1000000);
        pos[k] = x[order[k]];
        if (r[order[k]] >= d) ends[size++] = (long long)(pos[k] + r[order[k]]) * 1000000 + k;
    }
    qsort(ends, size, sizeof(long long), by_value);
    long long total = 0;
    int added = 0, gone = 0;
    for (int at = 0; at < n; at++) {
        int j = order[at], here = x[j];
        while (added < n && pos[added] <= here - d) {
            if (r[order[added]] >= d)
                for (int k = added + 1; k <= n; k += k & -k) tree[k]++;
            added++;
        }
        while (gone < size && ends[gone] / 1000000 < here) {
            for (int k = (int)(ends[gone] % 1000000) + 1; k <= n; k += k & -k) tree[k]--;
            gone++;
        }
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (pos[mid] < here - r[j]) lo = mid + 1;
            else hi = mid;
        }
        if (lo < added) {
            for (int k = added; k; k &= k - 1) total += tree[k];
            for (int k = lo; k; k &= k - 1) total -= tree[k];
        }
    }
    free(keys); free(ends); free(order); free(pos); free(tree);
    return total;
}

int main(void) {
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    int* x = malloc(sizeof(int) * n);
    int* r = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) if (scanf("%d %d", &x[i], &r[i]) != 2) return 0;
    printf("%lld\n", count_pairs(n, d, x, r));
    free(x); free(r);
    return 0;
}
