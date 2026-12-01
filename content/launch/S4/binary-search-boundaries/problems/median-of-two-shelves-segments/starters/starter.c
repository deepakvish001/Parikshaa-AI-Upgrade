#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int *A = malloc(sizeof(int) * (size_t)n);   /* shelf A, sorted prices */
    int *B = malloc(sizeof(int) * (size_t)m);   /* shelf B, sorted prices */
    for (int i = 0; i < n; i++) scanf("%d", &A[i]);
    for (int i = 0; i < m; i++) scanf("%d", &B[i]);
    for (int t = 0; t < q; t++) {
        int l1, r1, l2, r2;
        scanf("%d %d %d %d", &l1, &r1, &l2, &r2);
        /* TODO: the lower middle price of A[l1..r1] and B[l2..r2] together, and how many packets have it */
        printf("0 0\n");
    }
    free(A);
    free(B);
    return 0;
}
