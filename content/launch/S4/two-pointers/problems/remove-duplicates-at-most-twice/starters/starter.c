#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *c = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &c[i]);
    int w = 0;
    /* TODO: keep each card number at most 2 times, in place, in order; w = entries kept */
    printf("%d\n", w);
    for (int i = 0; i < w; i++) printf(i ? " %lld" : "%lld", c[i]);
    printf("\n");
    free(c);
    return 0;
}
