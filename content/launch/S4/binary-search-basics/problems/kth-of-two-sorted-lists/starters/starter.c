#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    long long *A = malloc(sizeof(long long) * (size_t)n);   /* the two sorted rolls */
    long long *B = malloc(sizeof(long long) * (size_t)m);
    for (int i = 0; i < n; i++) scanf("%lld", &A[i]);
    for (int i = 0; i < m; i++) scanf("%lld", &B[i]);
    while (q--) {
        int a, b, k;
        scanf("%d %d %d", &a, &b, &k);
        long long ans = 0;   /* TODO: the k-th smallest of A[0..a-1] and B[0..b-1] */
        printf("%lld\n", ans);
    }
    free(A);
    free(B);
    return 0;
}
