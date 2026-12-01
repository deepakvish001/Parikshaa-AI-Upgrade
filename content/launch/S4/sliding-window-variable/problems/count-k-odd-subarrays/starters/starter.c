#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);   /* a[0..n-1], the house numbers in delivery order */
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    long long ans = 0;
    /* TODO: count the stretches with exactly k odd house numbers */
    printf("%lld\n", ans);
    free(a);
    return 0;
}
