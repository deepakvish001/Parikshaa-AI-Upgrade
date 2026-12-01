#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)(2 * n));   /* cost to centre A */
    long long *b = malloc(sizeof(long long) * (size_t)(2 * n));   /* cost to centre B */
    for (int i = 0; i < 2 * n; i++) scanf("%lld %lld", &a[i], &b[i]);
    long long total = 0;
    /* TODO: send exactly n students to each centre with the least total cost */
    printf("%lld\n", total);
    free(a);
    free(b);
    return 0;
}
