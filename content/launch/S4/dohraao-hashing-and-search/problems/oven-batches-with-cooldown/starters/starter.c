#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long c;
    if (scanf("%d %lld", &n, &c) != 2) return 0;
    long long *types = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &types[i]);
    long long ans = 0;
    /* TODO: the fewest minutes the oven needs to bake all n batches */
    printf("%lld\n", ans);
    free(types);
    return 0;
}
