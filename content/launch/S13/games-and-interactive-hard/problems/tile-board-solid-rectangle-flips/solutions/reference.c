#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* nim product of two numbers below 256; half starts at 4 */
int product(int a, int b, int half) {
    if (a < 2 || b < 2) return a * b;
    int mask = (1 << half) - 1;
    int high = product(a >> half, b >> half, half / 2);
    int low = product(a & mask, b & mask, half / 2);
    int cross = product((a >> half) ^ (a & mask), (b >> half) ^ (b & mask), half / 2);
    return ((cross ^ low) << half) ^ low ^ product(high, 1 << (half - 1), half / 2);
}

/* a to the power 254 */
int inverse(int a) {
    int result = 1;
    for (int i = 0; i < 7; i++) {
        a = product(a, a, 4);
        result = product(result, a, 4);
    }
    return result;
}

/* board[r][c] is '#' (black) or '.' (white). Return the number of winning first moves. */
int winning_moves(int h, int w, char board[][260]) {
    int total = 0;
    for (int r = 1; r <= h; r++)
        for (int c = 1; c <= w; c++)
            if (board[r - 1][c - 1] == '#') total ^= product(r & -r, c & -c, 4);
    if (total == 0) return 0;
    int gray[256], back[256], partner[256], needed[256];
    for (int x = 0; x < 256; x++) {
        gray[x] = x ^ (x >> 1);
        back[gray[x]] = x;
    }
    for (int d = 1; d < 256; d++) partner[d] = product(total, inverse(d), 4);
    int moves = 0;
    for (int r = 1; r <= h; r++) {
        for (int s = 0; s < r; s++) needed[s] = partner[gray[r] ^ gray[s]];
        for (int c = 1; c <= w; c++) {
            if (board[r - 1][c - 1] != '#') continue;
            for (int s = 0; s < r; s++) moves += back[gray[c] ^ needed[s]] < c;
        }
    }
    return moves;
}

int main(void) {
    static char board[256][260];
    int h, w;
    if (scanf("%d %d", &h, &w) != 2) return 0;
    for (int i = 0; i < h; i++)
        if (scanf("%259s", board[i]) != 1) return 0;
    printf("%d\n", winning_moves(h, w, board));
    return 0;
}
