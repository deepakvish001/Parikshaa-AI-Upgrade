#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int limit, x;
} Dial;

static int by_value(const void* p, const void* q) {
    int u = *(const int*)p, v = *(const int*)q;
    return (u > v) - (u < v);
}

static Dial better(Dial x, Dial y) {
    if (y.limit < x.limit || (y.limit == x.limit && y.x < x.x)) return y;
    return x;
}

/* best (limit, x) on the low bits 0..b for the codes a[l..r-1] */
static Dial solve(const int* a, int l, int r, int b, int k) {
    Dial best = {0, 0};
    if (b < 0) return best;
    if (k == 1) {
        best.x = a[l] & (int)((2u << b) - 1);
        return best;
    }
    int start = (int)(((unsigned)(a[l] >> (b + 1)) << (b + 1)) | (1u << b));
    int lo = l, hi = r;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < start) lo = mid + 1;
        else hi = mid;
    }
    int m = lo;
    best.limit = 2147483647;
    best.x = 2147483647;
    int fits = 0;
    if (k <= m - l) {
        fits = 1;
        best = better(best, solve(a, l, m, b - 1, k));
    }
    if (k <= r - m) {
        fits = 1;
        Dial p = solve(a, m, r, b - 1, k);
        p.x |= 1 << b;
        best = better(best, p);
    }
    if (!fits) {
        Dial p = solve(a, m, r, b - 1, k - (m - l));
        p.limit |= 1 << b;
        best = better(best, p);
        Dial q = solve(a, l, m, b - 1, k - (r - m));
        q.limit |= 1 << b;
        q.x |= 1 << b;
        best = better(best, q);
    }
    return best;
}

/* Returns the limit L and writes the dial number into *dial. */
int soft_dial(int n, int k, int* a, int* dial) {
    qsort(a, n, sizeof(int), by_value);
    int top = -1;
    while ((a[n - 1] >> (top + 1)) > 0) top++;
    Dial best = solve(a, 0, n, top, k);
    *dial = best.x;
    return best.limit;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int dial;
    int limit = soft_dial(n, k, a, &dial);
    printf("%d %d\n", limit, dial);
    free(a);
    return 0;
}
