#include <stdio.h>
#include <stdlib.h>

static int cmp_ll(const void* p, const void* q) {
    long long x = *(const long long*)p, y = *(const long long*)q;
    return (x > y) - (x < y);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    const long long OFF = 1000000000LL, W = 2000000001LL;
    long long* keys = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) {
        long long x, y;
        scanf("%lld %lld", &x, &y);
        keys[i] = (x + OFF) * W + (y + OFF);
    }
    /* No hash set in C: sort the keys once, then answer each query with a binary search. */
    qsort(keys, n, sizeof(long long), cmp_ll);
    char* out = malloc((size_t)q * 4 + 1);
    size_t len = 0;
    for (int i = 0; i < q; i++) {
        long long x, y;
        scanf("%lld %lld", &x, &y);
        long long key = (x + OFF) * W + (y + OFF);
        int lo = 0, hi = n - 1, found = 0;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (keys[mid] == key) { found = 1; break; }
            if (keys[mid] < key) lo = mid + 1;
            else hi = mid - 1;
        }
        const char* s = found ? "YES\n" : "NO\n";
        while (*s) out[len++] = *s++;
    }
    fwrite(out, 1, len, stdout);
    return 0;
}
