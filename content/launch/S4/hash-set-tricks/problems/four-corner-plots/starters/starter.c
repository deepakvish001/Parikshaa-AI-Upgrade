#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *xs = malloc(sizeof(long long) * (size_t)n);   /* (xs[p], ys[p]) is peg p */
    long long *ys = malloc(sizeof(long long) * (size_t)n);
    for (int p = 0; p < n; p++) scanf("%lld %lld", &xs[p], &ys[p]);
    /* TODO: count the plots: rectangles with sides along the axes, area > 0,
       and a peg at each of the 4 corners */
    printf("0\n");
    free(xs);
    free(ys);
    return 0;
}
