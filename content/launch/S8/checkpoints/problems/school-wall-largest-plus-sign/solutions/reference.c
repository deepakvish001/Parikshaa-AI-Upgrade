#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* wall[i] is row i. Writes tiles, row and column (from 1) into out. */
void biggest_plus(int r, int c, char wall[][601], int out[3]) {
    static int size[600][600];
    for (int i = 0; i < r; i++) {
        int run = 0;
        for (int j = 0; j < c; j++) {
            run = wall[i][j] == '.' ? run + 1 : 0;
            size[i][j] = run;
        }
        run = 0;
        for (int j = c - 1; j >= 0; j--) {
            run = wall[i][j] == '.' ? run + 1 : 0;
            if (run < size[i][j]) size[i][j] = run;
        }
    }
    for (int j = 0; j < c; j++) {
        int run = 0;
        for (int i = 0; i < r; i++) {
            run = wall[i][j] == '.' ? run + 1 : 0;
            if (run < size[i][j]) size[i][j] = run;
        }
        run = 0;
        for (int i = r - 1; i >= 0; i--) {
            run = wall[i][j] == '.' ? run + 1 : 0;
            if (run < size[i][j]) size[i][j] = run;
        }
    }
    int best = 0;
    out[1] = out[2] = 0;
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++)
            if (size[i][j] > best) {
                best = size[i][j];
                out[1] = i + 1;
                out[2] = j + 1;
            }
    out[0] = best ? 4 * best - 3 : 0;
}

int main(void) {
    static char wall[600][601];
    int r, c, out[3];
    if (scanf("%d %d", &r, &c) != 2) return 0;
    for (int i = 0; i < r; i++) scanf("%600s", wall[i]);
    biggest_plus(r, c, wall, out);
    printf("%d %d %d\n", out[0], out[1], out[2]);
    return 0;
}
