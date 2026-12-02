#include <stdio.h>
#include <stdlib.h>

/* No hash map in C: sort the remainders, then count each run and find the partner run with a binary search. */
static int cmp_ll(const void *x, const void *y) {
    long long a = *(const long long *)x, b = *(const long long *)y;
    return (a > b) - (a < b);
}

/* how many times v occurs in the sorted array r[0..n-1] */
static long long count_of(const long long *r, int n, long long v) {
    int lo = 0, hi = n - 1, first = n;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (r[mid] >= v) { first = mid; hi = mid - 1; } else lo = mid + 1;
    }
    lo = 0; hi = n - 1;
    int after = n;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (r[mid] > v) { after = mid; hi = mid - 1; } else lo = mid + 1;
    }
    return after - first;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *r = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) {
        long long x;
        scanf("%lld", &x);
        r[i] = x % k;
    }
    qsort(r, (size_t)n, sizeof(long long), cmp_ll);
    long long pairs = 0;
    int i = 0;
    while (i < n) {
        int j = i;
        while (j < n && r[j] == r[i]) j++;
        long long c = j - i, s = (k - r[i]) % k;
        if (r[i] == s) pairs += c / 2;
        else if (r[i] < s) {
            long long other = count_of(r, n, s);
            pairs += c < other ? c : other;
        }
        i = j;
    }
    printf("%lld\n", pairs);
    free(r);
    return 0;
}
