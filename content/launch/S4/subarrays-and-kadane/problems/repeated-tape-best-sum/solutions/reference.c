#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *v = malloc(sizeof(long long) * (size_t)n);
    long long total = 0;   /* the value of 1 full copy of the pattern */
    for (int i = 0; i < n; i++) {
        scanf("%lld", &v[i]);
        total += v[i];
    }
    /* Kadane on 1 copy when k = 1, else on 2 copies in a row */
    int cells = (k == 1) ? n : 2 * n;
    long long cur = 0, best2 = LLONG_MIN;
    for (int i = 0; i < cells; i++) {
        long long x = v[i % n];
        cur = (cur > 0) ? cur + x : x;
        if (cur > best2) best2 = cur;
    }
    long long ans = best2;
    if (k >= 2 && total > 0) ans = best2 + (k - 2) * total;
    printf("%lld\n", ans);
    free(v);
    return 0;
}
