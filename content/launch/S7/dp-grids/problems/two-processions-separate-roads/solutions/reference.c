#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* boxes holds the town row by row (n * m numbers). Return the best total. */
int best_donations(int n, int m, const int* boxes) {
    const int none = -1000000000;
    static int best[71][71], next[71][71];
    for (int a = 0; a <= n; a++)
        for (int b = 0; b <= n; b++) best[a][b] = none;
    best[1][1] = boxes[0];
    for (int step = 1; step < n + m - 2; step++) {
        for (int a = 0; a <= n; a++)
            for (int b = 0; b <= n; b++) next[a][b] = none;
        int first = step - m + 1 > 0 ? step - m + 1 : 0;
        int last = n - 1 < step ? n - 1 : step;
        for (int a = first; a <= last; a++) {
            for (int b = a + 1; b <= last; b++) {
                int top = best[1][1];
                if (step > 1) {
                    top = best[a + 1][b + 1];
                    if (best[a][b + 1] > top) top = best[a][b + 1];
                    if (best[a + 1][b] > top) top = best[a + 1][b];
                    if (best[a][b] > top) top = best[a][b];
                }
                next[a + 1][b + 1] = top + boxes[a * m + step - a] + boxes[b * m + step - b];
            }
        }
        for (int a = 0; a <= n; a++)
            for (int b = 0; b <= n; b++) best[a][b] = next[a][b];
    }
    int top = none;
    for (int a = 0; a <= n; a++)
        for (int b = 0; b <= n; b++)
            if (best[a][b] > top) top = best[a][b];
    return top + boxes[n * m - 1];
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    static int boxes[70 * 70];
    for (int i = 0; i < n * m; i++) scanf("%d", &boxes[i]);
    printf("%d\n", best_donations(n, m, boxes));
    return 0;
}
