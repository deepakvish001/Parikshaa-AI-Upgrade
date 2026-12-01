#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long *w = malloc(sizeof(long long) * (size_t)(n + 1));   /* w[1..n] */
    for (int i = 1; i <= n; i++) scanf("%lld", &w[i]);
    /* TODO: print the positions of the k lightest parcels, in increasing order */
    printf("\n");
    free(w);
    return 0;
}
