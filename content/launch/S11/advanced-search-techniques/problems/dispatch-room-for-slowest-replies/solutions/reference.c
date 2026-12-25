#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int down(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x < y) - (x > y);
}
static long long score_at(long long x, int n, int k, const int* p, const int* w, const int* c, long long* t) {
    for (int i = 0; i < n; i++) t[i] = (long long)w[i] * llabs(x - p[i]) + c[i];
    qsort(t, n, sizeof(long long), down);
    long long sum = 0;
    for (int i = 0; i < k; i++) sum += t[i];
    return sum;
}

/* Returns the smallest best x and writes its score. */
long long best_dispatch(int n, int k, const int* p, const int* w, const int* c, long long* score) {
    long long* t = (long long*)malloc(n * sizeof(long long));
    long long lo = p[0], hi = p[0];
    for (int i = 0; i < n; i++) {
        if (p[i] < lo) lo = p[i];
        if (p[i] > hi) hi = p[i];
    }
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        if (score_at(mid, n, k, p, w, c, t) <= score_at(mid + 1, n, k, p, w, c, t)) hi = mid;
        else lo = mid + 1;
    }
    *score = score_at(lo, n, k, p, w, c, t);
    free(t);
    return lo;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* p = (int*)malloc(n * sizeof(int));
    int* w = (int*)malloc(n * sizeof(int));
    int* c = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &p[i], &w[i], &c[i]);
    long long s;
    long long x = best_dispatch(n, k, p, w, c, &s);
    printf("%lld %lld\n", x, s);
    return 0;
}
