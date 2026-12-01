#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *x = malloc(sizeof(long long) * (size_t)n), *y = malloc(sizeof(long long) * (size_t)n);   /* the posts */
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &y[i]);
    /* TODO: count the different wire directions over all pairs of posts */
    long long count = 0;
    printf("%lld\n", count);
    free(x);
    free(y);
    return 0;
}
