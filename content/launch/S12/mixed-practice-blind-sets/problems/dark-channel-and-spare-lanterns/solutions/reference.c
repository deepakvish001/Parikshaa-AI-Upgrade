#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long x, s; } Lamp;
static int by_sum(const void* a, const void* b) {
    const Lamp* p = (const Lamp*)a;
    const Lamp* q = (const Lamp*)b;
    long long d = (p->x + p->s) - (q->x + q->s);
    return d < 0 ? -1 : d > 0;
}
static int enough(long long t, long long size, long long k, const Lamp* lamps, int n) {
    long long width = 2 * t + 1, lit_to = 0, reach = 0, used = 0;
    for (int i = 0; i < n; i++) {
        long long r = t - lamps[i].s;
        if (r < 0) continue;
        long long a = lamps[i].x - r;
        if (a > lit_to + 1) {
            long long first = (lit_to > reach ? lit_to : reach) + 1;
            if (first < a) {
                long long need = (a - first + width - 1) / width;
                used += need;
                reach = first + need * width - 1;
            }
        }
        if (lamps[i].x + r > lit_to) lit_to = lamps[i].x + r;
    }
    long long first = (lit_to > reach ? lit_to : reach) + 1;
    if (first <= size) used += (size - first + width) / width;
    return used <= k;
}
/* Lamp i is in cell x[i] and starts at minute s[i]. Return the first fully lit minute. */
long long first_bright_minute(long long size, long long k, const long long* x, const long long* s, int n) {
    Lamp* lamps = (Lamp*)malloc(n * sizeof(Lamp));
    long long least = s[0];
    for (int i = 0; i < n; i++) {
        lamps[i].x = x[i];
        lamps[i].s = s[i];
        if (s[i] < least) least = s[i];
    }
    qsort(lamps, n, sizeof(Lamp), by_sum);
    long long lo = 0, hi = least + size;
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        if (enough(mid, size, k, lamps, n)) hi = mid;
        else lo = mid + 1;
    }
    free(lamps);
    return lo;
}

int main(void) {
    long long size, k;
    int n;
    if (scanf("%lld %d %lld", &size, &n, &k) != 3) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* s = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &s[i]);
    printf("%lld\n", first_bright_minute(size, k, x, s, n));
    free(x);
    free(s);
    return 0;
}
