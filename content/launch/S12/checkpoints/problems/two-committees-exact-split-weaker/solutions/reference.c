#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long x, y;
    int count;
} Choice;
static Choice* choices_of(int from, int to, const long long* f, const long long* r) {
    Choice* found = (Choice*)malloc(((size_t)1 << (to - from)) * sizeof(Choice));
    size_t m = 1;
    found[0].x = found[0].y = 0;
    found[0].count = 0;
    for (int i = from; i < to; i++) {
        for (size_t j = 0; j < m; j++) {
            Choice c = found[j];
            found[m + j].x = c.x + f[i];
            found[m + j].y = c.y;
            found[m + j].count = c.count + 1;
            found[j].y += r[i];
        }
        m *= 2;
    }
    return found;
}
static int by_group(const void* p, const void* q) {
    const Choice* a = (const Choice*)p;
    const Choice* b = (const Choice*)q;
    if (a->count != b->count) return a->count - b->count;
    long long u = a->x - a->y, v = b->x - b->y;
    return (u > v) - (u < v);
}
/* f[i], r[i] for members 0..n-1. Returns the largest possible smaller strength with exactly k in finance. */
long long weaker_committee(int n, int k, const long long* f, const long long* r) {
    int half = n / 2;
    size_t left = (size_t)1 << half, right = (size_t)1 << (n - half);
    Choice* a = choices_of(0, half, f, r);
    Choice* b = choices_of(half, n, f, r);
    qsort(b, right, sizeof(Choice), by_group);
    long long* prefix = (long long*)malloc(right * sizeof(long long));
    long long* suffix = (long long*)malloc(right * sizeof(long long));
    size_t start[40], end[40];
    for (int c = 0; c < 40; c++) start[c] = end[c] = 0;
    for (size_t j = 0; j < right; j++) {
        int c = b[j].count;
        if (j == 0 || b[j - 1].count != c) start[c] = j, prefix[j] = b[j].x;
        else prefix[j] = prefix[j - 1] > b[j].x ? prefix[j - 1] : b[j].x;
        end[c] = j + 1;
    }
    for (size_t j = right; j-- > 0;) {
        if (j + 1 == right || b[j + 1].count != b[j].count) suffix[j] = b[j].y;
        else suffix[j] = suffix[j + 1] > b[j].y ? suffix[j + 1] : b[j].y;
    }
    long long best = 0;
    for (size_t i = 0; i < left; i++) {
        int need = k - a[i].count;
        if (need < 0 || need > n - half) continue;
        long long t = a[i].y - a[i].x;
        size_t lo = start[need], hi = end[need];
        while (lo < hi) {
            size_t mid = (lo + hi) / 2;
            if (b[mid].x - b[mid].y <= t) lo = mid + 1;
            else hi = mid;
        }
        if (lo > start[need] && a[i].x + prefix[lo - 1] > best) best = a[i].x + prefix[lo - 1];
        if (lo < end[need] && a[i].y + suffix[lo] > best) best = a[i].y + suffix[lo];
    }
    free(a);
    free(b);
    free(prefix);
    free(suffix);
    return best;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long f[40], r[40];
    for (int i = 0; i < n; i++) scanf("%lld %lld", &f[i], &r[i]);
    printf("%lld\n", weaker_committee(n, k, f, r));
    return 0;
}
