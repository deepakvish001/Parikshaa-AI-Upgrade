#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* board has rows strings of cols characters. Change it to the board after the tap on (r, c). */
void open_cell(char** board, int rows, int cols, int r, int c) {
    if (board[r][c] == '*') {
        board[r][c] = 'X';
        return;
    }
    char* listed = (char*)calloc((size_t)rows * cols, 1);
    int* todo = (int*)malloc((size_t)rows * cols * sizeof(int));
    int top = 0;
    listed[r * cols + c] = 1;
    todo[top++] = r * cols + c;
    while (top > 0) {
        int cell = todo[--top];
        int i = cell / cols, j = cell % cols, crackers = 0;
        for (int a = i - 1; a <= i + 1; a++)
            for (int b = j - 1; b <= j + 1; b++)
                if (a >= 0 && a < rows && b >= 0 && b < cols && board[a][b] == '*') crackers++;
        board[i][j] = (char)('0' + crackers);
        if (crackers != 0) continue;
        for (int a = i - 1; a <= i + 1; a++) {
            for (int b = j - 1; b <= j + 1; b++) {
                if (a >= 0 && a < rows && b >= 0 && b < cols && !listed[a * cols + b]) {
                    listed[a * cols + b] = 1;
                    todo[top++] = a * cols + b;
                }
            }
        }
    }
    free(listed);
    free(todo);
}

int main(void) {
    int rows, cols, r, c;
    if (scanf("%d %d", &rows, &cols) != 2) return 0;
    char** board = (char**)malloc((size_t)rows * sizeof(char*));
    for (int i = 0; i < rows; i++) {
        board[i] = (char*)malloc((size_t)cols + 1);
        scanf("%s", board[i]);
    }
    scanf("%d %d", &r, &c);
    open_cell(board, rows, cols, r, c);
    for (int i = 0; i < rows; i++) puts(board[i]);
    for (int i = 0; i < rows; i++) free(board[i]);
    free(board);
    return 0;
}
