#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    long long p = *(const long long*)x, q = *(const long long*)y;
    return (p > q) - (p < q);
}

/* Returns the number of bags left, added over the audits of all stretches. */
long long total_left(int n, const int* a) {
    long long* prefix = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + ((a[i] + i) % 2 == 0 ? 1 : -1);
    qsort(prefix, n + 1, sizeof(long long), by_value);
    long long total = 0;
    for (int i = 0; i <= n; i++) total += prefix[i] * (2 * i - n);
    free(prefix);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", total_left(n, a));
    free(a);
    return 0;
}
