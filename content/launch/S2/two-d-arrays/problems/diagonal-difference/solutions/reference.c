#include <stdio.h>
#include <stdlib.h>

static int g[250][250];

/* main_sum walks g[i][i]; other_sum walks g[i][n - 1 - i]. The sums need 64 bits. */
long long diagonal_difference(int n) {
    long long main_sum = 0;
    long long other_sum = 0;
    for (int i = 0; i < n; i++) {
        main_sum += g[i][i];
        other_sum += g[i][n - 1 - i];
    }
    return llabs(main_sum - other_sum);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int r = 0; r < n; r++)
        for (int c = 0; c < n; c++) scanf("%d", &g[r][c]);
    printf("%lld\n", diagonal_difference(n));
    return 0;
}
