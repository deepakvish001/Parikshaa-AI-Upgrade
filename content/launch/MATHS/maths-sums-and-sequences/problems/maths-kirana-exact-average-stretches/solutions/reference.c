#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int compare_totals(const void* x, const void* y) {
    long long u = *(const long long*)x, v = *(const long long*)y;
    return (u > v) - (u < v);
}

/* Return how many stretches of a have average exactly p/q. */
long long count_stretches(long long p, long long q, const int* a, int n) {
    long long* key = (long long*)malloc((n + 1) * sizeof(long long));
    key[0] = 0;
    for (int i = 0; i < n; i++) key[i + 1] = key[i] + q * a[i] - p;
    qsort(key, n + 1, sizeof(long long), compare_totals);
    long long found = 0, same = 0;
    for (int i = 1; i <= n; i++) {
        same = key[i] == key[i - 1] ? same + 1 : 0;
        found += same;
    }
    free(key);
    return found;
}

int main(void) {
    int n;
    long long p, q;
    if (scanf("%d %lld %lld", &n, &p, &q) != 3) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_stretches(p, q, a, n));
    free(a);
    return 0;
}
