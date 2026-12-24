#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_seats(int r, int c, int g[][8]) {
    int masks[256], n = 0;
    for (int m = 0; m < (1 << c); m++)
        if (!(m & (m >> 1) & (m >> 2))) masks[n++] = m;
    int best[256], cur[256];
    for (int t = 0; t < n; t++) best[t] = -1;
    best[0] = 0;
    for (int i = 0; i < r; i++) {
        for (int t = 0; t < n; t++) {
            int m = masks[t], value = 0, ok = 1;
            for (int j = 0; j < c; j++)
                if (m >> j & 1) {
                    if (g[i][j] < 0) ok = 0;
                    value += g[i][j];
                }
            cur[t] = -1;
            if (!ok) continue;
            int top = -1;
            for (int k = 0; k < n; k++)
                if (!(masks[k] & (m << 1)) && !(masks[k] & (m >> 1)) && best[k] > top) top = best[k];
            cur[t] = top + value;
        }
        for (int t = 0; t < n; t++) best[t] = cur[t];
    }
    int answer = 0;
    for (int t = 0; t < n; t++)
        if (best[t] > answer) answer = best[t];
    return answer;
}

int main(void) {
    static int g[200][8];
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) scanf("%d", &g[i][j]);
    printf("%d\n", best_seats(r, c, g));
    return 0;
}
