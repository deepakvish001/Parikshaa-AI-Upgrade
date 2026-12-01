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

/* Return the item that would sit at index idx (0-based) if b[0..m-1] were sorted.
   Random pivot, three-way split; keep only the part that holds idx. No recursion. */
long long quickselect(long long *b, int m, int idx) {
    int lo = 0, hi = m - 1;
    while (1) {
        long long v = b[lo + (int)(next_rand() % (unsigned long long)(hi - lo + 1))];
        int lt = lo, i = lo, gt = hi;
        while (i <= gt) {
            if (b[i] < v) {
                long long x = b[lt]; b[lt] = b[i]; b[i] = x;
                lt++; i++;
            } else if (b[i] > v) {
                long long x = b[gt]; b[gt] = b[i]; b[i] = x;
                gt--;
            } else {
                i++;
            }
        }
        if (idx < lt) hi = lt - 1;
        else if (idx <= gt) return v;
        else lo = gt + 1;
    }
}

/* The k-th largest of a[l..r] (1-based, inclusive): copy the range into buf, then select. */
long long kth_largest(const long long *a, int l, int r, int k, long long *buf) {
    int m = r - l + 1;
    for (int i = 0; i < m; i++) buf[i] = a[l - 1 + i];
    return quickselect(buf, m, m - k);
}

int main(void) {
    seed_state = (unsigned long long)time(NULL) * 2654435761ULL + 88172645463325252ULL;
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *a = malloc(sizeof(long long) * n);
    long long *buf = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    while (q--) {
        int l, r, k;
        scanf("%d %d %d", &l, &r, &k);
        printf("%lld\n", kth_largest(a, l, r, k, buf));
    }
    free(a);
    free(buf);
    return 0;
}
