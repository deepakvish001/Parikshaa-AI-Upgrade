#include <stdio.h>

static int g[300][300];

/* Check each pair once: cell (i, j) above the diagonal against its partner (j, i) below it. */
int is_symmetric(int n) {
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (g[i][j] != g[j][i]) return 0;
    return 1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) scanf("%d", &g[i][j]);
    printf("%s\n", is_symmetric(n) ? "YES" : "NO");
    return 0;
}
