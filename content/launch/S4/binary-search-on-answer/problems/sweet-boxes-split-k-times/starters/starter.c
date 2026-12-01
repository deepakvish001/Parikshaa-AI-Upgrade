#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long ans = 0;
    /* TODO: the smallest possible size of the largest box after at most k splits */
    printf("%lld\n", ans);
    free(a);
    return 0;
}
