#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int *c = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    long long total = 0;
    /* TODO: count the blocks in which no colour appears more than k times */
    printf("%lld\n", total);
    free(c);
    return 0;
}
