#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    /* TODO: prepare what you need for the rounds here */
    for (int k = 0; k < m; k++) {
        int l, r;
        scanf("%d %d", &l, &r);
        /* TODO: record the round l..r */
    }
    long long *a = calloc((size_t)(n + 1), sizeof(long long));   /* TODO: the laddoos of seats 1..n */
    for (int j = 1; j <= n; j++) printf(j < n ? "%lld " : "%lld\n", a[j]);
    free(a);
    return 0;
}
