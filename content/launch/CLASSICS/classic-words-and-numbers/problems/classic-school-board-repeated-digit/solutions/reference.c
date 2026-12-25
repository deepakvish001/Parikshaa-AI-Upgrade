#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* board has 9 strings of length 9. Returns 1 if no group repeats a digit. */
int is_clean(char board[9][16]) {
    char rows[9][10] = {{0}}, cols[9][10] = {{0}}, boxes[9][10] = {{0}};
    for (int r = 0; r < 9; r++) {
        for (int c = 0; c < 9; c++) {
            if (board[r][c] == '.') continue;
            int digit = board[r][c] - '0';
            int box = r / 3 * 3 + c / 3;
            if (rows[r][digit] || cols[c][digit] || boxes[box][digit]) return 0;
            rows[r][digit] = cols[c][digit] = boxes[box][digit] = 1;
        }
    }
    return 1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        char board[9][16];
        for (int i = 0; i < 9; i++) {
            if (scanf("%15s", board[i]) != 1) return 0;
        }
        puts(is_clean(board) ? "YES" : "NO");
    }
    return 0;
}
