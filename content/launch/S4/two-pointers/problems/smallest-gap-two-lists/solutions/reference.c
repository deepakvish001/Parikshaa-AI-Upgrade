#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n), *b = malloc(sizeof(long long) * (size_t)m);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int j = 0; j < m; j++) scanf("%lld", &b[j]);
    int i = 0, j = 0;
    long long best = llabs(a[0] - b[0]);
    while (i < n && j < m) {
        long long gap = llabs(a[i] - b[j]);
        if (gap < best) best = gap;
        /* move the earlier bus */
        if (a[i] < b[j]) i++;
        else j++;
    }
    printf("%lld\n", best);
    free(a);
    free(b);
    return 0;
}
