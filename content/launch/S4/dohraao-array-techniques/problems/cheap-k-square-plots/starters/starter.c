#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m, k;
    long long S;
    if (scanf("%d %d %d %lld", &n, &m, &k, &S) != 4) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n * (size_t)m);   /* a[i * m + j], 0-based */
    for (int t = 0; t < n * m; t++) scanf("%lld", &a[t]);
    long long count = 0;
    /* TODO: count the k x k squares whose total rent is at most S */
    printf("%lld\n", count);
    free(a);
    return 0;
}
