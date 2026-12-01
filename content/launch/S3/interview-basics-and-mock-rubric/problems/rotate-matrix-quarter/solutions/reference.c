#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Net turn modulo 4, then at most 3 clockwise quarter turns on a flat buffer.
   A clockwise turn of an r x c grid gives a c x r grid: res[i][j] = g[r - 1 - j][i]. */
int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    char *g = malloc((size_t)n * m), *tmp = malloc((size_t)n * m);
    char *row = malloc(m + 2);
    for (int i = 0; i < n; i++) {
        if (scanf("%s", row) != 1) return 0;
        memcpy(g + (size_t)i * m, row, m);
    }
    char *cmds = malloc(q + 2);
    if (scanf("%s", cmds) != 1) return 0;
    int turn = 0;
    for (int k = 0; k < q; k++) turn = (turn + (cmds[k] == 'R' ? 1 : 3)) % 4;
    int r = n, c = m;
    for (int t = 0; t < turn; t++) {
        for (int i = 0; i < c; i++)
            for (int j = 0; j < r; j++) tmp[(size_t)i * r + j] = g[(size_t)(r - 1 - j) * c + i];
        char *s = g;
        g = tmp;
        tmp = s;
        int x = r;
        r = c;
        c = x;
    }
    char *out = malloc((size_t)r * (c + 1) + 1), *p = out;
    for (int i = 0; i < r; i++) {
        memcpy(p, g + (size_t)i * c, c);
        p += c;
        *p++ = '\n';
    }
    fwrite(out, 1, p - out, stdout);
    return 0;
}
