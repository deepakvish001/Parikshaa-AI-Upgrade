#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int board_size, asked = 0;
char board[605][605];

/* the colour of the bead in row r, column c */
char ask(int r, int c) {
    if (asked == 3 * board_size + 10) {
        printf("Too many questions\n");
        exit(0);
    }
    asked++;
    return board[r - 1][c - 1];
}


/* Write r, c and t to answer. Call ask(r, c) at most 3n + 10 times. */
void find_triangle(int n, int* answer) {
    /* TODO: your code here */
    answer[0] = answer[1] = answer[2] = 0;
}

int main(void) {
    int answer[3];
    if (scanf("%d", &board_size) != 1) return 0;
    for (int i = 0; i < board_size; i++)
        if (scanf("%604s", board[i]) != 1) return 0;
    find_triangle(board_size, answer);
    printf("%d %d %d\n", answer[0], answer[1], answer[2]);
    return 0;
}
