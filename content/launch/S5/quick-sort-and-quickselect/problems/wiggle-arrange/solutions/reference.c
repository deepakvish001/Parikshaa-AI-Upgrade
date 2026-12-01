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

/* Sort a[lo..hi]: random pivot, three-way split (< v, == v, > v).
   Recurse into the smaller side and loop on the bigger one, so the depth stays about log2 n. */
void quick_sort3(long long *a, int lo, int hi) {
    while (lo < hi) {
        long long v = a[lo + (int)(next_rand() % (unsigned long long)(hi - lo + 1))];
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
        if (lt - lo < hi - gt) {
            quick_sort3(a, lo, lt - 1);
            lo = gt + 1;
        } else {
            quick_sort3(a, gt + 1, hi);
            hi = lt - 1;
        }
    }
}

/* Fill b with the shop rule's line for the n weights in a (a gets sorted).
   Return 1 if it is a wave, 0 if not. When the rule's line is not a wave, no line is. */
int wave_order(long long *a, int n, long long *b) {
    quick_sort3(a, 0, n - 1);
    int m = (n + 1) / 2;
    for (int i = 0; i < n; i++) {
        if (i % 2 == 0) b[i] = a[m - 1 - i / 2];
        else b[i] = a[n - 1 - i / 2];
    }
    for (int i = 0; i + 1 < n; i++) {
        int ok = (i % 2 == 0) ? b[i] < b[i + 1] : b[i] > b[i + 1];
        if (!ok) return 0;
    }
    return 1;
}

int main(void) {
    seed_state = (unsigned long long)time(NULL) * 2654435761ULL + 88172645463325252ULL;
    int t;
    if (scanf("%d", &t) != 1) return 0;
    long long *a = malloc(sizeof(long long) * 100000);
    long long *b = malloc(sizeof(long long) * 100000);
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
        if (!wave_order(a, n, b)) {
            printf("-1\n");
            continue;
        }
        for (int i = 0; i < n; i++) printf(i ? " %lld" : "%lld", b[i]);
        printf("\n");
    }
    free(a);
    free(b);
    return 0;
}
