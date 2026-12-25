#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_gang(const void* p, const void* q) {
    long long x = *(const long long*)p, y = *(const long long*)q;
    return (x > y) - (x < y);
}

static int by_value(const void* p, const void* q) {
    int x = *(const int*)p, y = *(const int*)q;
    return (x > y) - (x < y);
}

static long long close_pairs(const int* v, int from, int to, int x) {
    long long total = 0;
    int j = from;
    for (int i = from; i < to; i++) {
        while (v[i] - v[j] > x) j++;
        total += i - j;
    }
    return total;
}
/* a[i] is the strength and g[i] the gang of porter i. Returns the k-th gap or -1. */
int kth_gap(int n, long long k, const int* a, const int* g) {
    long long* keys = (long long*)malloc(n * sizeof(long long));
    int* grouped = (int*)malloc(n * sizeof(int));
    int* everyone = (int*)malloc(n * sizeof(int));
    int* start = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < n; i++) {
        keys[i] = (long long)g[i] << 32 | a[i];
        everyone[i] = a[i];
    }
    qsort(keys, n, sizeof(long long), by_gang);
    qsort(everyone, n, sizeof(int), by_value);
    int groups = 0;
    for (int i = 0; i < n; i++) {
        grouped[i] = (int)keys[i];
        if (i == 0 || keys[i] >> 32 != keys[i - 1] >> 32) start[groups++] = i;
    }
    start[groups] = n;
    long long allowed = (long long)n * (n - 1) / 2;
    for (int c = 0; c < groups; c++) {
        long long size = start[c + 1] - start[c];
        allowed -= size * (size - 1) / 2;
    }
    if (k > allowed) return -1;
    int lo = 0, hi = everyone[n - 1] - everyone[0];
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        long long pairs = close_pairs(everyone, 0, n, mid);
        for (int c = 0; c < groups; c++) pairs -= close_pairs(grouped, start[c], start[c + 1], mid);
        if (pairs >= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* g = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &g[i]);
    printf("%d\n", kth_gap(n, k, a, g));
    return 0;
}
