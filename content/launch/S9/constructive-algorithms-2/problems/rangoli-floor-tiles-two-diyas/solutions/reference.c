#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write the r*c characters row by row into board; return 0 when there is no way. */
int lay_tiles(int r, int c, int r1, int c1, int r2, int c2, char* board) {
    static int path[200005];
    int total = r * c, size = 0;
    int one = (r1 - 1) * c + c1 - 1, two = (r2 - 1) * c + c2 - 1;
    int low = one < two ? one : two, high = one + two - low, cut = 0;
    if (r == 1 || c == 1) {
        for (int i = 0; i < total; i++) path[size++] = i;
        if (low % 2 || (high - low - 1) % 2 || (total - 1 - high) % 2) return 0;
    } else {
        if (total % 2 || (r1 + c1 + r2 + c2) % 2 == 0) return 0;
        int flip = r % 2 == 1;
        int a = flip ? c : r, b = flip ? r : c;
        for (int j = 0; j < b; j++) path[size++] = flip ? j * c : j;
        for (int i = 1; i < a; i++)
            for (int k = 1; k < b; k++) {
                int j = i % 2 == 1 ? b - k : k;
                path[size++] = flip ? j * c + i : i * c + j;
            }
        for (int i = a - 1; i > 0; i--) path[size++] = flip ? i : i * c;
        while (path[cut] != low) cut++;
        cut++;
    }
    for (int i = 0; i < total; i++) board[i] = '*';
    int half = -1;
    for (int k = 0; k < total; k++) {
        int cell = path[(cut + k) % total];
        if (cell == one || cell == two) continue;
        if (half < 0) {
            half = cell;
            continue;
        }
        int d = cell - half;
        if (d == 1 && c > 1) board[half] = 'R', board[cell] = 'L';
        else if (d == -1 && c > 1) board[half] = 'L', board[cell] = 'R';
        else if (d > 0) board[half] = 'D', board[cell] = 'U';
        else board[half] = 'U', board[cell] = 'D';
        half = -1;
    }
    return 1;
}

int main(void) {
    static char board[200005];
    int r, c, r1, c1, r2, c2;
    if (scanf("%d %d %d %d %d %d", &r, &c, &r1, &c1, &r2, &c2) != 6) return 0;
    if (!lay_tiles(r, c, r1, c1, r2, c2, board)) {
        puts("NO");
        return 0;
    }
    puts("YES");
    for (int i = 0; i < r; i++) {
        fwrite(board + (long)i * c, 1, c, stdout);
        putchar('\n');
    }
    return 0;
}
