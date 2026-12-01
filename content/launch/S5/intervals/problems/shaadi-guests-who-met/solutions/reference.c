#include <stdio.h>
#include <stdlib.h>

static int cmp_int(const void *x, const void *y) {
    int a = *(const int *)x, b = *(const int *)y;
    return (a > b) - (a < b);
}

/* How many values in the sorted array arr[0..n-1] are <= x. */
static int count_at_most(const int *arr, int n, int x) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (arr[mid] <= x) lo = mid + 1; else hi = mid;
    }
    return lo;
}

/* How many values in the sorted array arr[0..n-1] are < x. */
static int count_below(const int *arr, int n, int x) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (arr[mid] < x) lo = mid + 1; else hi = mid;
    }
    return lo;
}

static int sa[80005], sb[80005], starts[80005], ends[80005];

/* met[i] = (n - 1) - (ends <= a_i) - (starts >= b_i); touching is not meeting.
   Writes the best guest and count; returns the number of pairs (it can pass 2^31). */
long long meetings(const int *a, const int *b, int n, int *best_guest, int *best_count) {
    for (int k = 0; k < n; k++) { starts[k] = a[k]; ends[k] = b[k]; }
    qsort(starts, n, sizeof(int), cmp_int);
    qsort(ends, n, sizeof(int), cmp_int);
    long long total = 0;
    int bg = 0, best = -1;
    for (int i = 0; i < n; i++) {
        int gone = count_at_most(ends, n, a[i]);
        int later = n - count_below(starts, n, b[i]);
        int met = n - 1 - gone - later;
        total += met;
        if (met > best) { best = met; bg = i + 1; }
    }
    *best_guest = bg;
    *best_count = best;
    return total / 2;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int k = 0; k < n; k++) scanf("%d %d", &sa[k], &sb[k]);
    int who, cnt;
    long long pairs = meetings(sa, sb, n, &who, &cnt);
    printf("%lld\n%d %d\n", pairs, who, cnt);
    return 0;
}
