#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *c = malloc(sizeof(long long) * (size_t)(n + 1));   /* c[1..n] */
    for (int i = 1; i <= n; i++) scanf("%lld", &c[i]);
    /* TODO: prepare what you need from c here */
    while (q--) {
        int l, r;
        scanf("%d %d", &l, &r);
        long long ans = 0;   /* TODO: the stock-days of the days l..r */
        printf("%lld\n", ans);
    }
    free(c);
    return 0;
}
