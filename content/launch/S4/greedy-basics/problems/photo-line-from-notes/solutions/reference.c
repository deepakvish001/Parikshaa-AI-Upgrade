#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *H, *K;

/* tallest first; among equal heights, the smaller count first */
static int cmp(const void *x, const void *y) {
    int a = *(const int *)x, b = *(const int *)y;
    if (H[a] != H[b]) return H[a] > H[b] ? -1 : 1;
    return (K[a] > K[b]) - (K[a] < K[b]);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    H = malloc(sizeof(int) * (size_t)n);
    K = malloc(sizeof(int) * (size_t)n);
    int *order = malloc(sizeof(int) * (size_t)n);
    int *line = malloc(sizeof(int) * (size_t)n);
    for (int p = 0; p < n; p++) {
        scanf("%d %d", &H[p], &K[p]);
        order[p] = p;
    }
    qsort(order, (size_t)n, sizeof(int), cmp);
    int len = 0;
    for (int j = 0; j < n; j++) {
        int p = order[j], at = K[p];
        /* shift everyone from position at one place back, then put p there */
        memmove(line + at + 1, line + at, sizeof(int) * (size_t)(len - at));
        line[at] = p + 1;
        len++;
    }
    for (int j = 0; j < n; j++) printf(j ? " %d" : "%d", line[j]);
    printf("\n");
    free(H); free(K); free(order); free(line);
    return 0;
}
