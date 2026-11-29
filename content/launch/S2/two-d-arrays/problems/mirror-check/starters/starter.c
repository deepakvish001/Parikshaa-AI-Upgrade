#include <stdio.h>

static int g[300][300];

/* Return 1 if g[i][j] == g[j][i] for every i and j (n x n grid), else 0. */
int is_symmetric(int n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) scanf("%d", &g[i][j]);
    printf("%s\n", is_symmetric(n) ? "YES" : "NO");
    return 0;
}
