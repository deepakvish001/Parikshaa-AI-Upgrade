#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* board holds R rows of C characters 0 and 1. Returns the fewest lit lamps. */
int fewest_lit(int R, int C, int a, int b, char board[][305]) {
    int rows_short = b <= a;
    int s = rows_short ? b : a, len = rows_short ? a : b;
    int line[60] = {0};
    for (int i = 0; i < R; i++) {
        for (int j = 0; j < C; j++) {
            if (board[i][j] != '1') continue;
            if (rows_short) line[j % a] ^= 1 << (i % b);
            else line[i % b] ^= 1 << (j % a);
        }
    }
    int* cost = (int*)calloc(1 << s, sizeof(int));
    for (int x = 1; x < (1 << s); x++) cost[x] = cost[x >> 1] + (x & 1);
    for (int x = 0; x < (1 << s); x++) if (s - cost[x] < cost[x]) cost[x] = s - cost[x];
    int best = s * len;
    for (int flipped = 0; flipped < (1 << s); flipped++) {
        int lit = 0;
        for (int j = 0; j < len; j++) lit += cost[flipped ^ line[j]];
        if (lit < best) best = lit;
    }
    free(cost);
    return best;
}

static char board[305][305];

int main(void) {
    int R, C, a, b;
    if (scanf("%d %d %d %d", &R, &C, &a, &b) != 4) return 0;
    for (int i = 0; i < R; i++) scanf("%304s", board[i]);
    printf("%d\n", fewest_lit(R, C, a, b, board));
    return 0;
}
