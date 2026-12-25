#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

static int lower_at(const int* a, int len, int x) {
    int lo = 0, hi = len;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* rating is in final table order. Returns the number of big upsets. */
long long count_upsets(int n, const int* rating, int D) {
    int* values = (int*)malloc(n * sizeof(int));
    int* tree = (int*)calloc(n + 1, sizeof(int));
    memcpy(values, rating, n * sizeof(int));
    qsort(values, n, sizeof(int), by_value);
    long long total = 0;
    for (int k = 0; k < n; k++) {
        for (int i = lower_at(values, n, rating[k] - D); i > 0; i &= i - 1) total += tree[i];
        for (int i = lower_at(values, n, rating[k]) + 1; i <= n; i += i & -i) tree[i]++;
    }
    free(values);
    free(tree);
    return total;
}

int main(void) {
    int n, D;
    if (scanf("%d %d", &n, &D) != 2) return 0;
    int* rating = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &rating[i]);
    printf("%lld\n", count_upsets(n, rating, D));
    free(rating);
    return 0;
}
