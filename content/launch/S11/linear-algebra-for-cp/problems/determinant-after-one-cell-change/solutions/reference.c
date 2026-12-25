#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

static long long power_mod(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

static long long rows[150][300], minor_rows[150][300], cof[150][150];

/* Gauss-Jordan on the first cols columns; returns the signed product of the pivots and fills pivots. */
static long long reduce_rows(long long g[][300], int height, int width, int cols, int* pivots, int* rank) {
    long long det = 1;
    int r = 0;
    for (int c = 0; c < cols; c++) {
        int pick = r;
        while (pick < height && g[pick][c] == 0) pick++;
        if (pick == height) continue;
        if (pick != r) {
            for (int j = 0; j < width; j++) {
                long long t = g[r][j];
                g[r][j] = g[pick][j];
                g[pick][j] = t;
            }
            det = (MOD - det) % MOD;
        }
        det = det * g[r][c] % MOD;
        long long inv = power_mod(g[r][c], MOD - 2);
        for (int j = 0; j < width; j++) g[r][j] = g[r][j] * inv % MOD;
        for (int k = 0; k < height; k++) {
            long long f = g[k][c];
            if (f == 0 || k == r) continue;
            for (int j = c; j < width; j++) g[k][j] = (g[k][j] + (MOD - f) * g[r][j]) % MOD;
        }
        pivots[r++] = c;
    }
    *rank = r;
    return det;
}

/* a holds n * n numbers, changes holds q triples i j v. Writes q results into out. */
void changed_determinants(int n, const long long* a, int q, const int* changes, long long* out) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) rows[i][j] = a[i * n + j], rows[i][n + j] = i == j;
    }
    int pivots[150], found[150], rank, other;
    long long det = reduce_rows(rows, n, 2 * n, n, pivots, &rank);
    if (rank == n) {
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) cof[i][j] = det * rows[j][n + i] % MOD;
    } else {
        det = 0;
        if (rank == n - 1) {
            int free_col = 0;
            while (free_col < rank && pivots[free_col] == free_col) free_col++;
            long long x[150] = {0}, y[150];
            for (int i = 0; i < n; i++) y[i] = rows[n - 1][n + i];
            x[free_col] = 1;
            for (int k = 0; k < rank; k++) x[pivots[k]] = (MOD - rows[k][free_col]) % MOD;
            int i0 = 0;
            while (y[i0] == 0) i0++;
            for (int i = 0, mi = 0; i < n; i++) {
                if (i == i0) continue;
                for (int j = 0, mj = 0; j < n; j++)
                    if (j != free_col) minor_rows[mi][mj++] = a[i * n + j];
                mi++;
            }
            long long value = reduce_rows(minor_rows, n - 1, n - 1, n - 1, found, &other);
            if (other < n - 1) value = 0;
            if ((i0 + free_col) % 2) value = (MOD - value) % MOD;
            long long scale = value * power_mod(y[i0], MOD - 2) % MOD;
            for (int i = 0; i < n; i++)
                for (int j = 0; j < n; j++) cof[i][j] = scale * y[i] % MOD * x[j] % MOD;
        }
    }
    for (int k = 0; k < q; k++) {
        int i = changes[3 * k] - 1, j = changes[3 * k + 1] - 1;
        out[k] = (det + (changes[3 * k + 2] - a[i * n + j] + MOD) % MOD * cof[i][j]) % MOD;
    }
}

int main(void) {
    static long long a[150 * 150], out[20000];
    static int changes[60000];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n * n; i++) scanf("%lld", &a[i]);
    for (int i = 0; i < 3 * q; i++) scanf("%d", &changes[i]);
    changed_determinants(n, a, q, changes, out);
    for (int k = 0; k < q; k++) printf("%lld ", out[k]);
    printf("\n");
    return 0;
}
