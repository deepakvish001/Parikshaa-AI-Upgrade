#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int coolest_peak(int n, int m, int temp[][300]) {
    int peak[300];
    for (int c = 0; c < m; c++) peak[c] = 10000000;
    peak[0] = 0;
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) {
            int before = peak[c];
            if (c > 0 && peak[c - 1] < before) before = peak[c - 1];
            peak[c] = temp[r][c] > before ? temp[r][c] : before;
        }
    }
    return peak[m - 1];
}

int main(void) {
    static int temp[300][300];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) scanf("%d", &temp[i][j]);
    printf("%d\n", coolest_peak(n, m, temp));
    return 0;
}
