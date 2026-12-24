#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define NONE 1000000000000000000LL

static void join_tables(long long x[][40], int rows, long long y[][40], int v) {
    static long long z[40][40];
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < v; j++) z[i][j] = NONE;
        for (int m = 0; m < v; m++) {
            if (x[i][m] == NONE) continue;
            for (int j = 0; j < v; j++)
                if (y[m][j] != NONE && x[i][m] + y[m][j] < z[i][j]) z[i][j] = x[i][m] + y[m][j];
        }
    }
    for (int i = 0; i < rows; i++)
        for (int j = 0; j < v; j++) x[i][j] = z[i][j];
}

long long cheapest_taps(int v, int e, const int buttons[][3], int k) {
    static long long step[40][40], reach[1][40];
    for (int i = 0; i < v; i++) {
        reach[0][i] = i ? NONE : 0;
        for (int j = 0; j < v; j++) step[i][j] = NONE;
    }
    for (int i = 0; i < e; i++) {
        int a = buttons[i][0] - 1, b = buttons[i][1] - 1;
        if (buttons[i][2] < step[a][b]) step[a][b] = buttons[i][2];
    }
    while (k) {
        if (k & 1) join_tables(reach, 1, step, v);
        join_tables(step, v, step, v);
        k >>= 1;
    }
    return reach[0][v - 1] == NONE ? -1 : reach[0][v - 1];
}

int main(void) {
    int v, e, k;
    static int buttons[1600][3];
    if (scanf("%d %d %d", &v, &e, &k) != 3) return 0;
    for (int i = 0; i < e; i++) scanf("%d %d %d", &buttons[i][0], &buttons[i][1], &buttons[i][2]);
    printf("%lld\n", cheapest_taps(v, e, (const int(*)[3])buttons, k));
    return 0;
}
