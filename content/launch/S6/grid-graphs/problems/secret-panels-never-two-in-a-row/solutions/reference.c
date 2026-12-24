#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* rows holds n strings of m characters. Returns the fewest steps, or -1. */
int shortest_sneak(int n, int m, char** rows, int k) {
    int wide = k + 1, total = n * m * wide, tail = 0, answer = -1;
    int* dist = (int*)malloc(total * sizeof(int));
    int* queue = (int*)malloc(total * sizeof(int));
    for (int s = 0; s < total; s++) dist[s] = -1;
    for (int v = 0; v < n * m; v++) {
        if (rows[v / m][v % m] == 'S') {
            dist[v * wide] = 0;
            queue[tail++] = v * wide;
        }
    }
    int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    for (int head = 0; head < tail; head++) {
        int state = queue[head], v = state / wide, used = state % wide;
        if (rows[v / m][v % m] == 'E') {
            answer = dist[state];
            break;
        }
        for (int d = 0; d < 4; d++) {
            int a = v / m + dr[d], b = v % m + dc[d];
            if (a < 0 || a >= n || b < 0 || b >= m) continue;
            int wall = rows[a][b] == '#';
            if (wall && (rows[v / m][v % m] == '#' || used == k)) continue;
            int nxt = (a * m + b) * wide + used + wall;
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
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    char** rows = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        rows[i] = (char*)malloc(m + 1);
        scanf("%s", rows[i]);
    }
    printf("%d\n", shortest_sneak(n, m, rows, k));
    return 0;
}
