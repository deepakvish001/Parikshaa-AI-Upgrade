#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* ledger holds m rows of n + 1 numbers. Writes the suspects into out and returns their number. */
int suspect_lines(int m, int n, int p, const int* ledger, int* out) {
    static int rows[200][401], temp[401];
    int width = n + 1 + m;
    for (int i = 0; i < m; i++) {
        memset(rows[i], 0, sizeof(rows[i]));
        for (int j = 0; j <= n; j++) rows[i][j] = ledger[i * (n + 1) + j];
        rows[i][n + 1 + i] = 1;
    }
    int rank = 0;
    for (int col = 0; col < n; col++) {
        int pivot = rank;
        while (pivot < m && rows[pivot][col] == 0) pivot++;
        if (pivot == m) continue;
        memcpy(temp, rows[rank], sizeof(temp));
        memcpy(rows[rank], rows[pivot], sizeof(temp));
        memcpy(rows[pivot], temp, sizeof(temp));
        int inv = 1;
        for (int b = rows[rank][col], e = p - 2; e > 0; e >>= 1, b = b * b % p)
            if (e & 1) inv = inv * b % p;
        for (int r = rank + 1; r < m; r++) {
            int f = rows[r][col] * inv % p;
            if (f == 0) continue;
            int g = p - f;
            for (int j = col; j < width; j++) rows[r][j] = (rows[r][j] + g * rows[rank][j]) % p;
        }
        rank++;
    }
    int bad = -1;
    for (int r = rank; r < m && bad < 0; r++)
        if (rows[r][n]) bad = r;
    int k = 0;
    for (int i = 0; i < m; i++) {
        int ok = 1;
        if (bad >= 0) {
            int c = n + 1 + i;
            ok = rows[bad][c] != 0;
            for (int r = rank; r < m && ok; r++)
                ok = rows[r][n] * rows[bad][c] % p == rows[bad][n] * rows[r][c] % p;
        }
        if (ok) out[k++] = i + 1;
    }
    return k;
}

int main(void) {
    static int ledger[200 * 201], out[200];
    int m, n, p;
    if (scanf("%d %d %d", &m, &n, &p) != 3) return 0;
    for (int i = 0; i < m * (n + 1); i++) scanf("%d", &ledger[i]);
    int k = suspect_lines(m, n, p, ledger, out);
    printf("%d", k);
    for (int i = 0; i < k; i++) printf(" %d", out[i]);
    printf("\n");
    return 0;
}
