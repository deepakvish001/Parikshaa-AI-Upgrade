#include <stdio.h>
#include <stdlib.h>

static int a[5000], pre[5000];

static int cmp_int(const void* x, const void* y) {
    int p = *(const int*)x, q = *(const int*)y;
    return (p > q) - (p < q);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    /* After k steps of insertion sort, the first k + 1 sheets are sorted and the rest are
       untouched. So sort only that prefix. */
    for (int i = 0; i <= k; i++) pre[i] = a[i];
    qsort(pre, k + 1, sizeof(int), cmp_int);
    for (int i = 0; i <= k; i++) a[i] = pre[i];
    for (int i = 0; i < n; i++) printf("%d%c", a[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
