#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)(n + 1));   /* a[1..n] */
    for (int i = 1; i <= n; i++) scanf("%lld", &a[i]);
    long long best = 0;
    /* TODO: the length of the longest stretch whose total is a multiple of k */
    printf("%lld\n", best);
    free(a);
    return 0;
}
