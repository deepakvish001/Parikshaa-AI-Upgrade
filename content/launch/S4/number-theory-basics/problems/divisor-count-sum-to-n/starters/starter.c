#include <stdio.h>

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long n;
        scanf("%lld", &n);
        long long ans = 0;   /* TODO: d(1) + d(2) + ... + d(n) */
        printf("%lld\n", ans);
    }
    return 0;
}
