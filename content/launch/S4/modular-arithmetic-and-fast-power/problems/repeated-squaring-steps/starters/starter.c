#include <stdio.h>

#define MOD 1000000007LL

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long x, k;
        scanf("%lld %lld", &x, &k);
        long long ans = 0;   /* TODO: the side after k rounds, starting from side x */
        printf("%lld\n", ans);
    }
    return 0;
}
