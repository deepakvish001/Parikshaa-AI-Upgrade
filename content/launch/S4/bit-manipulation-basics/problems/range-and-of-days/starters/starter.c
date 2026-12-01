#include <stdio.h>

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long l, r;
        scanf("%lld %lld", &l, &r);
        long long ans = 0;   /* TODO: the AND of every day number from l to r */
        printf("%lld\n", ans);
    }
    return 0;
}
