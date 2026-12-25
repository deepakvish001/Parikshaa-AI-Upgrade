#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_width(const void* a, const void* b) {
    const int* p = (const int*)a;
    const int* q = (const int*)b;
    return q[0] - p[0];
}

static int by_value(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

static int rank_of(const int* heights, int size, int y) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (heights[mid] < y) lo = mid + 1;
        else hi = mid;
    }
    return size - lo;
}

/* Returns the expected number of picks modulo 998244353. */
long long expected_picks(int n, const int* w, const int* h) {
    const long long MOD = 998244353;
    int* cut = (int*)malloc(2 * n * sizeof(int));
    int* heights = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        cut[2 * i] = w[i];
        cut[2 * i + 1] = h[i];
        heights[i] = h[i];
    }
    qsort(cut, n, 2 * sizeof(int), by_width);
    qsort(heights, n, sizeof(int), by_value);
    int size = 0;
    for (int i = 0; i < n; i++)
        if (size == 0 || heights[i] != heights[size - 1]) heights[size++] = heights[i];
    int* tree = (int*)calloc(size + 1, sizeof(int));
    long long* inv = (long long*)malloc((n + 1) * sizeof(long long));
    inv[1] = 1;
    for (int x = 2; x <= n; x++) inv[x] = MOD - (MOD / x) * inv[MOD % x] % MOD;
    long long total = 0;
    for (int first = 0, last = 0; first < n; first = last) {
        for (; last < n && cut[2 * last] == cut[2 * first]; last++)
            for (int at = rank_of(heights, size, cut[2 * last + 1]); at <= size; at += at & -at) tree[at]++;
        for (int p = first; p < last; p++) {
            int cover = 0;
            for (int at = rank_of(heights, size, cut[2 * p + 1]); at > 0; at &= at - 1) cover += tree[at];
            total = (total + inv[cover]) % MOD;
        }
    }
    free(cut);
    free(heights);
    free(tree);
    free(inv);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* w = (int*)malloc(n * sizeof(int));
    int* h = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &w[i], &h[i]);
    printf("%lld\n", expected_picks(n, w, h));
    free(w);
    free(h);
    return 0;
}
