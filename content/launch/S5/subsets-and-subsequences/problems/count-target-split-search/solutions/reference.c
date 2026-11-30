#include <stdio.h>

static long long left_sums[1 << 20], right_sums[1 << 20];
static int filled;

/* Pick or skip each of a[i..end-1]; sum is the total of the items picked so far.
   Sums can reach 2 * 10^10, so they are long long. */
void collect_sums(const long long *a, int i, int end, long long sum, long long *out) {
    /* Base case: every item of this half is decided, so sum is the sum of one subset. */
    if (i == end) {
        out[filled++] = sum;
        return;
    }
    collect_sums(a, i + 1, end, sum + a[i], out); /* pick a[i] */
    collect_sums(a, i + 1, end, sum, out);        /* skip a[i] */
}

static long long buffer[1 << 20];

/* Bottom-up merge sort of arr[0..len-1] (faster than qsort, which calls a compare function each time). */
static void sort_sums(long long *arr, int len) {
    for (int width = 1; width < len; width *= 2) {
        for (int lo = 0; lo < len; lo += 2 * width) {
            int mid = lo + width < len ? lo + width : len;
            int hi = lo + 2 * width < len ? lo + 2 * width : len;
            int p = lo, q = mid, w = lo;
            while (p < mid && q < hi) buffer[w++] = arr[p] <= arr[q] ? arr[p++] : arr[q++];
            while (p < mid) buffer[w++] = arr[p++];
            while (q < hi) buffer[w++] = arr[q++];
        }
        for (int j = 0; j < len; j++) arr[j] = buffer[j];
    }
}

/* First index in sorted arr[0..len-1] with arr[index] >= x (or > x when strict). */
static int bound(const long long *arr, int len, long long x, int strict) {
    int lo = 0, hi = len;
    while (lo < hi) {
        int m = lo + (hi - lo) / 2;
        if (arr[m] < x || (strict && arr[m] == x)) lo = m + 1;
        else hi = m;
    }
    return lo;
}

long long count_target(const long long *a, int n, long long k) {
    int mid = n / 2;
    /* The empty subset of each half is a leaf too (its sum is 0). */
    filled = 0;
    collect_sums(a, 0, mid, 0, left_sums);
    int nl = filled;
    filled = 0;
    collect_sums(a, mid, n, 0, right_sums);
    int nr = filled;
    sort_sums(right_sums, nr);
    /* Sorted left sums make the searches walk the right sums in order: cache friendly, faster. */
    sort_sums(left_sums, nl);
    /* The answer can be 2^40: it needs long long. */
    long long total = 0;
    for (int j = 0; j < nl; j++) {
        long long need = k - left_sums[j];
        total += bound(right_sums, nr, need, 1) - bound(right_sums, nr, need, 0);
    }
    return total;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long a[40];
    for (int i = 0; i < n; i++) if (scanf("%lld", &a[i]) != 1) return 0;
    printf("%lld\n", count_target(a, n, k));
    return 0;
}
