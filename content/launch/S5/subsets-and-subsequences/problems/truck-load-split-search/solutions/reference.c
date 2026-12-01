#include <stdio.h>
#include <stdlib.h>

static long long first_sums[1 << 18], second_sums[1 << 18];
static int filled;

/* Pick / not-pick over the items w[i..end-1]: store the sum of every choice in out.
   Sums reach 3.6 * 10^13, so everything is long long. */
void list_sums(const long long *w, int i, int end, long long s, long long *out) {
    if (i == end) {
        out[filled++] = s;
        return;
    }
    list_sums(w, i + 1, end, s + w[i], out);
    list_sums(w, i + 1, end, s, out);
}

static int cmp_ll(const void *x, const void *y) {
    long long p = *(const long long *)x, q = *(const long long *)y;
    return (p > q) - (p < q);
}

/* The index of the largest value <= target in the sorted array a[0..len-1], or -1. */
static int last_at_most(const long long *a, int len, long long target) {
    int lo = 0, hi = len - 1, ans = -1;
    while (lo <= hi) {
        int m = lo + (hi - lo) / 2;
        if (a[m] <= target) {
            ans = m;
            lo = m + 1;
        } else {
            hi = m - 1;
        }
    }
    return ans;
}

long long best_load(const long long *w, int n, long long W) {
    int mid = n / 2;
    filled = 0;
    list_sums(w, 0, mid, 0, first_sums);
    int a_len = filled;
    filled = 0;
    list_sums(w, mid, n, 0, second_sums);
    int b_len = filled;
    qsort(second_sums, b_len, sizeof(long long), cmp_ll);
    long long best = 0;
    for (int j = 0; j < a_len; j++) {
        long long x = first_sums[j];
        if (x > W) continue;
        long long y = second_sums[last_at_most(second_sums, b_len, W - x)];
        if (x + y > best) best = x + y;
    }
    return best;
}

int main(void) {
    int n;
    long long W, w[36];
    if (scanf("%d %lld", &n, &W) != 2) return 0;
    for (int j = 0; j < n; j++) scanf("%lld", &w[j]);
    printf("%lld\n", best_load(w, n, W));
    return 0;
}
