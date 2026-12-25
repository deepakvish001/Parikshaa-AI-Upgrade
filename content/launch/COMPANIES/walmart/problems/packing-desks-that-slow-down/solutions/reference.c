#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int larger_first(const void* a, const void* b) { return *(const int*)b - *(const int*)a; }
/* Desk i has times t[i] and d[i]. Returns the smallest number of minutes for m parcels. */
long long fastest_packing(int n, int p, int m, const int* t, const int* d) {
    long long low = 1, high = (long long)t[0] * m + (long long)d[0] * m * (m - 1) / 2;
    for (int i = 1; i < n; i++) {
        long long alone = (long long)t[i] * m + (long long)d[i] * m * (m - 1) / 2;
        if (alone < high) high = alone;
    }
    int* counts = (int*)malloc(n * sizeof(int));
    while (low < high) {
        long long mid = (low + high) / 2;
        for (int i = 0; i < n; i++) {
            int a = 0, b = m;
            while (a < b) {
                long long x = (a + b + 1) / 2;
                if (x * t[i] + d[i] * x * (x - 1) / 2 <= mid) a = (int)x;
                else b = (int)x - 1;
            }
            counts[i] = a;
        }
        qsort(counts, n, sizeof(int), larger_first);
        long long total = 0;
        for (int i = 0; i < p; i++) total += counts[i];
        if (total >= m) high = mid;
        else low = mid + 1;
    }
    free(counts);
    return low;
}
int main(void) {
    int n, p, m;
    if (scanf("%d %d %d", &n, &p, &m) != 3) return 0;
    int* t = (int*)malloc(n * sizeof(int));
    int* d = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &t[i], &d[i]);
    printf("%lld\n", fastest_packing(n, p, m, t, d));
    free(t);
    free(d);
    return 0;
}
