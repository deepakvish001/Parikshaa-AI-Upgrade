#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int longest_shared(int k, const char* a, const char* b) {
    static int best[501][501], run[501][501];
    int n = strlen(a), m = strlen(b);
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++) {
            int top = best[i - 1][j] > best[i][j - 1] ? best[i - 1][j] : best[i][j - 1];
            if (a[i - 1] == b[j - 1]) {
                run[i][j] = run[i - 1][j - 1] + 1;
                for (int s = k; s <= run[i][j] && s < 2 * k; s++)
                    if (best[i - s][j - s] + s > top) top = best[i - s][j - s] + s;
            }
            best[i][j] = top;
        }
    return best[n][m];
}

int main(void) {
    static char a[502], b[502];
    int k;
    if (scanf("%d %500s %500s", &k, a, b) != 3) return 0;
    printf("%d\n", longest_shared(k, a, b));
    return 0;
}
