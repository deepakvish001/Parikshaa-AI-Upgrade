#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write the n*n characters row by row into board and return 1, or return 0 when impossible. */
int chief_keepers(int n, int k, char* board) {
    static const char* odd[] = {"0"};
    static const char* four[] = {"01001", "00010", "11000", "10100", "01110"};
    static const char* six[] = {"000011", "100101", "110000", "101000", "011100", "001110"};
    if (k == 2 || (k == 4 && n == 4)) return 0;
    const char** start = odd;
    int size = 1, core = k;
    if (k == 4) {
        start = four, size = 5, core = 5;
    } else if (k % 2 == 0) {
        start = six, size = 6;
    }
    memset(board, '0', (size_t)n * n);
    for (int i = 0; i < size; i++) memcpy(board + i * n, start[i], size);
    for (; size < core; size += 2) {
        int a = size, b = size + 1;
        board[a * n + b] = '1';
        for (int i = 0; i < size; i++) board[i * n + a] = board[b * n + i] = '1';
    }
    for (int j = size; j < n; j++)
        for (int i = 0; i < j; i++) board[i * n + j] = '1';
    return 1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char* board = (char*)malloc(500 * 500);
    while (t--) {
        int n, k;
        if (scanf("%d %d", &n, &k) != 2) break;
        if (!chief_keepers(n, k, board)) {
            printf("NO\n");
            continue;
        }
        printf("YES\n");
        for (int i = 0; i < n; i++) printf("%.*s\n", n, board + i * n);
    }
    free(board);
    return 0;
}
