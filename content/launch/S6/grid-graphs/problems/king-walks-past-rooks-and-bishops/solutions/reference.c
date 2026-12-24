#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* rows holds n strings of m characters. Returns the fewest moves, or -1. */
int safe_walk(int n, int m, char** rows) {
    int total = n * m, tail = 0, answer = -1;
    int dr[8] = {1, -1, 0, 0, 1, 1, -1, -1}, dc[8] = {0, 0, 1, -1, 1, -1, 1, -1};
    char* danger = (char*)calloc(total, 1);
    char* lit = (char*)malloc(total);
    for (int d = 0; d < 8; d++) {
        char want = d < 4 ? 'R' : 'B';
        memset(lit, 0, total);
        for (int i = 0; i < n; i++) {
            int r = dr[d] >= 0 ? i : n - 1 - i, a = r - dr[d];
            if (a < 0 || a >= n) continue;
            for (int j = 0; j < m; j++) {
                int c = dc[d] >= 0 ? j : m - 1 - j, b = c - dc[d];
                if (b < 0 || b >= m) continue;
                char piece = rows[a][b];
                int hit = (piece == 'R' || piece == 'B') ? piece == want : lit[a * m + b];
                if (hit) lit[r * m + c] = danger[r * m + c] = 1;
            }
        }
    }
    int* dist = (int*)malloc(total * sizeof(int));
    int* queue = (int*)malloc(total * sizeof(int));
    for (int v = 0; v < total; v++) {
        dist[v] = -1;
        if (rows[v / m][v % m] == 'K') {
            dist[v] = 0;
            queue[tail++] = v;
        }
    }
    for (int head = 0; head < tail; head++) {
        int v = queue[head];
        if (rows[v / m][v % m] == 'E') {
            answer = dist[v];
            break;
        }
        for (int d = 0; d < 8; d++) {
            int a = v / m + dr[d], b = v % m + dc[d];
            if (a < 0 || a >= n || b < 0 || b >= m) continue;
            int u = a * m + b;
            if (dist[u] < 0 && !danger[u] && (rows[a][b] == '.' || rows[a][b] == 'E')) {
                dist[u] = dist[v] + 1;
                queue[tail++] = u;
            }
        }
    }
    free(danger);
    free(lit);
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
    printf("%d\n", safe_walk(n, m, rows));
    return 0;
}
