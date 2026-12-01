#include <stdio.h>

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long n, a, b;
        scanf("%lld %lld %lld", &n, &a, &b);
        long long ans = 0;
        /* TODO: the n-th positive integer divisible by a or by b */
        printf("%lld\n", ans);
    }
    return 0;
}
