#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_ribbons(const char* t, const int* v, int k) {
    static int best[72][72][37];
    int n = (int)strlen(t);
    memset(best, -1, sizeof(best));
    for (int i = 0; i <= n; i++) best[i][i][0] = 0;
    for (int i = n - 1; i >= 0; i--) {
        for (int j = i + 1; j <= n; j++) {
            for (int c = 0; c <= k; c++) best[i][j][c] = best[i + 1][j][c];
            for (int m = i + 1; m < j; m++) {
                if (t[i] == t[m]) continue;
                for (int a = 0; a < k; a++) {
                    if (best[i + 1][m][a] < 0) continue;
                    for (int b = 0; a + b + 1 <= k; b++) {
                        if (best[m + 1][j][b] < 0) continue;
                        int value = v[i] * v[m] + best[i + 1][m][a] + best[m + 1][j][b];
                        if (value > best[i][j][a + b + 1]) best[i][j][a + b + 1] = value;
                    }
                }
            }
        }
    }
    return best[0][n][k];
}

int main(void) {
    static char t[75];
    int v[75];
    int n, k;
    if (scanf("%d %d %74s", &n, &k, t) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    printf("%d\n", best_ribbons(t, v, k));
    return 0;
}
