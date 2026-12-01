#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *s = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &s[i]);
    long long ans = 0;
    /* TODO: the largest possible sweetness of the least sweet of the k + 1 parts */
    printf("%lld\n", ans);
    free(s);
    return 0;
}
