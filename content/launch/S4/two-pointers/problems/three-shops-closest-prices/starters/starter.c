#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m, p;
    if (scanf("%d %d %d", &n, &m, &p) != 3) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    long long *b = malloc(sizeof(long long) * (size_t)m);
    long long *c = malloc(sizeof(long long) * (size_t)p);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int i = 0; i < m; i++) scanf("%lld", &b[i]);
    for (int i = 0; i < p; i++) scanf("%lld", &c[i]);
    long long best = 0, x = 0, y = 0, z = 0;   /* TODO: the smallest gap and the chosen prices */
    printf("%lld\n%lld %lld %lld\n", best, x, y, z);
    free(a);
    free(b);
    free(c);
    return 0;
}
