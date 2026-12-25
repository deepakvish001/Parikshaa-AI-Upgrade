#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* d[i * k + j] is the table. Writes the cable ends into eu and ev and returns the number of cables, 0 when impossible. */
int coast_network(int k, const int* d, int* eu, int* ev) {
    int* path = (int*)calloc((size_t)k * 151, sizeof(int));
    int m = 0, towers = k;
    path[0] = 1;
    for (int x = 1; x < k; x++) {
        int dx = d[x], shared = 0, base = 0;
        for (int y = 1; y < x; y++) {
            int s = dx + d[y] - d[x * k + y], g = s / 2;
            if (s % 2 != 0 || g < 1 || g >= dx || g >= d[y]) {
                free(path);
                return 0;
            }
            if (g > shared) shared = g, base = y;
        }
        int* walk = path + x * 151;
        for (int h = 0; h <= shared; h++) walk[h] = path[base * 151 + h];
        for (int h = shared + 1; h <= dx; h++) {
            int tower = h == dx ? x + 1 : ++towers;
            eu[m] = walk[h - 1];
            ev[m] = tower;
            m++;
            walk[h] = tower;
        }
    }
    for (int x = 1; x < k; x++)
        for (int y = 1; y < x; y++) {
            int g = (d[x] + d[y] - d[x * k + y]) / 2;
            if (path[x * 151 + g] != path[y * 151 + g] || path[x * 151 + g + 1] == path[y * 151 + g + 1]) m = 0, x = k - 1, y = x;
        }
    free(path);
    return m;
}

int main(void) {
    int k;
    if (scanf("%d", &k) != 1) return 0;
    int* d = (int*)malloc((size_t)k * k * sizeof(int));
    for (int i = 0; i < k * k; i++) scanf("%d", &d[i]);
    int* eu = (int*)malloc((size_t)k * 151 * sizeof(int));
    int* ev = (int*)malloc((size_t)k * 151 * sizeof(int));
    int m = coast_network(k, d, eu, ev);
    if (m == 0) {
        printf("NO\n");
    } else {
        printf("YES\n%d\n", m + 1);
        for (int i = 0; i < m; i++) printf("%d %d\n", eu[i], ev[i]);
    }
    free(d);
    free(eu);
    free(ev);
    return 0;
}
