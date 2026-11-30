#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m, k, q;
    if (scanf("%d %d %d %d", &n, &m, &k, &q) != 4) return 0;
    /* TODO: prepare what you need for the throws here */
    for (int t = 0; t < k; t++) {
        int r1, c1, r2, c2;
        long long v;
        scanf("%d %d %d %d %lld", &r1, &c1, &r2, &c2, &v);
        /* TODO: record the throw */
    }
    /* TODO: build what the questions need */
    for (int t = 0; t < q; t++) {
        int r1, c1, r2, c2;
        scanf("%d %d %d %d", &r1, &c1, &r2, &c2);
        long long ans = 0;   /* TODO: the paint on rows r1..r2, columns c1..c2 */
        printf("%lld\n", ans);
    }
    return 0;
}
