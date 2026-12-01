#include <stdio.h>
#include <stdlib.h>

long long solve(int n, const long long *a) {
    /* TODO: return the largest a[i] + a[j] (i != j) among pairs with equal digit sums,
       or -1 if there is no such pair. */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", solve(n, a));
    free(a);
    return 0;
}
