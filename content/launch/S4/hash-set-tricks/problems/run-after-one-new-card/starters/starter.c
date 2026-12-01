#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);   /* the card numbers */
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    /* TODO: the longest chain after buying at most 1 new card */
    int best = 0;
    printf("%d\n", best);
    free(a);
    return 0;
}
