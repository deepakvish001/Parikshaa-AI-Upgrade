#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char g[100][128];

int main(void) {
    const int di[8] = {-1, -1, -1, 0, 0, 1, 1, 1};
    const int dj[8] = {-1, 0, 1, -1, 1, -1, 0, 1};
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 8 + 16);
    size_t olen = 0;
    while (t--) {
        int n, m;
        if (scanf("%d %d", &n, &m) != 2) break;
        for (int k = 0; k < n; k++) if (scanf("%127s", g[k]) != 1) return 1;
        int count = 0;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                int ok = 1;
                for (int d = 0; d < 8; d++) {
                    int r = i + di[d], c = j + dj[d];
                    /* g[-1] reads memory outside the grid in C: check first. */
                    if (r < 0 || r >= n || c < 0 || c >= m) continue;
                    if (g[r][c] >= g[i][j]) ok = 0;
                }
                if (ok) count++;
            }
        }
        olen += (size_t)sprintf(out + olen, "%d\n", count);
    }
    fwrite(out, 1, olen, stdout);
    free(out);
    return 0;
}
