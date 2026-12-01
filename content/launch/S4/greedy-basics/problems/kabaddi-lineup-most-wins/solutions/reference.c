#include <stdio.h>
#include <stdlib.h>

static int cmp_int(const void *x, const void *y) {
    int p = *(const int *)x, q = *(const int *)y;
    return (p > q) - (p < q);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *r = malloc(sizeof(int) * (size_t)n), *d = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &r[i]);
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    qsort(r, (size_t)n, sizeof(int), cmp_int);
    qsort(d, (size_t)n, sizeof(int), cmp_int);
    /* d[0..wins-1] are beaten; each raider, weakest first, beats d[wins] if it is strictly stronger */
    int wins = 0;
    for (int k = 0; k < n; k++)
        if (wins < n && r[k] > d[wins]) wins++;
    printf("%d\n", wins);
    free(r);
    free(d);
    return 0;
}
