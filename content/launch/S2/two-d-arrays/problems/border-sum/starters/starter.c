#include <stdio.h>

static int g[500][500];

/* Return the sum of the cells on the outer border of g (n rows, m columns), each cell once. */
long long border_sum(int n, int m) {
    long long total = 0;
    /* TODO: your code here */
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) scanf("%d", &g[r][c]);
    printf("%lld\n", border_sum(n, m));
    return 0;
}
