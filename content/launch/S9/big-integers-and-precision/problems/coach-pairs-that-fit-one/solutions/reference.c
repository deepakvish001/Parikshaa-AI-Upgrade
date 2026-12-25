#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long top, bottom;
} Coach;

static int by_fraction(const void* x, const void* y) {
    const Coach* a = (const Coach*)x;
    const Coach* b = (const Coach*)y;
    __int128 left = (__int128)a->top * b->bottom, right = (__int128)b->top * a->bottom;
    return left < right ? -1 : left > right;
}

/* Return the number of pairs whose fractions a[i]/b[i] add up to at most 1. */
long long count_pairs(int n, const long long* a, const long long* b) {
    Coach* coach = (Coach*)malloc(n * sizeof(Coach));
    for (int i = 0; i < n; i++) {
        coach[i].top = a[i];
        coach[i].bottom = b[i];
    }
    qsort(coach, n, sizeof(Coach), by_fraction);
    int low = 0, high = n - 1;
    long long total = 0;
    while (low < high) {
        if ((__int128)coach[low].top * coach[high].bottom <=
            (__int128)(coach[high].bottom - coach[high].top) * coach[low].bottom) {
            total += high - low;
            low++;
        } else {
            high--;
        }
    }
    free(coach);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    long long* b = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &a[i], &b[i]);
    printf("%lld\n", count_pairs(n, a, b));
    free(a);
    free(b);
    return 0;
}
