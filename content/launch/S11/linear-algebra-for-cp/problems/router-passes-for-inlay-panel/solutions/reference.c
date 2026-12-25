#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* panel[i] holds a row of '0' and '1'. Writes the passes into rows and cols and returns their number. */
int router_passes(int n, int m, char panel[][501], char rows[][501], char cols[][501]) {
    static unsigned long long basis[500][8], member[500][8];
    static int id[500];
    for (int j = 0; j < m; j++) id[j] = -1;
    int k = 0;
    for (int i = 0; i < n; i++) {
        unsigned long long v[8] = {0};
        for (int j = 0; j < m; j++)
            if (panel[i][j] == '1') v[j >> 6] |= 1ULL << (j & 63);
        for (int j = 0; j < m; j++) {
            if (!(v[j >> 6] >> (j & 63) & 1)) continue;
            if (id[j] >= 0) {
                for (int w = 0; w < 8; w++) v[w] ^= basis[j][w];
                member[i][id[j] >> 6] ^= 1ULL << (id[j] & 63);
                continue;
            }
            memcpy(basis[j], v, sizeof(v));
            id[j] = k;
            for (int c = 0; c < m; c++) cols[k][c] = v[c >> 6] >> (c & 63) & 1 ? '1' : '0';
            cols[k][m] = 0;
            member[i][k >> 6] |= 1ULL << (k & 63);
            k++;
            break;
        }
    }
    for (int t = 0; t < k; t++) {
        for (int i = 0; i < n; i++) rows[t][i] = member[i][t >> 6] >> (t & 63) & 1 ? '1' : '0';
        rows[t][n] = 0;
    }
    return k;
}

int main(void) {
    static char panel[500][501], rows[500][501], cols[500][501];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%500s", panel[i]);
    int k = router_passes(n, m, panel, rows, cols);
    printf("%d\n", k);
    for (int t = 0; t < k; t++) printf("%s %s\n", rows[t], cols[t]);
    return 0;
}
