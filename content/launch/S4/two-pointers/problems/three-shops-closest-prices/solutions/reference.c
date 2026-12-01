#include <stdio.h>
#include <stdlib.h>

static long long min3(long long x, long long y, long long z) {
    long long r = x < y ? x : y;
    return r < z ? r : z;
}

static long long max3(long long x, long long y, long long z) {
    long long r = x > y ? x : y;
    return r > z ? r : z;
}

int main(void) {
    int n, m, p;
    if (scanf("%d %d %d", &n, &m, &p) != 3) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    long long *b = malloc(sizeof(long long) * (size_t)m);
    long long *c = malloc(sizeof(long long) * (size_t)p);
    for (int x = 0; x < n; x++) scanf("%lld", &a[x]);
    for (int x = 0; x < m; x++) scanf("%lld", &b[x]);
    for (int x = 0; x < p; x++) scanf("%lld", &c[x]);
    int i = 0, j = 0, k = 0;
    long long best = -1, pa = 0, pb = 0, pc = 0;
    for (;;) {
        long long lo = min3(a[i], b[j], c[k]);
        long long gap = max3(a[i], b[j], c[k]) - lo;
        if (best < 0 || gap < best) {
            best = gap;
            pa = a[i];
            pb = b[j];
            pc = c[k];
        }
        if (a[i] == lo) {
            if (++i == n) break;
        } else if (b[j] == lo) {
            if (++j == m) break;
        } else {
            if (++k == p) break;
        }
    }
    printf("%lld\n%lld %lld %lld\n", best, pa, pb, pc);
    free(a);
    free(b);
    free(c);
    return 0;
}
