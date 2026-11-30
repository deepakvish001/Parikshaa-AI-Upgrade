#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int rows, cols;
    if (scanf("%d %d", &rows, &cols) != 2) return 0;
    char *g = malloc((size_t)rows * (cols + 1) + 1); /* row i starts at g + i * (cols + 1) */
    int r = 0, c = 0;
    for (int i = 0; i < rows; i++) {
        char *row = g + (size_t)i * (cols + 1);
        if (scanf("%s", row) != 1) return 0;
        char *s = strchr(row, 'S');
        if (s) { r = i; c = (int)(s - row); }
    }
    int m;
    if (scanf("%d", &m) != 1) return 0;
    char *cmds = malloc((size_t)m + 1);
    if (scanf("%s", cmds) != 1) return 0;
    long long bumps = 0;
    for (int i = 0; i < m; i++) {
        int dr = 0, dc = 0;
        if (cmds[i] == 'U') dr = -1;
        else if (cmds[i] == 'D') dr = 1;
        else if (cmds[i] == 'L') dc = -1;
        else dc = 1;
        int nr = r + dr, nc = c + dc;
        if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || g[(size_t)nr * (cols + 1) + nc] == '#') bumps++;
        else { r = nr; c = nc; }
    }
    printf("%d %d %lld\n", r + 1, c + 1, bumps);
    free(cmds);
    free(g);
    return 0;
}
