#include <stdio.h>

static int g[100000];
static int res[100000];

/* g has n rows and m columns, cell (r, c) is g[r * m + c].
   res gets m rows and n columns, cell (i, j) is res[i * n + j] = old cell (n - 1 - j, i). */
void rotate_clockwise(int n, int m) {
    for (int i = 0; i < m; i++)
        for (int j = 0; j < n; j++) res[i * n + j] = g[(n - 1 - j) * m + i];
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int k = 0; k < n * m; k++) scanf("%d", &g[k]);
    rotate_clockwise(n, m);
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) {
            if (j > 0) putchar(' ');
            printf("%d", res[i * n + j]);
        }
        putchar('\n');
    }
    return 0;
}
