#include <stdio.h>
#include <string.h>

void swap_days(char *board[], int x, int y) {
    if (board[x] != board[y]) {
        char keep[12];
        strcpy(keep, board[x]);
        strcpy(board[x], board[y]);
        strcpy(board[y], keep);
    }
}

int days_with(char *board[], int n, const char *dish) {
    int total = 0;
    for (int i = 0; i < n; i++)
        if (strcmp(board[i], dish) == 0) total++;
    return total;
}

int main(void) {
    static char card[50][12];
    char *board[2][100];
    int m, n, q;
    if (scanf("%d %d %d", &m, &n, &q) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%11s", card[i]);
    for (int b = 0; b < 2; b++)
        for (int i = 0; i < n; i++) {
            int c;
            scanf("%d", &c);
            board[b][i] = card[c - 1];
        }
    while (q-- > 0) {
        int kind, b;
        scanf("%d %d", &kind, &b);
        if (kind == 1) {
            int x, y;
            scanf("%d %d", &x, &y);
            swap_days(board[b - 1], x - 1, y - 1);
        } else if (kind == 2) {
            char word[12];
            scanf("%11s", word);
            printf("%d\n", days_with(board[b - 1], n, word));
        } else {
            int x;
            scanf("%d", &x);
            puts(board[b - 1][x - 1]);
        }
    }
    for (int b = 0; b < 2; b++) {
        for (int i = 0; i < n; i++) printf("%s%s", i ? " " : "", board[b][i]);
        putchar('\n');
    }
    return 0;
}
