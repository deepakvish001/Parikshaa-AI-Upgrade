#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int cmp_ll(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static void by_size(const long long* items, int m, long long** groups, int* len) {
    for (int c = 0; c <= m; c++) {
        groups[c] = (long long*)malloc(sizeof(long long) << m);
        len[c] = 0;
    }
    for (int mask = 0; mask < (1 << m); mask++) {
        long long s = 0;
        int c = 0;
        for (int i = 0; i < m; i++)
            if (mask >> i & 1) {
                s += items[i];
                c++;
            }
        groups[c][len[c]++] = s;
    }
    for (int c = 0; c <= m; c++) qsort(groups[c], len[c], sizeof(long long), cmp_ll);
}

static int below(const long long* a, int n, long long x) {
    int l = 0, r = n;
    while (l < r) {
        int mid = (l + r) / 2;
        if (a[mid] < x) l = mid + 1;
        else r = mid;
    }
    return l;
}

long long count_hampers(const long long* price, int n, int k, long long lo, long long hi) {
    int half = n / 2;
    long long* left[18];
    long long* right[18];
    int llen[18], rlen[18];
    by_size(price, half, left, llen);
    by_size(price + half, n - half, right, rlen);
    long long total = 0;
    for (int c = 0; c <= half; c++) {
        if (k - c < 0 || k - c > n - half) continue;
        for (int i = 0; i < llen[c]; i++) {
            long long s = left[c][i];
            total += below(right[k - c], rlen[k - c], hi - s + 1) - below(right[k - c], rlen[k - c], lo - s);
        }
    }
    return total;
}

int main(void) {
    int n, k;
    long long lo, hi, price[40];
    if (scanf("%d %d %lld %lld", &n, &k, &lo, &hi) != 4) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &price[i]);
    printf("%lld\n", count_hampers(price, n, k, lo, hi));
    return 0;
}
