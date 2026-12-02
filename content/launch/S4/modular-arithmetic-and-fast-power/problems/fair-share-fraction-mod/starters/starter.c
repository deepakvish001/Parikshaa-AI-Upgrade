#include <stdio.h>
#include <stdlib.h>

static const long long MOD = 1000000007LL;

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)(n + 1));   /* a[1..n] */
    for (int i = 1; i <= n; i++) scanf("%lld", &a[i]);
    /* TODO: prepare what you need from a here */
    while (q--) {
        int l, r;
        scanf("%d %d", &l, &r);
        long long ans = 0;   /* TODO: the share of the farmers l..r, mod MOD */
        printf("%lld\n", ans);
    }
    free(a);
    return 0;
}
