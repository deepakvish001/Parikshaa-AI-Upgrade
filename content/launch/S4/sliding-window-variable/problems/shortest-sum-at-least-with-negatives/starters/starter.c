#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);   /* a[0..n-1], the result of each day */
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    int best = -1;
    /* TODO: find the length of the shortest block of days whose total is at least k */
    printf("%d\n", best);
    free(a);
    return 0;
}
