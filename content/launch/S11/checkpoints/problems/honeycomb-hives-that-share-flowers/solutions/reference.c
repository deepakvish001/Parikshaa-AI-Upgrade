#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long first, second;
} Two;

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? -1 : x > y;
}

static int lower(const long long* sorted, int n, long long v) {
    int low = 0, high = n;
    while (low < high) {
        int mid = (low + high) / 2;
        if (sorted[mid] < v) low = mid + 1;
        else high = mid;
    }
    return low;
}

/* bands are low[] followed by high[], each of n numbers */
static long long* band(const long long* a, const long long* b, const long long* r, int n, int ka, int kb) {
    long long* d = (long long*)malloc(2 * n * sizeof(long long));
    for (int i = 0; i < n; i++) {
        long long v = ka * a[i] + kb * b[i];
        d[i] = v - r[i];
        d[n + i] = v + r[i];
    }
    return d;
}

static long long* sorted_copy(const long long* v, int n) {
    long long* out = (long long*)malloc(n * sizeof(long long));
    memcpy(out, v, n * sizeof(long long));
    qsort(out, n, sizeof(long long), by_value);
    return out;
}

static long long one_way(const long long* d, int n) {
    long long* ends = sorted_copy(d + n, n);
    long long total = 0;
    for (int i = 0; i < n; i++) total += lower(ends, n, d[i]);
    free(ends);
    return total;
}

static long long two_ways(const long long* first, const long long* second, int n) {
    long long* keys = sorted_copy(second + n, n);
    Two* by_end = (Two*)malloc(n * sizeof(Two));
    Two* by_start = (Two*)malloc(n * sizeof(Two));
    for (int i = 0; i < n; i++) {
        by_end[i].first = first[n + i], by_end[i].second = second[n + i];
        by_start[i].first = first[i], by_start[i].second = second[i];
    }
    qsort(by_end, n, sizeof(Two), by_value);
    qsort(by_start, n, sizeof(Two), by_value);
    int* tree = (int*)calloc(n + 1, sizeof(int));
    long long total = 0;
    for (int k = 0, at = 0; k < n; k++) {
        while (at < n && by_end[at].first < by_start[k].first) {
            for (int i = lower(keys, n, by_end[at].second) + 1; i <= n; i += i & -i) tree[i]++;
            at++;
        }
        for (int i = lower(keys, n, by_start[k].second); i > 0; i &= i - 1) total += tree[i];
    }
    free(keys), free(by_end), free(by_start), free(tree);
    return total;
}

long long sharing_pairs(const long long* a, const long long* b, const long long* r, int n) {
    long long* east = band(a, b, r, n, 1, 0);
    long long* north = band(a, b, r, n, 0, 1);
    long long* diagonal = band(a, b, r, n, 1, 1);
    long long* west = band(a, b, r, n, -1, 0);
    long long apart = one_way(east, n) + one_way(diagonal, n) + one_way(north, n);
    apart -= two_ways(east, diagonal, n);
    apart -= two_ways(diagonal, north, n);
    apart -= two_ways(north, west, n);
    free(east), free(north), free(diagonal), free(west);
    return (long long)n * (n - 1) / 2 - apart;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    long long* b = (long long*)malloc(n * sizeof(long long));
    long long* r = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld %lld", &a[i], &b[i], &r[i]);
    printf("%lld\n", sharing_pairs(a, b, r, n));
    free(a), free(b), free(r);
    return 0;
}
