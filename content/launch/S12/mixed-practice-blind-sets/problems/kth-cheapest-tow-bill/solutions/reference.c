#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the k-th smallest (length * sum) over all runs of w. */
long long kth_bill(const int* w, int n, long long k) {
    long long* prefix = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + w[i];
    long long lo = 1, hi = n * prefix[n];
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        long long found = 0;
        for (int right = 1, left = 0; right <= n; right++) {
            while (left < right && (long long)(right - left) * (prefix[right] - prefix[left]) > mid) left++;
            found += right - left;
        }
        if (found >= k) hi = mid;
        else lo = mid + 1;
    }
    free(prefix);
    return lo;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    printf("%lld\n", kth_bill(w, n, k));
    free(w);
    return 0;
}
