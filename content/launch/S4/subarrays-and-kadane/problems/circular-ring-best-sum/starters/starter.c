#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *v = malloc(sizeof(long long) * (size_t)n);   /* v[0..n-1]: shop n is next to shop 1 */
    for (int i = 0; i < n; i++) scanf("%lld", &v[i]);
    long long ans = 0;
    /* TODO: the best total of a block of consecutive shops around the ring */
    printf("%lld\n", ans);
    free(v);
    return 0;
}
