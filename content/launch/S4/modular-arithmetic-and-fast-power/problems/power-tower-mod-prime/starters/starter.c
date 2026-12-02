#include <stdio.h>

static const long long MOD = 1000000007LL;

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long a, b, c;
        scanf("%lld %lld %lld", &a, &b, &c);
        long long ans = 0;   /* TODO: a^(b^c) mod MOD */
        printf("%lld\n", ans);
    }
    return 0;
}
