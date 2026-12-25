#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const int ORDER[4] = {0, 1, 3, 2};

/* which base line stands at each place, so that line `have` stands at `want` */
int* arrange(int size, int want, int have) {
    int* line = (int*)malloc(size * sizeof(int));
    int other = 0;
    for (int i = 0; i < size; i++) {
        line[i] = i ^ ((want ^ have) & 1);
        if (line[i] == have) other = i;
    }
    int t = line[want];
    line[want] = line[other];
    line[other] = t;
    return line;
}

/* r and c start at 1. Write the number of row i, column j (from 0) to board[i * m + j]. */
void magic_board(int n, int m, int r, int c, int x, int* board) {
    if (m % 4 != 0) {
        int* turned = (int*)malloc((size_t)n * m * sizeof(int));
        magic_board(m, n, c, r, x, turned);
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) board[i * m + j] = turned[j * n + i];
        free(turned);
        return;
    }
    int half = n * m / 2;
    int big = x > half;
    int far = big ? x - half - 1 : half - x;
    int col = far % m;
    col = col - col % 4 + ORDER[col % 4];
    int row = far / m * 2 + (big ? col % 2 : 1 - col % 2);
    int* rows = arrange(n, r - 1, row);
    int* cols = arrange(m, c - 1, col);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            int a = rows[i], b = cols[j];
            far = a / 2 * m + b - b % 4 + ORDER[b % 4];
            board[i * m + j] = (a + b) % 2 == 0 ? half + far + 1 : half - far;
        }
    }
    free(rows);
    free(cols);
}

int main(void) {
    int n, m, r, c, x;
    if (scanf("%d %d %d %d %d", &n, &m, &r, &c, &x) != 5) return 0;
    int* board = (int*)calloc((size_t)n * m, sizeof(int));
    magic_board(n, m, r, c, x, board);
    for (int i = 0; i < n * m; i++) printf("%d%c", board[i], i % m == m - 1 ? '\n' : ' ');
    free(board);
    return 0;
}
