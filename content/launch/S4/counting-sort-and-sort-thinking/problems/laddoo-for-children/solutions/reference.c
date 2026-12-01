#include <stdio.h>
#include <stdlib.h>

static int cmp_ll(const void *p, const void *r) {
    long long x = *(const long long *)p, y = *(const long long *)r;
    return (x > y) - (x < y);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long *h = malloc(sizeof(long long) * (size_t)n);
    long long *s = malloc(sizeof(long long) * (size_t)m);
    for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    for (int j = 0; j < m; j++) scanf("%lld", &s[j]);
    qsort(h, (size_t)n, sizeof(long long), cmp_ll);
    qsort(s, (size_t)m, sizeof(long long), cmp_ll);
    int fed = 0;
    for (int j = 0; j < m; j++)
        if (fed < n && s[j] >= h[fed]) fed++;
    printf("%d\n", fed);
    free(h);
    free(s);
    return 0;
}
