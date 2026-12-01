#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    while (q--) {
        long long k;
        scanf("%lld", &k);
        long long ans = 0;   /* TODO: the k-th positive number that is not in a */
        printf("%lld\n", ans);
    }
    free(a);
    return 0;
}
