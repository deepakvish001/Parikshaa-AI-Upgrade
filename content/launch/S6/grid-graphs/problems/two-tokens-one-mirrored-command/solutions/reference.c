#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* rows holds n strings of m characters. Returns the fewest commands, or -1. */
int meet_moves(int n, int m, char** rows) {
    int size = n * m, tail = 0, answer = -1, first = 0, second = 0;
    int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1}, other[4] = {0, 1, 3, 2};
    int step[4][625];
    for (int v = 0; v < size; v++) {
        if (rows[v / m][v % m] == 'A') first = v;
        if (rows[v / m][v % m] == 'B') second = v;
        for (int d = 0; d < 4; d++) {
            int a = v / m + dr[d], b = v % m + dc[d];
            step[d][v] = (a >= 0 && a < n && b >= 0 && b < m && rows[a][b] != '#') ? a * m + b : v;
        }
    }
    int* dist = (int*)malloc(size * size * sizeof(int));
    int* queue = (int*)malloc(size * size * sizeof(int));
    for (int s = 0; s < size * size; s++) dist[s] = -1;
    queue[tail++] = first * size + second;
    dist[queue[0]] = 0;
    for (int head = 0; head < tail && answer < 0; head++) {
        int state = queue[head], a = state / size, b = state % size;
        for (int d = 0; d < 4; d++) {
            int x = step[d][a], y = step[other[d]][b];
            if (x == y) {
                answer = dist[state] + 1;
                break;
            }
            int nxt = x * size + y;
            if (dist[nxt] < 0) {
                dist[nxt] = dist[state] + 1;
                queue[tail++] = nxt;
            }
        }
    }
    free(dist);
    free(queue);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    char** rows = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        rows[i] = (char*)malloc(m + 1);
        scanf("%s", rows[i]);
    }
    printf("%d\n", meet_moves(n, m, rows));
    return 0;
}
