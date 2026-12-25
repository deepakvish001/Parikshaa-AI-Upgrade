#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    long long p = *(const long long*)x, q = *(const long long*)y;
    return (p > q) - (p < q);
}

/* stall i earns a[i] a crate, order j moves b[j] crates. Writes the largest and smallest total. */
void best_and_worst(int n, int m, long long* a, const long long* b, long long* largest, long long* smallest) {
    qsort(a, n, sizeof(long long), by_value);
    long long* orders = (long long*)malloc(m * sizeof(long long));
    for (int turn = 0; turn < 2; turn++) {
        long long sign = turn == 0 ? 1 : -1;
        for (int j = 0; j < m; j++) orders[j] = sign * b[j];
        qsort(orders, m, sizeof(long long), by_value);
        long long total = 0;
        for (int j = 0; j < m; j++) {
            long long stall = orders[j] < 0 ? a[j] : a[n - m + j];
            total += stall * orders[j];
        }
        if (turn == 0)
            *largest = sign * total;
        else
            *smallest = sign * total;
    }
    free(orders);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    long long* b = (long long*)malloc(m * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int j = 0; j < m; j++) scanf("%lld", &b[j]);
    long long largest, smallest;
    best_and_worst(n, m, a, b, &largest, &smallest);
    printf("%lld %lld\n", largest, smallest);
    free(a);
    free(b);
    return 0;
}
