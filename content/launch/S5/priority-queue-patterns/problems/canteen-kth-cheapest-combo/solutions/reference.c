#include <stdio.h>
#include <stdlib.h>

/* A min-heap of (price, i, j) in three arrays: row i is a[i] + b[0], a[i] + b[1], ... */
static long long *hp;
static int *hi, *hj;
static int hn = 0;

static int less_at(int x, int y) {
    if (hp[x] != hp[y]) return hp[x] < hp[y];
    if (hi[x] != hi[y]) return hi[x] < hi[y];
    return hj[x] < hj[y];
}

static void swap_at(int x, int y) {
    long long tp = hp[x]; hp[x] = hp[y]; hp[y] = tp;
    int t = hi[x]; hi[x] = hi[y]; hi[y] = t;
    t = hj[x]; hj[x] = hj[y]; hj[y] = t;
}

static void sift_down(int i) {
    for (;;) {
        int l = 2 * i + 1, r = l + 1, best = i;
        if (l < hn && less_at(l, best)) best = l;
        if (r < hn && less_at(r, best)) best = r;
        if (best == i) return;
        swap_at(i, best);
        i = best;
    }
}

static int cmp_ll(const void *x, const void *y) {
    long long p = *(const long long *)x, q = *(const long long *)y;
    return (p > q) - (p < q);
}

long long kth_cheapest(long long *a, int n, long long *b, int m, long long k) {
    qsort(a, n, sizeof(long long), cmp_ll);
    qsort(b, m, sizeof(long long), cmp_ll);
    int rows = n < k ? n : (int)k;
    hp = malloc(sizeof(long long) * rows);
    hi = malloc(sizeof(int) * rows);
    hj = malloc(sizeof(int) * rows);
    hn = rows;
    for (int i = 0; i < rows; i++) { hp[i] = a[i] + b[0]; hi[i] = i; hj[i] = 0; }
    for (int i = rows / 2 - 1; i >= 0; i--) sift_down(i);
    long long ans = -1;
    for (long long taken = 1; taken <= k; taken++) {
        if (taken == k) { ans = hp[0]; break; }
        int i = hi[0], j = hj[0];
        if (j + 1 < m) {
            /* Replace the top by the next item of the same row, then sift it down. */
            hp[0] = a[i] + b[j + 1];
            hj[0] = j + 1;
        } else {
            /* The row is used up: move the last item to the top. */
            hn--;
            hp[0] = hp[hn]; hi[0] = hi[hn]; hj[0] = hj[hn];
        }
        sift_down(0);
    }
    free(hp); free(hi); free(hj);
    return ans;
}

int main(void) {
    int n, m;
    long long k;
    if (scanf("%d %d %lld", &n, &m, &k) != 3) return 0;
    long long *a = malloc(sizeof(long long) * n), *b = malloc(sizeof(long long) * m);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int j = 0; j < m; j++) scanf("%lld", &b[j]);
    printf("%lld\n", kth_cheapest(a, n, b, m, k));
    free(a);
    free(b);
    return 0;
}
