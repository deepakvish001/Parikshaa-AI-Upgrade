#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long x;
    if (scanf("%d %lld", &n, &x) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);   /* a[0..n-1], the codes of bulbs 1..n */
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long ans = 0;
    /* TODO: count the stretches whose XOR is x */
    printf("%lld\n", ans);
    free(a);
    return 0;
}
