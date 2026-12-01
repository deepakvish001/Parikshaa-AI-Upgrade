#include <stdio.h>
#include <stdlib.h>

static long long diff[100005];

/* Difference array over the stretches 0..L-1 (stretch s runs from stop s to stop s + 1).
   Group k rides on stretches a[k]..b[k]-1: +c at a, -c at b. Loads reach 4 * 10^9: long long.
   Returns the largest load and writes the first stretch with it and how many stretches have it. */
long long peak_load(const int *c, const int *a, const int *b, int n, int L, int *first, int *times) {
    for (int s = 0; s <= L; s++) diff[s] = 0;
    for (int k = 0; k < n; k++) {
        diff[a[k]] += c[k];
        diff[b[k]] -= c[k];
    }
    long long load = 0, best = -1;
    *first = -1;
    *times = 0;
    for (int s = 0; s < L; s++) {
        load += diff[s];
        if (load > best) {
            best = load; *first = s; *times = 1;
        } else if (load == best) {
            (*times)++;
        }
    }
    return best;
}

static int cs[40005], as[40005], bs[40005];

int main(void) {
    int n, L;
    if (scanf("%d %d", &n, &L) != 2) return 0;
    for (int k = 0; k < n; k++) scanf("%d %d %d", &cs[k], &as[k], &bs[k]);
    int first, times;
    long long best = peak_load(cs, as, bs, n, L, &first, &times);
    printf("%lld %d %d\n", best, first, times);
    return 0;
}
