#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int days_needed(const int* a, int n, int d, long long w, long long limit) {
    int days = 1;
    long long today = 0;
    for (int i = 0; i < n; i++) {
        if (today + a[i] > limit) {
            days++;
            today = w;
            if (today + a[i] > limit) return d + 1;
        }
        today += a[i];
    }
    return days;
}

/* Returns the smallest daily limit that finishes the tour in at most d days. */
long long smallest_limit(const int* a, int n, int d, long long w) {
    long long low = 0, high = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] > low) low = a[i];
        high += a[i];
    }
    while (low < high) {
        long long mid = (low + high) / 2;
        if (days_needed(a, n, d, w, mid) <= d) high = mid;
        else low = mid + 1;
    }
    return low;
}

int main(void) {
    int n, d;
    long long w;
    if (scanf("%d %d %lld", &n, &d, &w) != 3) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", smallest_limit(a, n, d, w));
    free(a);
    return 0;
}
