#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long *p = malloc(sizeof(long long) * (size_t)n);   /* p[0..n-1]: day d is p[d - 1] */
    for (int i = 0; i < n; i++) scanf("%lld", &p[i]);
    long long ans = 0;
    /* TODO: the best total of at least k days in a row */
    printf("%lld\n", ans);
    free(p);
    return 0;
}
