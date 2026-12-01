#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);   /* a[0..n-1], the pass ids in log order */
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    long long ans = 0;
    /* TODO: count the blocks with exactly k different ids */
    printf("%lld\n", ans);
    free(a);
    return 0;
}
