#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* beans holds the field row by row (n * m numbers). Return the best total, or -1. */
int best_harvest(int n, int m, const int* beans, int low, int high) {
    if (low > m - 1) return -1;
    const int none = -1000000000;
    static int best[72][72], next[72][72];
    for (int a = 0; a < m + 2; a++)
        for (int b = 0; b < m + 2; b++) best[a][b] = next[a][b] = none;
    for (int a = 0; a < m; a++)
        for (int b = a + low; b < m && b - a <= high; b++) best[a + 1][b + 1] = beans[a] + beans[b];
    for (int i = 1; i < n; i++) {
        for (int a = 0; a < m; a++) {
            for (int b = a + low; b < m && b - a <= high; b++) {
                int top = none;
                for (int x = 0; x <= 2; x++)
                    for (int y = 0; y <= 2; y++)
                        if (best[a + x][b + y] > top) top = best[a + x][b + y];
                next[a + 1][b + 1] = top + beans[i * m + a] + beans[i * m + b];
            }
        }
        for (int a = 0; a < m + 2; a++)
            for (int b = 0; b < m + 2; b++) best[a][b] = next[a][b];
    }
    int answer = -1;
    for (int a = 0; a < m; a++)
        for (int b = a + low; b < m && b - a <= high; b++)
            if (best[a + 1][b + 1] > answer) answer = best[a + 1][b + 1];
    return answer;
}

int main(void) {
    int n, m, low, high;
    if (scanf("%d %d %d %d", &n, &m, &low, &high) != 4) return 0;
    static int beans[70 * 70];
    for (int i = 0; i < n * m; i++) scanf("%d", &beans[i]);
    printf("%d\n", best_harvest(n, m, beans, low, high));
    return 0;
}
