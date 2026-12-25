#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

static int below(const long long* a, int n, long long v) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < v) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* Returns the number of pairs from different lanes whose sum is a multiple of k. */
long long count_pairs(int n, int k, const int* qty, const int* lane) {
    long long* every = (long long*)malloc(n * sizeof(long long));
    long long* own = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) {
        every[i] = qty[i] % k;
        own[i] = (long long)lane[i] * 2000000000LL + qty[i] % k;
    }
    qsort(every, n, sizeof(long long), by_value);
    qsort(own, n, sizeof(long long), by_value);
    long long twice = 0;
    for (int i = 0; i < n; i++) {
        long long want = (k - qty[i] % k) % k;
        long long key = (long long)lane[i] * 2000000000LL + want;
        twice += below(every, n, want + 1) - below(every, n, want);
        twice -= below(own, n, key + 1) - below(own, n, key);
    }
    free(every);
    free(own);
    return twice / 2;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* qty = (int*)malloc(n * sizeof(int));
    int* lane = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &qty[i], &lane[i]);
    printf("%lld\n", count_pairs(n, k, qty, lane));
    free(qty);
    free(lane);
    return 0;
}
