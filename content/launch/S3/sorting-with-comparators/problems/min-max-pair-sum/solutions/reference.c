#include <stdio.h>
#include <stdlib.h>

/* qsort compare: small to big, without a subtraction that could overflow. */
static int cmp_int(const void *pa, const void *pb) {
    int x = *(const int *)pa, y = *(const int *)pb;
    return (x > y) - (x < y);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * (size_t)(2 * n));
    for (int i = 0; i < 2 * n; i++)
        if (scanf("%d", &a[i]) != 1) return 0;
    qsort(a, (size_t)(2 * n), sizeof(int), cmp_int);
    long long best = 0;
    for (int i = 0; i < n; i++) {
        long long s = (long long)a[i] + a[2 * n - 1 - i];
        if (s > best) best = s;
    }
    printf("%lld\n", best);
    free(a);
    return 0;
}
