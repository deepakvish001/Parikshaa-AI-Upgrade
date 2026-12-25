#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* bills holds m rows of n + 1 numbers. Writes one answer per bill into out. */
void known_prices(int n, int m, const int* bills, int* out) {
    const int P = 10007;
    static int rows[100][101];
    char used[100] = {0};
    int known = 0;
    for (int k = 0; k < m; k++) {
        int row[101];
        memcpy(row, bills + (size_t)k * (n + 1), (n + 1) * sizeof(int));
        for (int c = 0; c < n; c++) {
            if (!used[c] || row[c] == 0) continue;
            int f = P - row[c];
            for (int j = 0; j <= n; j++) row[j] = (row[j] + f * rows[c][j]) % P;
        }
        int pivot = 0;
        while (pivot < n && row[pivot] == 0) pivot++;
        if (pivot == n) {
            out[k] = row[n] ? -1 : known;
            continue;
        }
        int inv = 1;
        for (int b = row[pivot], e = P - 2; e > 0; e >>= 1, b = b * b % P)
            if (e & 1) inv = inv * b % P;
        for (int j = 0; j <= n; j++) row[j] = row[j] * inv % P;
        for (int c = 0; c < n; c++) {
            if (!used[c] || rows[c][pivot] == 0) continue;
            int f = P - rows[c][pivot];
            for (int j = 0; j <= n; j++) rows[c][j] = (rows[c][j] + f * row[j]) % P;
        }
        memcpy(rows[pivot], row, (n + 1) * sizeof(int));
        used[pivot] = 1;
        known = 0;
        for (int c = 0; c < n; c++) {
            if (!used[c]) continue;
            int nonzero = 0;
            for (int j = 0; j < n; j++) nonzero += rows[c][j] != 0;
            if (nonzero == 1) known++;
        }
        out[k] = known;
    }
}

int main(void) {
    static int bills[1000 * 101];
    static int out[1000];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m * (n + 1); i++) scanf("%d", &bills[i]);
    known_prices(n, m, bills, out);
    for (int k = 0; k < m; k++) printf("%d ", out[k]);
    printf("\n");
    return 0;
}
