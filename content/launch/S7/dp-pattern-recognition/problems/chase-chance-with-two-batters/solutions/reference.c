#include <stdio.h>
#include <stdlib.h>
#include <string.h>

double win_chance(int balls, int runs, const int* a, const int* b) {
    static double table[2][301][2];
    int cur = 0;
    for (int need = 0; need <= runs; need++) {
        table[0][need][0] = table[0][need][1] = need == 0;
        table[1][need][0] = table[1][need][1] = need == 0;
    }
    for (int ball = balls - 1; ball >= 0; ball--) {
        int over = ball % 6 == 5;
        for (int need = 1; need <= runs; need++) {
            for (int who = 0; who < 2; who++) {
                const int* p = who == 0 ? a : b;
                int stay = who ^ over;
                int two = need > 2 ? need - 2 : 0;
                int four = need > 4 ? need - 4 : 0;
                table[1 - cur][need][who] = (p[0] * table[cur][need][stay] + p[1] * table[cur][need - 1][stay ^ 1] + p[2] * table[cur][two][stay] + p[3] * table[cur][four][stay]) / 100.0;
            }
        }
        cur = 1 - cur;
    }
    return table[cur][runs][0];
}

int main(void) {
    int balls, runs, a[5], b[5];
    if (scanf("%d %d", &balls, &runs) != 2) return 0;
    for (int i = 0; i < 5; i++) scanf("%d", &a[i]);
    for (int i = 0; i < 5; i++) scanf("%d", &b[i]);
    printf("%.9f\n", win_chance(balls, runs, a, b));
    return 0;
}
