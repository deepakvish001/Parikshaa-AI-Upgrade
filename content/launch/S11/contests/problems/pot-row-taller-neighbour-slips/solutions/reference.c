#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_rows(int n, const int* slips) {
    const long long mod = 998244353;
    static long long ways[3][1505], nw[3][1505];
    ways[0][0] = 1;
    for (int i = 0; i < n; i++) {
        int want = slips[i];
        memset(nw, 0, sizeof(nw));
        for (long long j = 0; j <= i; j++) {
            long long x = ways[0][j], y = ways[1][j], z = ways[2][j];
            if (want == -1 || want == 2) {
                nw[0][j + 1] += x * (j + 1);
                nw[1][j + 1] += y * j;
                if (j) nw[2][j + 1] += z * (j - 1);
            }
            if (want == -1 || want == 1) {
                if (j) {
                    nw[0][j] += x * (2 * j);
                    nw[1][j] += y * (2 * j - 1);
                    nw[2][j] += z * (2 * j - 2);
                }
                nw[1][j + 1] += 2 * x;
                nw[2][j + 1] += y;
            }
            if (want == -1 || want == 0) {
                if (j >= 2) {
                    nw[0][j - 1] += x * (j - 1);
                    nw[1][j - 1] += y * (j - 1);
                    nw[2][j - 1] += z * (j - 1);
                }
                if (j) {
                    nw[1][j] += 2 * x;
                    nw[2][j] += y;
                } else {
                    nw[2][1] += x;
                }
            }
        }
        for (int w = 0; w < 3; w++)
            for (int j = 0; j < n + 2; j++) ways[w][j] = nw[w][j] % mod;
    }
    return (int)ways[2][1];
}

int main(void) {
    static int slips[1505];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &slips[i]);
    printf("%d\n", count_rows(n, slips));
    return 0;
}
