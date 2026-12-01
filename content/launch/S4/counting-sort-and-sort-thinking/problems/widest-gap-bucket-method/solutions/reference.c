#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    long long lo = 0, hi = 0;
    for (int i = 0; i < n; i++) {
        scanf("%lld", &a[i]);
        if (i == 0 || a[i] < lo) lo = a[i];
        if (i == 0 || a[i] > hi) hi = a[i];
    }
    if (n == 1 || lo == hi) {
        printf("0\n");
        free(a);
        return 0;
    }
    /* n buckets: value v goes to bucket (v - lo) * (n - 1) / (hi - lo), computed in 64 bits */
    int *cnt = calloc((size_t)n, sizeof(int));
    long long *bmin = malloc(sizeof(long long) * (size_t)n);
    long long *bmax = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) {
        long long v = a[i];
        int b = (int)((v - lo) * (n - 1) / (hi - lo));
        if (cnt[b] == 0) {
            bmin[b] = v;
            bmax[b] = v;
        } else {
            if (v < bmin[b]) bmin[b] = v;
            if (v > bmax[b]) bmax[b] = v;
        }
        cnt[b]++;
    }
    long long best = 0, prev = bmax[0];
    for (int b = 1; b < n; b++) {
        if (cnt[b] == 0) continue;
        if (bmin[b] - prev > best) best = bmin[b] - prev;
        prev = bmax[b];
    }
    printf("%lld\n", best);
    free(a);
    free(cnt);
    free(bmin);
    free(bmax);
    return 0;
}
