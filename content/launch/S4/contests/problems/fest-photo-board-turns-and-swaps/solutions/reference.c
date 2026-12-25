#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the final board as one string: every row followed by a newline. */
char* final_board(char** board, int r, int c, int q, const char* kind, const int* x, const int* y) {
    int* rows = (int*)malloc(r * sizeof(int));
    int* cols = (int*)malloc(c * sizeof(int));
    for (int i = 0; i < r; i++) rows[i] = i;
    for (int j = 0; j < c; j++) cols[j] = j;
    int height = r, width = c, rows_back = 0, cols_back = 0, swapped = 0;
    for (int k = 0; k < q; k++) {
        if (kind[k] == 'T') {
            int* keep = rows;
            rows = cols;
            cols = keep;
            int size = height;
            height = width;
            width = size;
            int old = rows_back;
            rows_back = cols_back;
            cols_back = !old;
            swapped = !swapped;
        } else {
            int* line = kind[k] == 'R' ? rows : cols;
            int back = kind[k] == 'R' ? rows_back : cols_back;
            int length = kind[k] == 'R' ? height : width;
            int i = x[k] - 1, j = y[k] - 1;
            if (back) {
                i = length - 1 - i;
                j = length - 1 - j;
            }
            int t = line[i];
            line[i] = line[j];
            line[j] = t;
        }
    }
    char* answer = (char*)malloc((size_t)height * (width + 1) + 1);
    size_t at = 0;
    for (int i = 0; i < height; i++) {
        int a = rows[rows_back ? height - 1 - i : i];
        for (int j = 0; j < width; j++) {
            int b = cols[cols_back ? width - 1 - j : j];
            answer[at++] = swapped ? board[b][a] : board[a][b];
        }
        answer[at++] = '\n';
    }
    answer[at] = '\0';
    free(rows);
    free(cols);
    return answer;
}

int main(void) {
    int r, c, q;
    if (scanf("%d %d %d", &r, &c, &q) != 3) return 0;
    char** board = (char**)malloc(r * sizeof(char*));
    for (int i = 0; i < r; i++) {
        board[i] = (char*)malloc(c + 1);
        scanf("%s", board[i]);
    }
    char* kind = (char*)malloc(q);
    int* x = (int*)calloc(q, sizeof(int));
    int* y = (int*)calloc(q, sizeof(int));
    for (int k = 0; k < q; k++) {
        scanf(" %c", &kind[k]);
        if (kind[k] != 'T') scanf("%d %d", &x[k], &y[k]);
    }
    char* answer = final_board(board, r, c, q, kind, x, y);
    fputs(answer, stdout);
    free(answer);
    return 0;
}
