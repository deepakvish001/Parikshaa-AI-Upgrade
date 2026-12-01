#include <stdio.h>
#include <stdlib.h>

int main(void) {
    long long n, m, k;
    if (scanf("%lld %lld %lld", &n, &m, &k) != 3) return 0;
    long long *b = malloc(sizeof(long long) * (size_t)n);
    for (long long i = 0; i < n; i++) scanf("%lld", &b[i]);
    /* TODO: the smallest day on which m garlands of k neighbouring flowers can be made, or -1 */
    long long ans = 0;
    printf("%lld\n", ans);
    free(b);
    return 0;
}
