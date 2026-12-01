#include <stdio.h>
#include <stdlib.h>

static long long max2(long long x, long long y) { return x > y ? x : y; }

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    long long *fwd = malloc(sizeof(long long) * (size_t)n);
    long long *bwd = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    /* fwd[i]: best block ending at i; bwd[i]: best block starting at i; nothing dropped */
    fwd[0] = a[0];
    long long best = a[0];
    for (int i = 1; i < n; i++) {
        fwd[i] = max2(a[i], fwd[i - 1] + a[i]);
        best = max2(best, fwd[i]);
    }
    bwd[n - 1] = a[n - 1];
    for (int i = n - 2; i >= 0; i--) bwd[i] = max2(a[i], bwd[i + 1] + a[i]);
    for (int i = 1; i + 1 < n; i++) best = max2(best, fwd[i - 1] + bwd[i + 1]);
    printf("%lld\n", best);
    free(a);
    free(fwd);
    free(bwd);
    return 0;
}
