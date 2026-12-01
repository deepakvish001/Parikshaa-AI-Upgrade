#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m, t;
    if (scanf("%d %d %d", &n, &m, &t) != 3) return 0;
    static char row[400];
    int *g = malloc(sizeof(int) * (size_t)n * (size_t)m);   /* g[i * m + j], bit 0 now, bit 1 tomorrow */
    for (int i = 0; i < n; i++) {
        scanf("%s", row);
        for (int j = 0; j < m; j++) g[i * m + j] = row[j] - '0';
    }
    for (int night = 0; night < t; night++) {
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) {
                int lit = 0;
                for (int a = i - 1; a <= i + 1; a++)
                    for (int b = j - 1; b <= j + 1; b++)
                        if (a >= 0 && a < n && b >= 0 && b < m && (a != i || b != j)) lit += g[a * m + b] & 1;
                int on = (g[i * m + j] & 1) ? (lit >= 2 && lit <= 4) : (lit == 3);
                g[i * m + j] |= on << 1;
            }
        for (int x = 0; x < n * m; x++) g[x] >>= 1;
    }
    char *out = malloc((size_t)n * (size_t)(m + 1) + 1);
    size_t len = 0;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) out[len++] = (char)('0' + g[i * m + j]);
        out[len++] = '\n';
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(g);
    return 0;
}
