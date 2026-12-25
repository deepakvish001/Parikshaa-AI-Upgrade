#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* now and want hold R rows, w has R-1 rows of C-1 costs. Returns the smallest cost. */
long long cheapest_turns(int R, int C, char now[][305], char want[][305], int w[][305]) {
    long long total = 0;
    for (int i = 0; i + 1 < R; i++) {
        int gap = 0, sign = 1;
        for (int j = 0; j + 1 < C; j++) {
            gap += sign * ((now[i][j] == 'U') - (want[i][j] == 'U'));
            sign = -sign;
            total += (long long)w[i][j] * abs(gap);
        }
    }
    return total;
}

static char now[305][305], want[305][305];
static int w[305][305];

int main(void) {
    int R, C;
    if (scanf("%d %d", &R, &C) != 2) return 0;
    for (int i = 0; i < R; i++) scanf("%304s", now[i]);
    for (int i = 0; i < R; i++) scanf("%304s", want[i]);
    for (int i = 0; i + 1 < R; i++)
        for (int j = 0; j + 1 < C; j++) scanf("%d", &w[i][j]);
    printf("%lld\n", cheapest_turns(R, C, now, want, w));
    return 0;
}
