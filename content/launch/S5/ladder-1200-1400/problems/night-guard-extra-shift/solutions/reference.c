#include <stdio.h>
#include <stdlib.h>

typedef struct {
    long long a, b;
} Shift;

static int by_start(const void *x, const void *y) {
    const Shift *s = x, *t = y;
    return s->a < t->a ? -1 : (s->a > t->a);
}

static Shift *blk;
static long long *pre;
static int k;

/* covered minutes in [0, p) */
static long long covered_before(long long p) {
    int lo = 0, hi = k;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (blk[mid].a <= p) lo = mid + 1;
        else hi = mid;
    }
    if (lo == 0) return 0;
    long long e = blk[lo - 1].b < p ? blk[lo - 1].b : p;
    return pre[lo - 1] + e - blk[lo - 1].a;
}

long long best_cover(Shift *shifts, int n, long long T, long long D) {
    /* Sort by start and glue overlapping or touching shifts: disjoint covered blocks [a, b). */
    qsort(shifts, n, sizeof(Shift), by_start);
    blk = malloc(n * sizeof(Shift));
    k = 0;
    for (int i = 0; i < n; i++) {
        if (k > 0 && shifts[i].a <= blk[k - 1].b) {
            if (shifts[i].b > blk[k - 1].b) blk[k - 1].b = shifts[i].b;
        } else {
            blk[k++] = shifts[i];
        }
    }
    pre = malloc((k + 1) * sizeof(long long));
    pre[0] = 0;
    for (int j = 0; j < k; j++) pre[j + 1] = pre[j] + blk[j].b - blk[j].a;
    /* candidates: x = 0, x = T - D, block ends, and block starts minus D */
    long long least = D;
    for (int j = -1; j < 2 * k + 1; j++) {
        long long x;
        if (j == -1) x = 0;
        else if (j == 2 * k) x = T - D;
        else if (j % 2 == 0) x = blk[j / 2].b;
        else x = blk[j / 2].a - D;
        if (x < 0 || x > T - D) continue;
        long long inside = covered_before(x + D) - covered_before(x);
        if (inside < least) least = inside;
    }
    long long total = pre[k] + D - least;
    free(blk);
    free(pre);
    return total;
}

int main(void) {
    int n;
    long long T, D;
    if (scanf("%d %lld %lld", &n, &T, &D) != 3) return 0;
    Shift *shifts = malloc(n * sizeof(Shift));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &shifts[i].a, &shifts[i].b);
    printf("%lld\n", best_cover(shifts, n, T, D));
    return 0;
}
