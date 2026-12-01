#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int t = 0; t < q; t++) {
        long long k;
        scanf("%lld", &k);
        /* TODO: the largest median the class can reach with at most k grace marks */
        printf("0\n");
    }
    free(a);
    return 0;
}
