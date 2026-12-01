#include <stdio.h>
#include <stdlib.h>

static int g[250][250];

/* Return |sum of the main diagonal - sum of the other diagonal| of the n x n grid g. */
long long diagonal_difference(int n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int r = 0; r < n; r++)
        for (int c = 0; c < n; c++) scanf("%d", &g[r][c]);
    printf("%lld\n", diagonal_difference(n));
    return 0;
}
