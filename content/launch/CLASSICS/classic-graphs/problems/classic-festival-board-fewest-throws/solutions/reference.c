#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* board[r * n + c] is row r, column c; row 0 is the top. Return the fewest throws, or -1. */
int min_throws(int n, const int* board) {
    int last = n * n;
    int* throws = (int*)malloc((last + 1) * sizeof(int));
    int* order = (int*)malloc((last + 1) * sizeof(int));
    for (int i = 0; i <= last; i++) throws[i] = -1;
    throws[1] = 0;
    order[0] = 1;
    int count = 1;
    for (int at = 0; at < count; at++) {
        int square = order[at];
        for (int step = square + 1; step <= square + 6 && step <= last; step++) {
            int row = (step - 1) / n, col = (step - 1) % n;
            if (row % 2 == 1) col = n - 1 - col;
            int jump = board[(n - 1 - row) * n + col];
            int to = jump == -1 ? step : jump;
            if (throws[to] == -1) {
                throws[to] = throws[square] + 1;
                order[count++] = to;
            }
        }
    }
    int answer = throws[last];
    free(throws);
    free(order);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* board = (int*)malloc((size_t)n * n * sizeof(int));
    for (int i = 0; i < n * n; i++)
        if (scanf("%d", &board[i]) != 1) return 0;
    printf("%d\n", min_throws(n, board));
    free(board);
    return 0;
}
