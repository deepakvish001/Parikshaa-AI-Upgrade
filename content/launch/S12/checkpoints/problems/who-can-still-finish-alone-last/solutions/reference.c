#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

int possible_last(int n, long long u, const long long* v) {
    long long* order = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) order[i] = v[i];
    qsort(order, n, sizeof(long long), by_value);
    int total = 0, k = 0;
    long long prefix = 0;
    for (int i = 0; i < n; i++) {
        long long x = order[i];
        while (k < n && order[k] <= x) {
            prefix += order[k];
            k++;
        }
        if (k * (x + 1) - prefix - 1 <= u) total++;
    }
    free(order);
    return total;
}

int main(void) {
    int n;
    long long u;
    if (scanf("%d %lld", &n, &u) != 2) return 0;
    long long* v = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &v[i]);
    printf("%d\n", possible_last(n, u, v));
    free(v);
    return 0;
}
