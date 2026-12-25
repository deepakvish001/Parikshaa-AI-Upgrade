#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long w, f;
} Load;

static int by_weight(const void* x, const void* y) {
    long long a = ((const Load*)x)->w, b = ((const Load*)y)->w;
    return (a > b) - (a < b);
}

static int by_value(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

static int lower(const long long* a, int size, long long x) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

static void subsets(const long long* w, const long long* f, int from, int to, Load* out) {
    int size = 1;
    out[0].w = out[0].f = 0;
    for (int i = from; i < to; i++) {
        for (int k = 0; k < size; k++) {
            out[size + k].w = out[k].w + w[i];
            out[size + k].f = out[k].f + f[i];
        }
        size *= 2;
    }
}
/* Returns how many sets have weight <= limit and fare >= target. */
long long count_loads(int n, const long long* w, const long long* f, long long limit, long long target) {
    static Load left[1 << 16], right[1 << 16];
    static long long fares[1 << 16];
    static int tree[(1 << 16) + 1];
    int nl = 1 << (n / 2), nr = 1 << (n - n / 2);
    subsets(w, f, 0, n / 2, left);
    subsets(w, f, n / 2, n, right);
    qsort(left, nl, sizeof(Load), by_weight);
    qsort(right, nr, sizeof(Load), by_weight);
    for (int i = 0; i < nr; i++) fares[i] = right[i].f;
    qsort(fares, nr, sizeof(long long), by_value);
    int m = 0;
    for (int i = 0; i < nr; i++)
        if (m == 0 || fares[m - 1] != fares[i]) fares[m++] = fares[i];
    int added = 0;
    long long total = 0;
    for (int i = nl - 1; i >= 0; i--) {
        long long room = limit - left[i].w;
        while (added < nr && right[added].w <= room) {
            for (int at = lower(fares, m, right[added].f) + 1; at <= m; at += at & -at) tree[at]++;
            added++;
        }
        long long low = 0;
        for (int at = lower(fares, m, target - left[i].f); at > 0; at &= at - 1) low += tree[at];
        total += added - low;
    }
    return total;
}

int main(void) {
    int n;
    long long limit, target, w[32], f[32];
    if (scanf("%d %lld %lld", &n, &limit, &target) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%lld %lld", &w[i], &f[i]);
    printf("%lld\n", count_loads(n, w, f, limit, target));
    return 0;
}
