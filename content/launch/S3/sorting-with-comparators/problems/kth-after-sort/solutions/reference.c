#include <stdio.h>
#include <stdlib.h>

/* qsort compare: negative when a is cheaper. (x > y) - (x < y) never overflows, unlike x - y. */
static int cmp_int(const void *pa, const void *pb) {
    int x = *(const int *)pa, y = *(const int *)pb;
    return (x > y) - (x < y);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int *prices = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++)
        if (scanf("%d", &prices[i]) != 1) return 0;
    qsort(prices, (size_t)n, sizeof(int), cmp_int);
    char *out = malloc((size_t)q * 12 + 1);
    size_t len = 0;
    for (int i = 0; i < q; i++) {
        int k;
        if (scanf("%d", &k) != 1) return 0;
        len += (size_t)sprintf(out + len, "%d\n", prices[k - 1]);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(prices);
    return 0;
}
