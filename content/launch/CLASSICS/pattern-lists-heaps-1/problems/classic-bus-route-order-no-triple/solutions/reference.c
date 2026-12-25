#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return a new string (longest possible) with at most a 'a', b 'b', c 'c' and no three equal letters in a row. */
char* longest_board(int a, int b, int c) {
    int left[3] = {a, b, c};
    char* board = (char*)malloc((size_t)a + b + c + 1);
    int m = 0;
    while (1) {
        int pick = -1;
        for (int i = 0; i < 3; i++) {
            int blocked = m >= 2 && board[m - 1] == 'a' + i && board[m - 2] == 'a' + i;
            if (left[i] > 0 && !blocked && (pick < 0 || left[i] > left[pick])) pick = i;
        }
        if (pick < 0) break;
        board[m++] = (char)('a' + pick);
        left[pick]--;
    }
    board[m] = '\0';
    return board;
}

int main(void) {
    int a, b, c;
    if (scanf("%d %d %d", &a, &b, &c) != 3) return 0;
    char* board = longest_board(a, b, c);
    puts(board);
    free(board);
    return 0;
}
