#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int *H = malloc(sizeof(int) * (size_t)n * (size_t)m);   /* H[r * m + c], 0-based */
    for (long i = 0; i < (long)n * m; i++) scanf("%d", &H[i]);
    for (int t = 0; t < q; t++) {
        int c1, c2;
        scanf("%d %d", &c1, &c2);
        /* TODO: follow the ranger's rule on columns c1..c2 and print the cell it stops on */
        printf("0 0\n");
    }
    free(H);
    return 0;
}
