#include <stdio.h>

static const long long MOD = 1000000007LL;

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    /* TODO: prepare what you need before the queries */
    while (q--) {
        int n, r;
        scanf("%d %d", &n, &r);
        long long ans = 0;   /* TODO: C(n, r) mod MOD */
        printf("%lld\n", ans);
    }
    return 0;
}
