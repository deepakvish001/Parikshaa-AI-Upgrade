#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *days = malloc(sizeof(long long) * (size_t)n);   /* present days, as written */
    for (int i = 0; i < n; i++) scanf("%lld", &days[i]);
    long long ans = 0;
    /* TODO: the longest run of consecutive present days with at most k certificates */
    printf("%lld\n", ans);
    free(days);
    return 0;
}
