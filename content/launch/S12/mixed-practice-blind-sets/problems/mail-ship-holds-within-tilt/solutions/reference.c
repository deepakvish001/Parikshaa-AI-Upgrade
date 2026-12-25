#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const long long* weights;
static long long* first;
static int count_first, parcels;
static long long big, last_limit, total;

static int below(long long x) {
    int lo = 0, hi = count_first;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (first[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

static void walk(int i, long long s, long long low, long long high) {
    if (high - low > 2 * big) return;
    if (i == parcels) {
        long long lo = -big - low, hi = big - high;
        if (-last_limit - s > lo) lo = -last_limit - s;
        if (last_limit - s < hi) hi = last_limit - s;
        if (lo <= hi) total += below(hi + 1) - below(lo);
        return;
    }
    long long up = s + weights[i], down = s - weights[i];
    walk(i + 1, up, low, up > high ? up : high);
    walk(i + 1, down, down < low ? down : low, high);
}

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}
/* Returns the number of ways to choose holds; limit is B and end is T. */
long long safe_loadings(int n, const long long* w, long long limit, long long end) {
    weights = w;
    parcels = n;
    big = limit;
    last_limit = end;
    total = 0;
    int half = n / 2;
    first = malloc((1 << half) * sizeof(long long));
    long long* grown = malloc((1 << half) * sizeof(long long));
    first[0] = 0;
    count_first = 1;
    for (int i = 0; i < half; i++) {
        int size = 0;
        for (int k = 0; k < count_first; k++) {
            if (first[k] + w[i] <= big) grown[size++] = first[k] + w[i];
            if (first[k] - w[i] >= -big) grown[size++] = first[k] - w[i];
        }
        long long* t = first;
        first = grown;
        grown = t;
        count_first = size;
    }
    qsort(first, count_first, sizeof(long long), by_value);
    walk(half, 0, 0, 0);
    free(first);
    free(grown);
    return total;
}

int main(void) {
    int n;
    long long limit, end;
    if (scanf("%d %lld %lld", &n, &limit, &end) != 3) return 0;
    long long w[40];
    for (int i = 0; i < n; i++) scanf("%lld", &w[i]);
    printf("%lld\n", safe_loadings(n, w, limit, end));
    return 0;
}
