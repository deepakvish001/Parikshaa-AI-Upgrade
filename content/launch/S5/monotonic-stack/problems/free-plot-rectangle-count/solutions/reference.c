#include <stdio.h>
#include <stdlib.h>

/* h[c]: free cells going up from row r in column c. ends[c]: free rectangles whose bottom-right cell is (r, c).
   With p = the nearest column left of c with h[p] < h[c] (or -1): ends[c] = h[c] * (c - p) + ends[p].
   The total reaches about 8 * 10^10: long long. */
long long count_sites(char **grid, int n, int m) {
    int *h = calloc(m, sizeof(int)), *st = malloc(sizeof(int) * m);
    long long *ends = calloc(m, sizeof(long long));
    long long total = 0;
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) h[c] = grid[r][c] == '.' ? h[c] + 1 : 0;
        int top = 0;
        for (int c = 0; c < m; c++) {
            while (top > 0 && h[st[top - 1]] >= h[c]) top--;
            int p = top == 0 ? -1 : st[top - 1];
            ends[c] = (long long)h[c] * (c - p) + (p >= 0 ? ends[p] : 0);
            total += ends[c];
            st[top++] = c;
        }
    }
    free(h); free(st); free(ends);
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    char **grid = malloc(sizeof(char *) * n);
    for (int r = 0; r < n; r++) {
        grid[r] = malloc(m + 2);
        scanf("%s", grid[r]);
    }
    printf("%lld\n", count_sites(grid, n, m));
    return 0;
}
