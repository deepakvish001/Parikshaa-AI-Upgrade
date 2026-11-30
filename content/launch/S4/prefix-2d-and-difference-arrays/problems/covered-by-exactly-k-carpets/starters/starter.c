#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m, k, t;
    if (scanf("%d %d %d %d", &n, &m, &k, &t) != 4) return 0;
    for (int s = 0; s < k; s++) {
        int r1, c1, r2, c2;
        scanf("%d %d %d %d", &r1, &c1, &r2, &c2);
        /* TODO: record this sheet */
    }
    long long exact = 0;     /* TODO: cells under exactly t sheets */
    long long covered = 0;   /* TODO: cells under at least 1 sheet */
    printf("%lld %lld\n", exact, covered);
    return 0;
}
