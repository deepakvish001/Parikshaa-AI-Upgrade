#include <stdio.h>
#include <stdlib.h>

#define MOD 1000000007LL

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    long long *ans = calloc((size_t)n, sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    /* TODO: ans[i] = the product of every a[j] with j != i, mod MOD */
    for (int i = 0; i < n; i++) printf(i ? " %lld" : "%lld", ans[i]);
    printf("\n");
    free(a);
    free(ans);
    return 0;
}
