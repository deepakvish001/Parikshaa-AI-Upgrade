#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);   /* stall positions, sorted */
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    while (q--) {
        long long x;
        int k;
        scanf("%lld %d", &x, &k);
        printf("0\n");   /* TODO: the k stalls closest to x, in increasing position */
    }
    free(a);
    return 0;
}
