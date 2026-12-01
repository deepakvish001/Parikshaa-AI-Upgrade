#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, c;
    if (scanf("%d %d", &n, &c) != 2) return 0;
    long long *x = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &x[i]);
    /* TODO: the largest smallest distance between two of the c cows */
    long long ans = 0;
    printf("%lld\n", ans);
    free(x);
    return 0;
}
