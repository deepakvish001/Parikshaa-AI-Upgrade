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

/* Return the smallest house position p with 2 * (weight at positions <= p) >= W.
   Weighted quickselect: random pivot, three-way split, keep the side with the answer.
   xs and ws are reordered (pass copies if you need the input order). */
long long weighted_median(long long *xs, long long *ws, int n) {
    long long total_w = 0, acc = 0;
    for (int i = 0; i < n; i++) total_w += ws[i];
    int lo = 0, hi = n - 1;
    while (1) {
        long long v = xs[lo + (int)(next_rand() % (unsigned long long)(hi - lo + 1))];
        int lt = lo, i = lo, gt = hi;
        while (i <= gt) {
            if (xs[i] < v) {
                long long t = xs[lt]; xs[lt] = xs[i]; xs[i] = t;
                t = ws[lt]; ws[lt] = ws[i]; ws[i] = t;
                lt++; i++;
            } else if (xs[i] > v) {
                long long t = xs[gt]; xs[gt] = xs[i]; xs[i] = t;
                t = ws[gt]; ws[gt] = ws[i]; ws[i] = t;
                gt--;
            } else {
                i++;
            }
        }
        long long w_less = 0, w_equal = 0;
        for (int j = lo; j < lt; j++) w_less += ws[j];
        for (int j = lt; j <= gt; j++) w_equal += ws[j];
        if (2 * (acc + w_less) >= total_w) hi = lt - 1;
        else if (2 * (acc + w_less + w_equal) >= total_w) return v;
        else {
            acc += w_less + w_equal;
            lo = gt + 1;
        }
    }
}

/* Return the sum of w * |x - p| over all houses (up to 2 * 10^18: long long). */
long long total_walk(const long long *xs, const long long *ws, int n, long long p) {
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long d = xs[i] > p ? xs[i] - p : p - xs[i];
        total += ws[i] * d;
    }
    return total;
}

int main(void) {
    seed_state = (unsigned long long)time(NULL) * 2654435761ULL + 88172645463325252ULL;
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *xs = malloc(sizeof(long long) * n), *ws = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld %lld", &xs[i], &ws[i]);
    long long p = weighted_median(xs, ws, n);
    /* The order of the houses does not change the total, so the reordered arrays are fine. */
    printf("%lld %lld\n", p, total_walk(xs, ws, n, p));
    free(xs);
    free(ws);
    return 0;
}
