#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int most_kilos(int n, int m, int kg[][300]) {
    int best[300], nxt[300];
    for (int j = 0; j < m; j++) best[j] = kg[0][j];
    for (int i = 1; i < n; i++) {
        for (int j = 0; j < m; j++) {
            int above = best[j];
            if (j > 0 && best[j - 1] > above) above = best[j - 1];
            if (j + 1 < m && best[j + 1] > above) above = best[j + 1];
            nxt[j] = kg[i][j] + above;
        }
        for (int j = 0; j < m; j++) best[j] = nxt[j];
    }
    int answer = 0;
    for (int j = 0; j < m; j++)
        if (best[j] > answer) answer = best[j];
    return answer;
}

int main(void) {
    static int kg[300][300];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) scanf("%d", &kg[i][j]);
    printf("%d\n", most_kilos(n, m, kg));
    return 0;
}
