#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long windows_within(const int* a, int n, int limit, int* high, int* low) {
    int left = 0, hf = 0, hb = 0, lf = 0, lb = 0;
    long long total = 0;
    for (int right = 0; right < n; right++) {
        while (hb > hf && a[high[hb - 1]] <= a[right]) hb--;
        high[hb++] = right;
        while (lb > lf && a[low[lb - 1]] >= a[right]) lb--;
        low[lb++] = right;
        while (a[high[hf]] - a[low[lf]] > limit) {
            left++;
            if (high[hf] < left) hf++;
            if (low[lf] < left) lf++;
        }
        total += right - left + 1;
    }
    return total;
}

int kth_swing(const int* pulse, int n, long long k) {
    int* high = (int*)malloc(n * sizeof(int));
    int* low = (int*)malloc(n * sizeof(int));
    int min = pulse[0], max = pulse[0];
    for (int i = 1; i < n; i++) {
        if (pulse[i] < min) min = pulse[i];
        if (pulse[i] > max) max = pulse[i];
    }
    int lo = 0, hi = max - min;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (windows_within(pulse, n, mid, high, low) >= k) hi = mid; else lo = mid + 1;
    }
    free(high);
    free(low);
    return lo;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    int* pulse = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &pulse[i]);
    printf("%d\n", kth_swing(pulse, n, k));
    free(pulse);
    return 0;
}
