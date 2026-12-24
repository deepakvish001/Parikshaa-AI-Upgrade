#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the wasted money and writes the bill. */
int best_route(int n, int m, int k, int fee[][100], int* out_bill) {
    const int inf = 2000000000;
    static int table[100][50];
    int here[50];
    for (int c = 0; c < m; c++)
        for (int i = 0; i < k; i++) table[c][i] = inf;
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) {
            for (int i = 0; i < k; i++) here[i] = inf;
            if (r == 0 && c == 0) here[fee[0][0] % k] = fee[0][0];
            for (int left = 0; left < k; left++) {
                int best = table[c][left];
                if (c > 0 && table[c - 1][left] < best) best = table[c - 1][left];
                if (best < inf) {
                    int bill = best + fee[r][c];
                    if (bill < here[bill % k]) here[bill % k] = bill;
                }
            }
            for (int i = 0; i < k; i++) table[c][i] = here[i];
        }
    }
    for (int waste = 0; waste < k; waste++) {
        int bill = table[m - 1][(k - waste) % k];
        if (bill < inf) {
            *out_bill = bill;
            return waste;
        }
    }
    *out_bill = 0;
    return 0;
}

int main(void) {
    static int fee[100][100];
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) scanf("%d", &fee[i][j]);
    int bill;
    int waste = best_route(n, m, k, fee, &bill);
    printf("%d %d\n", waste, bill);
    return 0;
}
