#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long total[20005], best[20005], now[20005];
static int by_value(const void* a, const void* b) { return *(const int*)a - *(const int*)b; }
static void layer(int lo, int hi, int left, int right) {
    if (lo > hi) return;
    int mid = (lo + hi) / 2, cut = left;
    long long value = -1;
    for (int i = left; i <= right && i <= mid; i++) {
        long long c = best[i] + (long long)(mid - i) * (total[mid] - total[i]);
        if (value < 0 || c < value) value = c, cut = i;
    }
    now[mid] = value;
    layer(lo, mid - 1, left, cut);
    layer(mid + 1, hi, cut, right);
}
/* Returns the smallest total fine. It may reorder fine. */
long long least_fine(int n, int k, int* fine) {
    qsort(fine, n, sizeof(int), by_value);
    total[0] = 0;
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + fine[i];
    for (int j = 0; j <= n; j++) best[j] = (long long)j * total[j];
    for (int used = 2; used <= k; used++) {
        layer(0, n, 0, n);
        memcpy(best, now, sizeof(long long) * (n + 1));
    }
    return best[n];
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* fine = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &fine[i]);
    printf("%lld\n", least_fine(n, k, fine));
    free(fine);
    return 0;
}
