#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_key(const void* x, const void* y) {
    long long u = *(const long long*)x, v = *(const long long*)y;
    return (u > v) - (u < v);
}

static int first_at_least(const long long* v, int n, long long key) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (v[mid] < key) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* Return the number of pairs that follow both rules. */
long long count_room_pairs(int k, int m, const int* a, int n) {
    long long* key = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) key[i] = (long long)(a[i] % k) * 1000000007LL + a[i] % m;
    qsort(key, n, sizeof(long long), by_key);
    long long ordered = 0;
    for (int i = 0; i < n; i++) {
        long long want = (long long)((k - a[i] % k) % k) * 1000000007LL + a[i] % m;
        long long own = (long long)(a[i] % k) * 1000000007LL + a[i] % m;
        ordered += first_at_least(key, n, want + 1) - first_at_least(key, n, want);
        if (want == own) ordered--;
    }
    free(key);
    return ordered / 2;
}

int main(void) {
    int n, k, m;
    if (scanf("%d %d %d", &n, &k, &m) != 3) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_room_pairs(k, m, a, n));
    free(a);
    return 0;
}
