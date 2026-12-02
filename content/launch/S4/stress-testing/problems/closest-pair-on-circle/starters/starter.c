#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long L;
    if (scanf("%d %lld", &n, &L) != 2) return 0;
    long long *p = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &p[i]);
    long long ans = 0;
    /* TODO: the smallest distance between 2 different lamps along the loop */
    printf("%lld\n", ans);
    free(p);
    return 0;
}
