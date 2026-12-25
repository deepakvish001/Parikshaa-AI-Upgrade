#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
long long x = *(const long long*)a, y = *(const long long*)b;
return (x > y) - (x < y);
}

/* Returns the most rockets heard and writes the smallest such post. */
int best_post(int n, long long R, const long long* x, const long long* y, long long* post) {
    long long* left = (long long*)calloc(n, sizeof(long long));
    long long* right = (long long*)calloc(n, sizeof(long long));
    int m = 0;
    for (int i = 0; i < n; i++) {
        long long rest = R * R - y[i] * y[i];
        if (rest < 0) continue;
        long long low = 0, high = R;
        while (low < high) {
            long long mid = (low + high + 1) / 2;
            if (mid * mid <= rest) low = mid;
            else high = mid - 1;
        }
        left[m] = x[i] - low;
        right[m] = x[i] + low;
        m++;
    }
    qsort(left, m, sizeof(long long), by_value);
    qsort(right, m, sizeof(long long), by_value);
    int best = 0, gone = 0;
    *post = 0;
    for (int k = 0; k < m; k++) {
        while (right[gone] < left[k]) gone++;
        int heard = k + 1 - gone;
        if (heard > best) {
            best = heard;
            *post = left[k];
        }
    }
    return best;
}

int main(void) {
    int n;
    long long R;
    if (scanf("%d %lld", &n, &R) != 2) return 0;
    long long* x = (long long*)calloc(n, sizeof(long long));
    long long* y = (long long*)calloc(n, sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &y[i]);
    long long post;
    int best = best_post(n, R, x, y, &post);
    printf("%d %lld\n", best, post);
    return 0;
}
