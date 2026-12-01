#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *h = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    long long ans = 0;
    /* TODO: count the pairs i < j with |h[i] - h[j]| = k */
    printf("%lld\n", ans);
    free(h);
    return 0;
}
