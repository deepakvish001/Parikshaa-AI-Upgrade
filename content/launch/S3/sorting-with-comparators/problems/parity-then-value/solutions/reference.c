#include <stdio.h>
#include <stdlib.h>

/* qsort compare: evens before odds, evens small first, odds big first. x % 2 can be -1. */
static int cmp(const void *pa, const void *pb) {
    long long x = *(const long long *)pa, y = *(const long long *)pb;
    int ox = x % 2 != 0, oy = y % 2 != 0;
    if (ox != oy) return ox ? 1 : -1;
    if (x == y) return 0;
    if (!ox) return x < y ? -1 : 1;
    return x > y ? -1 : 1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *v = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++)
        if (scanf("%lld", &v[i]) != 1) return 0;
    qsort(v, (size_t)n, sizeof(long long), cmp);
    char *out = malloc((size_t)n * 13 + 2);
    size_t len = 0;
    for (int i = 0; i < n; i++) len += (size_t)sprintf(out + len, i ? " %lld" : "%lld", v[i]);
    out[len++] = '\n';
    fwrite(out, 1, len, stdout);
    free(out);
    free(v);
    return 0;
}
