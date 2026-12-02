#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int m, q;
    if (scanf("%d %d", &m, &q) != 2) return 0;
    long long *d = malloc(sizeof(long long) * (size_t)m);   /* the day each mistake was logged */
    for (int i = 0; i < m; i++) scanf("%lld", &d[i]);
    /* TODO: prepare what you need from d here */
    while (q--) {
        long long l, r;
        scanf("%lld %lld", &l, &r);
        long long ans = 0;   /* TODO: how many reviews fall on days l..r */
        printf("%lld\n", ans);
    }
    free(d);
    return 0;
}
