#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of stretches whose sum is below 0. */
long long sinking_stretches(int m, const int* change) {
    int n = m + 1;
    long long* h = calloc(n, sizeof(long long));
    long long* merged = calloc(n, sizeof(long long));
    for (int i = 1; i < n; i++) h[i] = h[i - 1] + change[i - 1];
    long long total = 0;
    for (int width = 1; width < n; width *= 2) {
        for (int low = 0; low < n; low += 2 * width) {
            int mid = low + width < n ? low + width : n;
            int high = low + 2 * width < n ? low + 2 * width : n;
            int i = low, j = mid, k = low;
            while (i < mid && j < high) {
                if (h[j] < h[i]) {
                    total += mid - i;
                    merged[k++] = h[j++];
                } else {
                    merged[k++] = h[i++];
                }
            }
            while (i < mid) merged[k++] = h[i++];
            while (j < high) merged[k++] = h[j++];
        }
        long long* swap = h;
        h = merged;
        merged = swap;
    }
    free(h);
    free(merged);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* change = malloc((size_t)n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &change[i]);
    printf("%lld\n", sinking_stretches(n, change));
    free(change);
    return 0;
}
