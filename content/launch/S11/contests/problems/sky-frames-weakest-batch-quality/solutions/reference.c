#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the largest possible smallest quality. */
long long best_worst_quality(int k, const int* a, int n) {
    long long low = 0, high = 0;
    for (int i = 0; i < n; i++) high += a[i];
    high /= k;
    while (low < high) {
        long long target = (low + high + 1) / 2, total = 0, peak = 0;
        int batches = 0;
        for (int i = 0; i < n; i++) {
            total += a[i];
            if (a[i] > peak) peak = a[i];
            if (total - peak >= target) {
                batches++;
                total = peak = 0;
            }
        }
        if (batches >= k)
            low = target;
        else
            high = target - 1;
    }
    return low;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", best_worst_quality(k, a, n));
    free(a);
    return 0;
}
