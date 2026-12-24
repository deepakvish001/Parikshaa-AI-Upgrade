#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* board has room for one more value; n values are filled. Adds x and returns its slot number. */
int add_wagon(int* board, int n, int x) {
    board[n] = x;
    int i = n;
    while (i > 0 && board[(i - 1) / 2] > board[i]) {
        int above = (i - 1) / 2;
        int held = board[i];
        board[i] = board[above];
        board[above] = held;
        i = above;
    }
    return i + 1;
}

int main(void) {
    int n, x;
    if (scanf("%d %d", &n, &x) != 2) return 0;
    int* board = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &board[i]);
    printf("%d\n", add_wagon(board, n, x));
    for (int i = 0; i <= n; i++) printf("%d ", board[i]);
    printf("\n");
    free(board);
    return 0;
}
