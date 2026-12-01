#include <stdio.h>
#include <stdlib.h>
#include <time.h>

static unsigned long long seed_state;

/* A small random generator (xorshift), seeded from the clock. */
static unsigned long long next_rand(void) {
    seed_state ^= seed_state << 13;
    seed_state ^= seed_state >> 7;
    seed_state ^= seed_state << 17;
    return seed_state;
}

/* Three-way split of a[lo..hi] around v. Afterwards a[lo..*lt-1] < v, a[*lt..*gt] == v,
   a[*gt+1..hi] > v. */
void partition3(long long *a, int lo, int hi, long long v, int *lt_out, int *gt_out) {
    int lt = lo, i = lo, gt = hi;
    while (i <= gt) {
        if (a[i] < v) {
            long long x = a[lt]; a[lt] = a[i]; a[i] = x;
            lt++; i++;
        } else if (a[i] > v) {
            long long x = a[gt]; a[gt] = a[i]; a[i] = x;
            gt--;
        } else {
            i++;
        }
    }
    *lt_out = lt;
    *gt_out = gt;
}

/* Sort a[lo..hi]: random pivot, three-way split, smaller block by recursion, bigger by the loop. */
void quick_sort3(long long *a, int lo, int hi) {
    while (lo < hi) {
        long long v = a[lo + (int)(next_rand() % (unsigned long long)(hi - lo + 1))];
        int lt, gt;
        partition3(a, lo, hi, v, &lt, &gt);
        if (lt - lo < hi - gt) {
            quick_sort3(a, lo, lt - 1);
            lo = gt + 1;
        } else {
            quick_sort3(a, gt + 1, hi);
            hi = lt - 1;
        }
    }
}

int main(void) {
    seed_state = (unsigned long long)time(NULL) * 2654435761ULL + 88172645463325252ULL;
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    quick_sort3(a, 0, n - 1);
    for (int i = 0; i < n; i++) printf(i ? " %lld" : "%lld", a[i]);
    printf("\n");
    free(a);
    return 0;
}
