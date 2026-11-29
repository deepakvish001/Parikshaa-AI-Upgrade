#include <stdio.h>
#include <stdlib.h>

/* Compare with < and >, never by subtracting: x - y could overflow an int. */
static int cmp(const void *p, const void *q) {
    long long x = *(const long long *)p, y = *(const long long *)q;
    return (x > y) - (x < y);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) {
        if (scanf("%lld", &a[i]) != 1) return 0;
    }
    qsort(a, n, sizeof(long long), cmp);
    long long best = a[1] - a[0];
    for (int i = 1; i + 1 < n; i++) {
        if (a[i + 1] - a[i] < best) best = a[i + 1] - a[i];
    }
    printf("%lld\n", best);
    free(a);
    return 0;
}
