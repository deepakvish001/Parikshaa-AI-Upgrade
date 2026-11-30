#include <stdio.h>
#include <stdlib.h>

static long long a[64], pre[65];
static int n;

static int cmp_ll(const void *x, const void *y) {
    long long p = *(const long long *)x, q = *(const long long *)y;
    return (p > q) - (p < q);
}

/* a is sorted (weakest first) and pre[i] = a[0] + ... + a[i - 1]. Counts the ways to pick
   `need` more players from a[start..] so that total + their skills lands in [low, high]. */
long long count_teams(int start, int need, long long total, long long low, long long high) {
    if (need == 0) return (low <= total && total <= high) ? 1 : 0;
    if (n - start < need) return 0;
    if (total + pre[n] - pre[n - need] < low) return 0; /* even the strongest left are too weak */
    long long count = 0;
    for (int i = start; i <= n - need; i++) {
        if (total + pre[i + need] - pre[i] > high) break; /* even the cheapest left are too strong */
        count += count_teams(i + 1, need - 1, total + a[i], low, high);
    }
    return count;
}

int main(void) {
    int k;
    long long low, high;
    if (scanf("%d %d %lld %lld", &n, &k, &low, &high) != 4) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    qsort(a, n, sizeof(long long), cmp_ll);
    pre[0] = 0;
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + a[i];
    printf("%lld\n", count_teams(0, k, 0, low, high));
    return 0;
}
