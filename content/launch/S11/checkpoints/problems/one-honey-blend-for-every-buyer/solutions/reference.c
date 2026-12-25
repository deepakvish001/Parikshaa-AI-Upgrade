#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

/* w holds the recipes row by row: w[i * k + j] */
long long best_blend(int n, int k, long long s, const long long* w) {
    int mid = (n - 1) / 2;
    long long* cols = (long long*)malloc((size_t)n * k * sizeof(long long));
    long long total = 0, need = s;
    for (int j = 0; j < k; j++) {
        long long* col = cols + (size_t)j * n;
        for (int i = 0; i < n; i++) col[i] = w[(size_t)i * k + j];
        qsort(col, n, sizeof(long long), by_value);
        for (int i = 0; i < n; i++) total += llabs(col[i] - col[mid]);
        need -= col[mid];
    }
    int step = need > 0 ? 1 : -1;
    need = llabs(need);
    int rank = mid;
    while (need > 0) {
        long long room = 0;
        for (int j = 0; j < k; j++) room += llabs(cols[(size_t)j * n + rank + step] - cols[(size_t)j * n + rank]);
        long long price = step > 0 ? 2 * rank + 2 - n : n - 2 * rank;
        long long used = room < need ? room : need;
        total += used * price;
        need -= used;
        rank += step;
    }
    free(cols);
    return total;
}

int main(void) {
    int n, k;
    long long s;
    if (scanf("%d %d %lld", &n, &k, &s) != 3) return 0;
    long long* w = (long long*)malloc((size_t)n * k * sizeof(long long));
    for (size_t i = 0; i < (size_t)n * k; i++) scanf("%lld", &w[i]);
    printf("%lld\n", best_blend(n, k, s, w));
    free(w);
    return 0;
}
