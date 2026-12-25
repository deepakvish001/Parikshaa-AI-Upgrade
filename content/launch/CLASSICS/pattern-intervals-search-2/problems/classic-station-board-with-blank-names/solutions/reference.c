#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the line of every asked name, or -1, into answer. A blank line is "". */
void find_stations(int n, char (*board)[9], int q, char (*names)[9], int* answer) {
    int* named = (int*)malloc((n + 1) * sizeof(int));
    named[n] = n;
    for (int i = n - 1; i >= 0; i--) named[i] = board[i][0] ? i : named[i + 1];
    for (int k = 0; k < q; k++) {
        int low = 0, high = n - 1, where = -1;
        while (low <= high) {
            int mid = (low + high) / 2;
            int line = named[mid];
            if (line > high) {
                high = mid - 1;
                continue;
            }
            int order = strcmp(board[line], names[k]);
            if (order == 0) {
                where = line;
                break;
            }
            if (order < 0) low = line + 1;
            else high = mid - 1;
        }
        answer[k] = where;
    }
    free(named);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    char (*board)[9] = malloc(n * sizeof(*board));
    char (*names)[9] = malloc(q * sizeof(*names));
    int* answer = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) {
        scanf("%8s", board[i]);
        if (board[i][0] == '-') board[i][0] = '\0';
    }
    for (int i = 0; i < q; i++) scanf("%8s", names[i]);
    find_stations(n, board, q, names, answer);
    for (int i = 0; i < q; i++) printf("%s%d", i ? " " : "", answer[i]);
    printf("\n");
    free(board);
    free(names);
    free(answer);
    return 0;
}
