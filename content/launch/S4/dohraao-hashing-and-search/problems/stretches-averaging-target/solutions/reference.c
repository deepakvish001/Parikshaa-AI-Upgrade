#include <stdio.h>
#include <stdlib.h>

/* C has no hash map, so we sort the running totals instead: equal totals end up next to each
   other, and a group of c equal totals gives c * (c - 1) / 2 stretches. */
static int cmp_ll(const void *x, const void *y) {
    long long a = *(const long long *)x, b = *(const long long *)y;
    return (a > b) - (a < b);
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *pre = malloc(sizeof(long long) * (size_t)(n + 1));
    pre[0] = 0;
    for (int i = 1; i <= n; i++) {
        long long v;
        scanf("%lld", &v);
        pre[i] = pre[i - 1] + (v - k);
    }
    qsort(pre, (size_t)(n + 1), sizeof(long long), cmp_ll);
    long long ans = 0;
    int i = 0;
    while (i <= n) {
        int j = i;
        while (j <= n && pre[j] == pre[i]) j++;
        long long c = j - i;
        ans += c * (c - 1) / 2;
        i = j;
    }
    printf("%lld\n", ans);
    free(pre);
    return 0;
}
