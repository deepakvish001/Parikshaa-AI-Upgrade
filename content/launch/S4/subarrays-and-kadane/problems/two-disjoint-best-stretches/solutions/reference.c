#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

static long long max2(long long x, long long y) { return x > y ? x : y; }

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    long long *right = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    /* right[i] = the best block inside days i..n-1 */
    long long run = 0;
    for (int i = n - 1; i >= 0; i--) {
        run = a[i] + max2(run, 0);
        right[i] = (i == n - 1) ? run : max2(right[i + 1], run);
    }
    long long cur = 0, left_best = LLONG_MIN, ans = LLONG_MIN;
    for (int i = 0; i + 1 < n; i++) {
        cur = a[i] + max2(cur, 0);
        left_best = max2(left_best, cur);
        ans = max2(ans, left_best + right[i + 1]);
    }
    printf("%lld\n", ans);
    free(a);
    free(right);
    return 0;
}
