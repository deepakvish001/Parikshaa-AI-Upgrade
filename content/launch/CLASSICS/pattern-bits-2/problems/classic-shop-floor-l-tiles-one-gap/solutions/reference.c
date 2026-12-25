#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int number = 0;
static void fill_floor(int* board, int side, int top, int left, int size, int hole_row, int hole_col) {
    if (size == 1) return;
    int mine = ++number;
    int half = size / 2;
    for (int down = 0; down < 2; down++) {
        for (int across = 0; across < 2; across++) {
            int q_top = top + down * half, q_left = left + across * half;
            if (hole_row >= q_top && hole_row < q_top + half && hole_col >= q_left && hole_col < q_left + half) {
                fill_floor(board, side, q_top, q_left, half, hole_row, hole_col);
            } else {
                int row = top + half - 1 + down, col = left + half - 1 + across;
                board[row * side + col] = mine;
                fill_floor(board, side, q_top, q_left, half, row, col);
            }
        }
    }
}

/* board has side * side cells, row after row; r and c start at 1. */
void pave_floor(int k, int r, int c, int* board) {
    int side = 1 << k;
    board[(r - 1) * side + c - 1] = 0;
    fill_floor(board, side, 0, 0, side, r - 1, c - 1);
}

int main(void) {
    int k, r, c;
    if (scanf("%d %d %d", &k, &r, &c) != 3) return 0;
    int side = 1 << k;
    int* board = (int*)calloc((size_t)side * side, sizeof(int));
    pave_floor(k, r, c, board);
    for (int i = 0; i < side; i++) {
        for (int j = 0; j < side; j++) printf(j ? " %d" : "%d", board[i * side + j]);
        printf("\n");
    }
    free(board);
    return 0;
}
