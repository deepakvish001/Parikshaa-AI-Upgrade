#include <stdio.h>
#include <stdlib.h>

static int byValue(const void *a, const void *b) {
    long long x = *(const long long *)a, y = *(const long long *)b;
    return (x > y) - (x < y);
}

/* Greedy check on sorted positions: start a string at the first dark house and stretch it
   as far as it goes; the next house past its end starts the next string. */
static int strings_needed(const long long *xs, int n, long long length) {
    int count = 1;
    long long start = xs[0];
    for (int i = 0; i < n; i++) {
        if (xs[i] > start + length) {
            count++;
            start = xs[i];
        }
    }
    return count;
}

/* Binary search on the length: a longer string never needs more strings. */
long long shortest_string(long long *pos, int n, int k) {
    qsort(pos, n, sizeof(long long), byValue);
    long long lo = 0, hi = pos[n - 1] - pos[0];
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        if (strings_needed(pos, n, mid) <= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, k;
        scanf("%d %d", &n, &k);
        long long *pos = malloc(sizeof(long long) * n);
        for (int i = 0; i < n; i++) scanf("%lld", &pos[i]);
        printf("%lld\n", shortest_string(pos, n, k));
        free(pos);
    }
    return 0;
}
