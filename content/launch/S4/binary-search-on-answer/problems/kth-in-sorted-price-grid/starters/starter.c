#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *s = malloc(sizeof(long long) * (size_t)n);   /* base price of row i */
    long long *d = malloc(sizeof(long long) * (size_t)n);   /* price of 1 extra night in row i */
    for (int i = 0; i < n; i++) scanf("%lld %lld", &s[i], &d[i]);
    /* TODO: print the k-th smallest of the n * n prices s[i] + j * d[i] (j = 0 .. n - 1) */
    printf("0\n");
    free(s);
    free(d);
    return 0;
}
