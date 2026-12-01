#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)(n + 1));   /* a[1..n] */
    for (int i = 1; i <= n; i++) scanf("%lld", &a[i]);
    /* TODO: find the stretch with total k that ends first (the shortest one for that end)
       and print "l r", or -1 if there is none */
    printf("-1\n");
    free(a);
    return 0;
}
