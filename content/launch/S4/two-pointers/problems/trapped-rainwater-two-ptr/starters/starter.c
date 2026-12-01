#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *h = malloc(sizeof(long long) * (size_t)n);   /* h[0..n-1]: column 1 is h[0] */
    for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    long long water = 0;
    /* TODO: add up the water that stands above every column */
    printf("%lld\n", water);
    free(h);
    return 0;
}
