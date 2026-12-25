#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_depth(const void* a, const void* b) {
    long long p = *(const long long*)a, q = *(const long long*)b;
    return p < q ? 1 : p > q ? -1 : 0;
}
/* Return the largest (length * second smallest depth) over runs of 2 or more berths. */
long long biggest_stage(const int* d, int n) {
    int* before = (int*)malloc((n + 2) * sizeof(int));
    int* after = (int*)malloc((n + 2) * sizeof(int));
    for (int i = 0; i < n + 2; i++) {
        before[i] = i > 0 ? i - 1 : 0;
        after[i] = i <= n ? i + 1 : n + 1;
    }
    long long* order = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) order[i] = (long long)d[i] * 100000 + i + 1;
    qsort(order, n, sizeof(long long), by_depth);
    long long best = 0;
    for (int k = 0; k < n; k++) {
        int i = (int)(order[k] % 100000);
        int left = before[i], right = after[i];
        int a = right - before[left], b = after[right] - left;
        long long wide = (a > b ? a : b) - 1;
        if (wide >= 2 && wide * d[i - 1] > best) best = wide * d[i - 1];
        after[left] = right;
        before[right] = left;
    }
    free(before);
    free(after);
    free(order);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* d = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    printf("%lld\n", biggest_stage(d, n));
    free(d);
    return 0;
}
