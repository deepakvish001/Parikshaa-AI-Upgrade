#include <stdio.h>
#include <stdlib.h>

long long solve(int n, long long T, const long long *a) {
    /* TODO: return the number of triples i < j < k with a[i] + a[j] + a[k] == T. */
    return 0;
}

int main(void) {
    int n;
    long long T;
    if (scanf("%d %lld", &n, &T) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", solve(n, T, a));
    free(a);
    return 0;
}
