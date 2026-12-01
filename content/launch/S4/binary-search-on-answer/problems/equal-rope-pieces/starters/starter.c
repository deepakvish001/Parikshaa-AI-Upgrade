#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *L = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &L[i]);
    long long ans = 0;
    /* TODO: the largest whole length x that gives at least k pieces (0 if none) */
    printf("%lld\n", ans);
    free(L);
    return 0;
}
