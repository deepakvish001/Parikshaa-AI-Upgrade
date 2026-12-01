#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int *q = malloc(sizeof(int) * 100001);
    for (int c = 0; c < t; c++) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%d", &q[i]);
        /* TODO: an order of the tickets 1..n whose running maximum is q, or -1 */
        printf("\n");
    }
    free(q);
    return 0;
}
