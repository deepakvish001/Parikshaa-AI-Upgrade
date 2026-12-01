#include <stdio.h>
#include <stdlib.h>

/* C has no built-in map, so we sort the keys: equal tiles end up side by side. */
static int cmp(const void *x, const void *y) {
    long long a = *(const long long *)x, b = *(const long long *)y;
    return (a > b) - (a < b);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *key = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) {
        long long a, b;
        scanf("%lld %lld", &a, &b);
        long long lo = a < b ? a : b, hi = a < b ? b : a;   /* turn the tile */
        key[i] = lo * 1000000001LL + hi;
    }
    qsort(key, (size_t)n, sizeof(long long), cmp);
    long long pairs = 0;
    int i = 0;
    while (i < n) {
        int j = i;
        while (j < n && key[j] == key[i]) j++;
        long long f = j - i;            /* f tiles show the same 2 numbers */
        pairs += f * (f - 1) / 2;
        i = j;
    }
    printf("%lld\n", pairs);
    free(key);
    return 0;
}
