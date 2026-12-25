#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long cost;
    int height, width, extra;
} Block;

static Block best_block(int rows, int cols, int a, int b, int k) {
    Block best = {-1, 0, 0, 0};
    for (int height = a; height <= rows; height++) {
        int q = k / (height - a + 1), r = k % (height - a + 1);
        int width = q + b - 1;
        long long cost = (long long)height * width + (r ? r + a - 1 : 0);
        if (width + (r > 0) <= cols && (best.cost < 0 || cost < best.cost)) {
            best.cost = cost;
            best.height = height;
            best.width = width;
            best.extra = r ? r + a - 1 : 0;
        }
    }
    return best;
}

/* Returns n strings of length m ('#' marble, '.' plain), or NULL if k places are impossible. */
char** lay_marble(int n, int m, int a, int b, int k) {
    long long most = (long long)(n - a + 1 > 0 ? n - a + 1 : 0) * (m - b + 1 > 0 ? m - b + 1 : 0);
    if (k > most) return NULL;
    char** grid = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        grid[i] = (char*)malloc(m + 1);
        memset(grid[i], '.', m);
        grid[i][m] = '\0';
    }
    if (k == 0) return grid;
    Block pick = best_block(n, m, a, b, k);
    for (int i = 0; i < pick.height; i++)
        for (int j = 0; j < pick.width; j++) grid[i][j] = '#';
    for (int i = 0; i < pick.extra; i++) grid[i][pick.width] = '#';
    return grid;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, m, a, b, k;
        if (scanf("%d %d %d %d %d", &n, &m, &a, &b, &k) != 5) return 0;
        char** grid = lay_marble(n, m, a, b, k);
        if (grid == NULL) {
            puts("-1");
            continue;
        }
        for (int i = 0; i < n; i++) {
            puts(grid[i]);
            free(grid[i]);
        }
        free(grid);
    }
    return 0;
}
