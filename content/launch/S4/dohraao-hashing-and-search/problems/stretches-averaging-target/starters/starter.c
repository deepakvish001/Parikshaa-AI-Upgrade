#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long ans = 0;
    /* TODO: count the stretches of trips whose average is exactly k */
    printf("%lld\n", ans);
    free(a);
    return 0;
}
