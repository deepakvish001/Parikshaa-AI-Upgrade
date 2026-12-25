#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long side(long long v, long long length) {
    if (v > length) return length * (2 * v - 1 - length) / 2;
    return v * (v - 1) / 2 + length - (v - 1);
}

/* Returns the largest number of laddoos plate k can have. */
int most_laddoos(int n, int k, int s) {
    long long lo = 1, hi = s;
    while (lo < hi) {
        long long mid = (lo + hi + 1) / 2;
        long long total = mid + side(mid, k - 1) + side(mid, n - k);
        if (total <= s) lo = mid;
        else hi = mid - 1;
    }
    return (int)lo;
}

int main(void) {
    int n, k, s;
    if (scanf("%d %d %d", &n, &k, &s) != 3) return 0;
    printf("%d\n", most_laddoos(n, k, s));
    return 0;
}
