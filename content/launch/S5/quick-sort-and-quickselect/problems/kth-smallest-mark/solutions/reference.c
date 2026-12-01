#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static unsigned long long seed = 2026;
static int rnd(int m) { /* a small fixed random generator: a random index in 0..m-1 */
    seed = seed * 6364136223846793005ULL + 1442695040888963407ULL;
    return (int)((seed >> 33) % (unsigned long long)m);
}

/* Quickselect: the k-th smallest (k is 1-based) of a[0..n-1]. a is reordered, so pass a copy.
   Each round: random pivot value v, three-way partition, keep only the side with index k - 1. */
int kth_smallest(int *a, int n, int k) {
    int idx = k - 1, lo = 0, hi = n - 1;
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

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int *marks = malloc(sizeof(int) * n), *b = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &marks[i]);
    for (int j = 0; j < q; j++) {
        int k;
        scanf("%d", &k);
        memcpy(b, marks, sizeof(int) * n); /* a fresh copy for every question */
        printf("%d\n", kth_smallest(b, n, k));
    }
    free(marks);
    free(b);
    return 0;
}
