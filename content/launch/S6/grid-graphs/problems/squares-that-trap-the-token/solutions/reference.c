#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* board holds n strings of m characters, . or #. Returns the number of trap squares. */
int trapped_squares(int n, int m, char** board) {
    int total = n * m, top = 0, traps = 0;
    char* open = (char*)malloc(total);
    int* todo = (int*)malloc(total * sizeof(int));
    for (int v = 0; v < total; v++) {
        int r = v / m, c = v % m;
        open[v] = board[r][c] == '.';
        if (open[v] && (r == 0 || r == n - 1 || c == 0 || c == m - 1)) {
            open[v] = 0;
            todo[top++] = v;
        }
    }
    int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    while (top > 0) {
        int v = todo[--top];
        for (int d = 0; d < 4; d++) {
            int a = v / m + dr[d], b = v % m + dc[d];
            if (a >= 0 && a < n && b >= 0 && b < m && open[a * m + b]) {
                open[a * m + b] = 0;
                todo[top++] = a * m + b;
            }
        }
    }
    for (int v = 0; v < total; v++) traps += open[v];
    free(open);
    free(todo);
    return traps;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    char** board = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        board[i] = (char*)malloc(m + 1);
        scanf("%s", board[i]);
    }
    printf("%d\n", trapped_squares(n, m, board));
    return 0;
}
