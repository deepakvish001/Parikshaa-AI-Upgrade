#include <stdio.h>
#include <stdlib.h>

/* Sort the numbers; equal numbers then stand together in runs. A run of length f gives
   f * (f - 1) / 2 pairs. qsort is O(n log n), fine for 2 * 10^5 numbers. */
static long long a[200000];

static int cmp(const void *x, const void *y) {
    long long p = *(const long long *)x, q = *(const long long *)y;
    return (p > q) - (p < q);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    qsort(a, n, sizeof(long long), cmp);
    long long pairs = 0;
    int i = 0;
    while (i < n) {
        int j = i;
        while (j < n && a[j] == a[i]) j++;
        long long f = j - i;
        pairs += f * (f - 1) / 2;
        i = j;
    }
    printf("%lld\n", pairs);
    return 0;
}
