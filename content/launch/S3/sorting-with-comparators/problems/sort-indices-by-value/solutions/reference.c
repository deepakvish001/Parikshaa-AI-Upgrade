#include <stdio.h>
#include <stdlib.h>

/* qsort sorts positions; the compare function reads the balances through a global pointer.
   Lower balance first, then the smaller position. (x > y) - (x < y) never overflows. */
static const int *bal;

static int cmp_pos(const void *pa, const void *pb) {
    int i = *(const int *)pa, j = *(const int *)pb;
    if (bal[i] != bal[j]) return (bal[i] > bal[j]) - (bal[i] < bal[j]);
    return (i > j) - (i < j);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *b = malloc(sizeof(int) * (size_t)n);
    int *order = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &b[i]) != 1) return 0;
        order[i] = i;
    }
    bal = b;
    qsort(order, (size_t)n, sizeof(int), cmp_pos);
    char *out = malloc((size_t)n * 7 + 2);
    size_t len = 0;
    for (int i = 0; i < n; i++) len += (size_t)sprintf(out + len, "%d ", order[i] + 1);
    out[len - 1] = '\n';
    fwrite(out, 1, len, stdout);
    free(out);
    free(order);
    free(b);
    return 0;
}
