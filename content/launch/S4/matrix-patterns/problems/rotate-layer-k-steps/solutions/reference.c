#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m;
    long long k;
    if (scanf("%d %d %lld", &n, &m, &k) != 3) return 0;
    int *g = malloc(sizeof(int) * (size_t)n * (size_t)m);   /* g[i * m + j] */
    for (int i = 0; i < n * m; i++) scanf("%d", &g[i]);
    int cap = 2 * (n + m);
    int *pos = malloc(sizeof(int) * (size_t)cap);   /* flat index of place p of the ring */
    int *ring = malloc(sizeof(int) * (size_t)cap);
    int rings = ((n < m ? n : m) + 1) / 2;
    for (int t = 0; t < rings; t++) {
        int top = t, left = t, bottom = n - 1 - t, right = m - 1 - t, L = 0;
        for (int j = left; j <= right; j++) pos[L++] = top * m + j;
        for (int i = top + 1; i <= bottom; i++) pos[L++] = i * m + right;
        if (top < bottom)
            for (int j = right - 1; j >= left; j--) pos[L++] = bottom * m + j;
        if (left < right)
            for (int i = bottom - 1; i > top; i--) pos[L++] = i * m + left;
        for (int p = 0; p < L; p++) ring[p] = g[pos[p]];
        int s = (int)(k % L);
        for (int p = 0; p < L; p++) g[pos[p]] = ring[(p - s + L) % L];
    }
    char *out = malloc((size_t)n * (size_t)m * 3 + 16);
    size_t len = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++)
            len += (size_t)sprintf(out + len, j + 1 < m ? "%d " : "%d\n", g[i * m + j]);
    fwrite(out, 1, len, stdout);
    free(out); free(ring); free(pos); free(g);
    return 0;
}
