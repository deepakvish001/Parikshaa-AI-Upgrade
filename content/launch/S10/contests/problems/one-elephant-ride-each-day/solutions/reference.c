#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int days_needed(int n, const int* a, long long limit) {
    int days = 1;
    long long total = 0, top = 0;
    for (int i = 0; i < n; i++) {
        total += a[i];
        if (a[i] > top) top = a[i];
        if (total - top > limit) {
            days++;
            total = a[i];
            top = a[i];
        }
    }
    return days;
}

/* a[0..n-1] are the walking times. Returns the smallest daily limit T. */
long long min_limit(int n, int d, const int* a) {
    long long lo = 0, hi = 0;
    for (int i = 0; i < n; i++) hi += a[i];
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        if (days_needed(n, a, mid) <= d) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

int main(void) {
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", min_limit(n, d, a));
    free(a);
    return 0;
}
