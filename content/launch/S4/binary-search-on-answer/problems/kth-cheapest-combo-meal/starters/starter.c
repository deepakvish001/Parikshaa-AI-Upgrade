#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m;
    long long k;
    if (scanf("%d %d %lld", &n, &m, &k) != 3) return 0;
    long long *p = malloc(sizeof(long long) * (size_t)n), *d = malloc(sizeof(long long) * (size_t)m);
    for (int i = 0; i < n; i++) scanf("%lld", &p[i]);
    for (int j = 0; j < m; j++) scanf("%lld", &d[j]);
    /* TODO: print the price of the k-th cheapest combo and how many combos cost exactly that */
    printf("0 0\n");
    free(p);
    free(d);
    return 0;
}
