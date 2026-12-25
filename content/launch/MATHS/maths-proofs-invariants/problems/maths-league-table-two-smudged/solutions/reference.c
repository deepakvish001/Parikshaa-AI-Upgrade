#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static int fits(const long long* rows, int m, long long x, long long y) {
    long long running = 0, k = 0;
    long long extra[2] = {x < y ? x : y, x < y ? y : x};
    int i = 0, e = 0;
    while (i < m || e < 2) {
        long long points;
        if (e < 2 && (i >= m || extra[e] <= rows[i])) points = extra[e++];
        else points = rows[i++];
        running += points;
        k++;
        if (running < k * (k - 1)) return 0;
    }
    return 1;
}

/* known holds n - 2 numbers. Return 1 and set low and high, or return 0 when impossible. */
int smudged_range(int n, long long* known, long long* low, long long* high) {
    int m = n - 2;
    qsort(known, m, sizeof(long long), by_value);
    long long total = 0;
    for (int i = 0; i < m; i++) total += known[i];
    long long rest = (long long)n * (n - 1) - total;
    if (rest < 0 || !fits(known, m, rest / 2, rest - rest / 2)) return 0;
    long long lo = 0, hi = rest / 2;
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        if (fits(known, m, mid, rest - mid)) hi = mid;
        else lo = mid + 1;
    }
    *low = lo;
    *high = rest - lo;
    return 1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* known = (long long*)malloc(sizeof(long long) * n);
    for (int i = 0; i < n - 2; i++) scanf("%lld", &known[i]);
    long long low, high;
    if (smudged_range(n, known, &low, &high)) printf("%lld %lld\n", low, high);
    else printf("-1\n");
    free(known);
    return 0;
}
