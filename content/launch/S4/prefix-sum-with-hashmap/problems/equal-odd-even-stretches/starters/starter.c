#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)(n + 1));   /* a[1..n] */
    for (int i = 1; i <= n; i++) scanf("%lld", &a[i]);
    long long ans = 0;
    /* TODO: count the stretches with as many odd readings as even readings */
    printf("%lld\n", ans);
    free(a);
    return 0;
}
