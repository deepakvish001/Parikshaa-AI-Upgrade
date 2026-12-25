#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* grid holds n * m cards row by row. Update it after k whistles. */
void turn_cards(int n, int m, int* grid, long long k) {
    int least = n < m ? n : m;
    for (int d = 0; d < least / 2; d++) {
        int len = 2 * (n - 2 * d) + 2 * (m - 2 * d) - 4;
        int* at = (int*)malloc(len * sizeof(int));
        int* vals = (int*)malloc(len * sizeof(int));
        int p = 0;
        for (int c = d; c < m - d; c++) at[p++] = d * m + c;
        for (int r = d + 1; r < n - d; r++) at[p++] = r * m + m - 1 - d;
        for (int c = m - 2 - d; c >= d; c--) at[p++] = (n - 1 - d) * m + c;
        for (int r = n - 2 - d; r > d; r--) at[p++] = r * m + d;
        for (int i = 0; i < len; i++) vals[i] = grid[at[i]];
        int shift = (int)(d % 2 == 0 ? k % len : (len - k % len) % len);
        for (int i = 0; i < len; i++) grid[at[(i + shift) % len]] = vals[i];
        free(at);
        free(vals);
    }
}

int main(void) {
    int n, m;
    long long k;
    if (scanf("%d %d %lld", &n, &m, &k) != 3) return 0;
    int* grid = (int*)malloc(n * m * sizeof(int));
    for (int i = 0; i < n * m; i++) scanf("%d", &grid[i]);
    turn_cards(n, m, grid, k);
    for (int i = 0; i < n * m; i++) printf("%d%c", grid[i], i % m == m - 1 ? '\n' : ' ');
    free(grid);
    return 0;
}
