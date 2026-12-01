#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long total = 0;
    /* TODO: the sum of a[i] ^ a[j] over all pairs i < j */
    printf("%lld\n", total);
    free(a);
    return 0;
}
