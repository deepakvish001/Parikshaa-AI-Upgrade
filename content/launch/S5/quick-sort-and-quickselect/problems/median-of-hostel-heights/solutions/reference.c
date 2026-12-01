#include <stdio.h>
#include <stdlib.h>

static unsigned long long seed = 504;
static int rnd(int m) { /* a small fixed random generator: a random index in 0..m-1 */
    seed = seed * 6364136223846793005ULL + 1442695040888963407ULL;
    return (int)((seed >> 33) % (unsigned long long)m);
}

/* Quickselect for the lower median (0-based index (n - 1) / 2 after sorting): random pivot value,
   three-way partition, keep only the side that holds the index. a is reordered. */
int lower_median(int *a, int n) {
    int idx = (n - 1) / 2, lo = 0, hi = n - 1;
    for (;;) {
        int v = a[lo + rnd(hi - lo + 1)];
        int lt = lo, i = lo, gt = hi, t;
        while (i <= gt) {
            if (a[i] < v) { t = a[lt]; a[lt] = a[i]; a[i] = t; lt++; i++; }
            else if (a[i] > v) { t = a[i]; a[i] = a[gt]; a[gt] = t; gt--; }
            else i++;
        }
        if (idx < lt) hi = lt - 1;
        else if (idx <= gt) return v;
        else lo = gt + 1;
    }
}

/* Students whose height differs from m by at most d (both ends included). */
int count_within(const int *a, int n, int m, int d) {
    int near = 0;
    for (int i = 0; i < n; i++)
        if (abs(a[i] - m) <= d) near++;
    return near;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int *heights = malloc(sizeof(int) * 100000);
    while (t--) {
        int n, d;
        scanf("%d %d", &n, &d);
        for (int i = 0; i < n; i++) scanf("%d", &heights[i]);
        int m = lower_median(heights, n);
        printf("%d %d\n", m, count_within(heights, n, m, d));
    }
    free(heights);
    return 0;
}
