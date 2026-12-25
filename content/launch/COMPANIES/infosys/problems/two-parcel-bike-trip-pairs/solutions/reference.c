#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    long long p = *(const long long*)x, q = *(const long long*)y;
    return (p > q) - (p < q);
}

/* Returns the number of pairs with sum at most cap and difference at least gap. */
long long load_pairs(long long* a, int n, long long cap, long long gap) {
    qsort(a, n, sizeof(long long), by_value);
    int lo = 0, hi = n;
    long long pairs = 0;
    for (int i = 0; i < n; i++) {
        while (lo < n && a[lo] < a[i] + gap) lo++;
        while (hi > 0 && a[hi - 1] > cap - a[i]) hi--;
        int start = lo > i + 1 ? lo : i + 1;
        if (hi > start) pairs += hi - start;
    }
    return pairs;
}

int main(void) {
    int n;
    long long cap, gap;
    if (scanf("%d %lld %lld", &n, &cap, &gap) != 3) return 0;
    long long* w = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &w[i]);
    printf("%lld\n", load_pairs(w, n, cap, gap));
    free(w);
    return 0;
}
