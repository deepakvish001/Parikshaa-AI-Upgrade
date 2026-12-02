#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, k;
        scanf("%d %d", &n, &k);
        long long *a = malloc(sizeof(long long) * (size_t)n);
        for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
        /* TODO: print NO, or YES and a line with the k right ends */
        free(a);
    }
    return 0;
}
