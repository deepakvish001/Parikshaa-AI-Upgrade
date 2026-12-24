#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* board holds n strings of m characters, . # S or E. Returns the fewest moves, or -1. */
int fewest_moves(int n, int m, char** board) {
    int states = 2 * n * m, tail = 0, answer = -1;
    int dr[2][4] = {{1, -1, 0, 0}, {1, 1, -1, -1}};
    int dc[2][4] = {{0, 0, 1, -1}, {1, -1, 1, -1}};
    int* dist = (int*)malloc(states * sizeof(int));
    int* queue = (int*)malloc(states * sizeof(int));
    for (int i = 0; i < states; i++) dist[i] = -1;
    for (int v = 0; v < n * m; v++) {
        if (board[v / m][v % m] == 'S') {
            dist[2 * v] = 0;
            queue[tail++] = 2 * v;
        }
    }
    for (int head = 0; head < tail && answer < 0; head++) {
        int state = queue[head], v = state / 2, parity = state % 2;
        for (int d = 0; d < 4; d++) {
            int a = v / m + dr[parity][d], b = v % m + dc[parity][d];
            if (a < 0 || a >= n || b < 0 || b >= m || board[a][b] == '#') continue;
            int nxt = 2 * (a * m + b) + 1 - parity;
            if (dist[nxt] >= 0) continue;
            dist[nxt] = dist[state] + 1;
            if (board[a][b] == 'E') {
                answer = dist[nxt];
                break;
            }
            queue[tail++] = nxt;
        }
    }
    free(dist);
    free(queue);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    char** board = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        board[i] = (char*)malloc(m + 1);
        scanf("%s", board[i]);
    }
    printf("%d\n", fewest_moves(n, m, board));
    return 0;
}
