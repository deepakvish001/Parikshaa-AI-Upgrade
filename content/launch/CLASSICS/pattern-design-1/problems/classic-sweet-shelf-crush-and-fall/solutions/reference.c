#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* board holds height strings of width letters, top row first. Change it into the final shelf. */
void crush(int height, int width, char** board) {
    char* gone = (char*)malloc(height * width);
    while (1) {
        memset(gone, 0, height * width);
        int found = 0;
        for (int i = 0; i < height; i++) {
            for (int start = 0, j = 1; j <= width; j++) {
                if (j < width && board[i][j] == board[i][start]) continue;
                if (j - start >= 3 && board[i][start] != '.') {
                    found = 1;
                    for (int t = start; t < j; t++) gone[i * width + t] = 1;
                }
                start = j;
            }
        }
        for (int j = 0; j < width; j++) {
            for (int start = 0, i = 1; i <= height; i++) {
                if (i < height && board[i][j] == board[start][j]) continue;
                if (i - start >= 3 && board[start][j] != '.') {
                    found = 1;
                    for (int t = start; t < i; t++) gone[t * width + j] = 1;
                }
                start = i;
            }
        }
        if (!found) break;
        for (int j = 0; j < width; j++) {
            int write = height - 1;
            for (int i = height - 1; i >= 0; i--) {
                if (!gone[i * width + j] && board[i][j] != '.') board[write--][j] = board[i][j];
            }
            while (write >= 0) board[write--][j] = '.';
        }
    }
    free(gone);
}

int main(void) {
    int height, width;
    if (scanf("%d %d", &height, &width) != 2) return 0;
    char** board = (char**)malloc(height * sizeof(char*));
    for (int i = 0; i < height; i++) {
        board[i] = (char*)malloc(width + 1);
        if (scanf("%s", board[i]) != 1) return 0;
    }
    crush(height, width, board);
    for (int i = 0; i < height; i++) puts(board[i]);
    return 0;
}
