#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);   /* a[0..n-1] */
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long best = 0;   /* TODO: the largest score a[l] - a[l+1] + a[l+2] - ... of a block l..r */
    printf("%lld\n", best);
    free(a);
    return 0;
}
