#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n), *b = malloc(sizeof(long long) * (size_t)m);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int j = 0; j < m; j++) scanf("%lld", &b[j]);
    /* TODO: print a pair "i j" whose swap makes the totals equal, or -1 */
    printf("0 0\n");
    free(a);
    free(b);
    return 0;
}
