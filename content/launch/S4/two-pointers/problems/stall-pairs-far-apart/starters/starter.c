#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long d;
    if (scanf("%d %lld", &n, &d) != 2) return 0;
    long long *x = malloc(sizeof(long long) * (size_t)n);
    for (int t = 0; t < n; t++) scanf("%lld", &x[t]);
    int pairs = 0;
    /* TODO: the largest number of disjoint pairs whose positions differ by at least d */
    printf("%d\n", pairs);
    free(x);
    return 0;
}
