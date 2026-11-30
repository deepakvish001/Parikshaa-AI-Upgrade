#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *v = malloc(sizeof(long long) * (size_t)n);   /* the pattern, v[0..n-1] */
    for (int i = 0; i < n; i++) scanf("%lld", &v[i]);
    long long ans = 0;
    /* TODO: the largest total of a piece of the roll (k copies of v, at least 1 strip) */
    printf("%lld\n", ans);
    free(v);
    return 0;
}
