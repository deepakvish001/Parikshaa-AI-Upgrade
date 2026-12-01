#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *p = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &p[i]);
    long long ans = 0;
    /* TODO: the smallest possible longest gap with at most k new poles */
    printf("%lld\n", ans);
    free(p);
    return 0;
}
