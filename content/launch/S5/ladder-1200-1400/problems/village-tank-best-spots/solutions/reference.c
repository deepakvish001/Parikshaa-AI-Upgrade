#include <stdio.h>
#include <stdlib.h>

static unsigned long long seed = 2024;
static unsigned long long next_rand(void) {
    seed ^= seed << 13;
    seed ^= seed >> 7;
    seed ^= seed << 17;
    return seed;
}

/* Quickselect: the k-th smallest value of a (k from 0), expected O(n). a is reordered.
   Three-way split around a random pivot, then keep only the part that holds place k. */
long long kth_smallest(long long *a, int n, int k) {
    int lo = 0, hi = n - 1;
    for (;;) {
        long long pivot = a[lo + (int)(next_rand() % (unsigned long long)(hi - lo + 1))];
        int lt = lo, i = lo, gt = hi;
        while (i <= gt) {
            if (a[i] < pivot) {
                long long t = a[lt]; a[lt] = a[i]; a[i] = t;
                lt++; i++;
            } else if (a[i] > pivot) {
                long long t = a[i]; a[i] = a[gt]; a[gt] = t;
                gt--;
            } else {
                i++;
            }
        }
        if (k < lt) hi = lt - 1;
        else if (k > gt) lo = gt + 1;
        else return pivot;
    }
}

/* Best tank coordinate on one axis: any value between the two middle values is best.
   Writes the least cost into *cost and the number of best values into *ways. */
void best_on_line(long long *a, int n, long long *cost, long long *ways) {
    long long lo = kth_smallest(a, n, (n - 1) / 2);
    long long hi = kth_smallest(a, n, n / 2);
    long long c = 0;
    for (int i = 0; i < n; i++) c += a[i] > lo ? a[i] - lo : lo - a[i];
    *cost = c;
    *ways = hi - lo + 1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *xs = malloc(n * sizeof(long long)), *ys = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &xs[i], &ys[i]);
    long long cx, wx, cy, wy;
    best_on_line(xs, n, &cx, &wx);
    best_on_line(ys, n, &cy, &wy);
    printf("%lld %lld\n", cx + cy, wx * wy);
    return 0;
}
