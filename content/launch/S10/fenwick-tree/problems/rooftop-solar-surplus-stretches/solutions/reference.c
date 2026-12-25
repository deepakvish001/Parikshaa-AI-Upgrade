#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static int place(const long long* values, int size, long long v) {
    int lo = 0, hi = size - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (values[mid] < v) lo = mid + 1;
        else hi = mid;
    }
    return lo + 1;
}

/* balance[0] is day 1. Returns the number of good periods. */
long long surplus_stretches(int n, int L, const int* balance) {
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    long long* values = (long long*)malloc((n + 1) * sizeof(long long));
    int size = 0;
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + balance[i];
    memcpy(values, total, (n + 1) * sizeof(long long));
    qsort(values, n + 1, sizeof(long long), by_value);
    for (int i = 0; i <= n; i++)
        if (size == 0 || values[i] != values[size - 1]) values[size++] = values[i];
    int* tree = (int*)calloc(size + 1, sizeof(int));
    long long found = 0;
    for (int j = L; j <= n; j++) {
        for (int at = place(values, size, total[j - L]); at <= size; at += at & -at) tree[at]++;
        for (int at = place(values, size, total[j]) - 1; at > 0; at -= at & -at) found += tree[at];
    }
    free(total);
    free(values);
    free(tree);
    return found;
}

int main(void) {
    int n, L;
    if (scanf("%d %d", &n, &L) != 2) return 0;
    int* balance = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &balance[i]);
    printf("%lld\n", surplus_stretches(n, L, balance));
    return 0;
}
