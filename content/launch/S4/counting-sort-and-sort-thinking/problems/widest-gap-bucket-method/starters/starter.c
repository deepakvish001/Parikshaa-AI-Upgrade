#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);   /* the seed weights */
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long best = 0;
    /* TODO: the widest gap between neighbouring weights in sorted order */
    printf("%lld\n", best);
    free(a);
    return 0;
}
