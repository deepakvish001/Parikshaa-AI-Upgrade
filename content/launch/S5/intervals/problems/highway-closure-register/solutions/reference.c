#include <stdio.h>
#include <string.h>

/* The closed road is kept as disjoint stretches in two sorted arrays (starts, ends).
   Closed stretches that touch are always joined, so the ends are sorted too. */
static int starts[40010], ends[40010];
static int cnt = 0;
static long long total = 0;

/* Replace stretches lo .. hi-1 by the k stretches in ns/ne (k <= 2). */
static void replace_run(int lo, int hi, const int *ns, const int *ne, int k) {
    for (int j = lo; j < hi; j++) total -= ends[j] - starts[j];
    memmove(starts + lo + k, starts + hi, (cnt - hi) * sizeof(int));
    memmove(ends + lo + k, ends + hi, (cnt - hi) * sizeof(int));
    cnt += k - (hi - lo);
    for (int j = 0; j < k; j++) {
        starts[lo + j] = ns[j];
        ends[lo + j] = ne[j];
        total += ne[j] - ns[j];
    }
}

/* Number of stretches with start <= x (strict = 0) or start < x (strict = 1). */
static int count_starts(int x, int strict) {
    int lo = 0, hi = cnt;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (strict ? starts[mid] < x : starts[mid] <= x) lo = mid + 1; else hi = mid;
    }
    return lo;
}

void close_road(int l, int r) {
    int hi = count_starts(r, 0), lo = hi;
    while (lo > 0 && ends[lo - 1] >= l) lo--; /* touching joins */
    if (lo < hi) {
        if (starts[lo] < l) l = starts[lo];
        if (ends[hi - 1] > r) r = ends[hi - 1];
    }
    replace_run(lo, hi, &l, &r, 1);
}

void open_road(int l, int r) {
    int hi = count_starts(r, 1), lo = hi;
    while (lo > 0 && ends[lo - 1] > l) lo--; /* a stretch that only touches is not hit */
    if (lo == hi) return;
    int ns[2], ne[2], k = 0;
    if (starts[lo] < l) { ns[k] = starts[lo]; ne[k] = l; k++; }
    if (ends[hi - 1] > r) { ns[k] = r; ne[k] = ends[hi - 1]; k++; }
    replace_run(lo, hi, ns, ne, k);
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int k = 0; k < q; k++) {
        char c[3];
        int a, b;
        scanf("%2s %d", c, &a);
        if (c[0] == 'Q') {
            int i = count_starts(a, 0) - 1;
            if (i >= 0 && ends[i] > a) printf("%d %d\n", starts[i], ends[i]);
            else printf("-1\n");
        } else {
            scanf("%d", &b);
            if (c[0] == 'C') close_road(a, b); else open_road(a, b);
            printf("%d %lld\n", cnt, total);
        }
    }
    return 0;
}
