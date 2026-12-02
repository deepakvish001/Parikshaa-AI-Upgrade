#include <stdio.h>

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long d1, y1, d2, y2;
        int m1, m2;
        scanf("%lld %d %lld %lld %d %lld", &d1, &m1, &y1, &d2, &m2, &y2);
        long long ans = 0;   /* TODO: the number of days between the 2 dates */
        printf("%lld\n", ans);
    }
    return 0;
}
