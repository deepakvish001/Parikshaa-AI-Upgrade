#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    return *(const int*)x - *(const int*)y;
}

static int below(const int* b, int m, int v) {
    int lo = 0, hi = m;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (b[mid] < v) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* Writes p and q in lowest terms and returns 1, or returns 0 if no pair has total at least T. */
int ahead_chance(int T, const int* a, int n, int* b, int m, long long* p, long long* q) {
    qsort(b, m, sizeof(int), by_value);
    long long seen = 0, ahead = 0;
    for (int i = 0; i < n; i++) {
        int low = below(b, m, T - a[i]);
        int high = below(b, m, a[i]);
        seen += m - low;
        if (high > low) ahead += high - low;
    }
    if (seen == 0) return 0;
    long long g = ahead, h = seen;
    while (h != 0) {
        long long r = g % h;
        g = h;
        h = r;
    }
    *p = ahead / g;
    *q = seen / g;
    return 1;
}

int main(void) {
    static int a[50005], b[50005];
    int n, m, T;
    if (scanf("%d %d %d", &n, &m, &T) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < m; i++) scanf("%d", &b[i]);
    long long p, q;
    if (ahead_chance(T, a, n, b, m, &p, &q)) printf("%lld %lld\n", p, q);
    else printf("-1\n");
    return 0;
}
