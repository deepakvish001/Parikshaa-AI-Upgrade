#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long clamp_to(long long x, long long a, long long b) {
    return x < a ? a : x > b ? b : x;
}

long long best_final(long long start, long long low, long long high, int k, int n, const int* delta, int* first_missed) {
    const long long far = 1000000000000000000LL;
    long long* shift = (long long*)calloc(n + 1, sizeof(long long));
    long long* a = (long long*)malloc((n + 1) * sizeof(long long));
    long long* b = (long long*)malloc((n + 1) * sizeof(long long));
    a[n] = -far;
    b[n] = far;
    for (int i = n - 1; i >= 0; i--) {
        shift[i] = delta[i] + shift[i + 1];
        a[i] = clamp_to(low + shift[i + 1], a[i + 1], b[i + 1]);
        b[i] = clamp_to(high + shift[i + 1], a[i + 1], b[i + 1]);
    }
    long long best = -1, rating = start;
    for (int first = 0; first + k <= n; first++) {
        int j = first + k;
        long long total = clamp_to(rating + shift[j], a[j], b[j]);
        if (total > best) {
            best = total;
            *first_missed = first + 1;
        }
        rating = clamp_to(rating + delta[first], low, high);
    }
    free(shift);
    free(a);
    free(b);
    return best;
}

int main(void) {
    int n, k, at = 0;
    long long start, low, high;
    if (scanf("%d %d %lld %lld %lld", &n, &k, &start, &low, &high) != 5) return 0;
    int* delta = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &delta[i]);
    long long best = best_final(start, low, high, k, n, delta, &at);
    printf("%lld %d\n", best, at);
    return 0;
}
