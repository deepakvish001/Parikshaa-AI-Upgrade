#include <stdio.h>

int main(void) {
    /* TODO: anything you want to prepare once, before the questions */
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long n, m;
        scanf("%lld %lld", &n, &m);
        long long ans = 0;   /* TODO: the largest k such that m^k divides n! */
        printf("%lld\n", ans);
    }
    return 0;
}
