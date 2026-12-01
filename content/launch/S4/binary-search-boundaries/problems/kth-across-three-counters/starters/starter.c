#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n[3], q;
    if (scanf("%d %d %d %d", &n[0], &n[1], &n[2], &q) != 4) return 0;
    int *L[3];   /* the 3 timing counters' lists, each sorted */
    for (int h = 0; h < 3; h++) {
        L[h] = malloc(sizeof(int) * (size_t)n[h]);
        for (int i = 0; i < n[h]; i++) scanf("%d", &L[h][i]);
    }
    for (int t = 0; t < q; t++) {
        int p1, p2, p3, k;
        scanf("%d %d %d %d", &p1, &p2, &p3, &k);
        /* TODO: the k-th smallest time among the first p1, p2, p3 times of the 3 heats */
        printf("0\n");
    }
    for (int h = 0; h < 3; h++) free(L[h]);
    return 0;
}
