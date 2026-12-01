#include <stdio.h>
#include <stdlib.h>

static int cmp_ll(const void *p, const void *r) {
    long long x = *(const long long *)p, y = *(const long long *)r;
    return (x > y) - (x < y);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    qsort(a, (size_t)n, sizeof(long long), cmp_ll);   /* smallest first */
    long long need = 0, moves = 0;
    for (int i = 0; i < n; i++) {
        long long target = a[i] > need ? a[i] : need;
        moves += target - a[i];
        need = target + 1;
    }
    printf("%lld\n", moves);
    free(a);
    return 0;
}
