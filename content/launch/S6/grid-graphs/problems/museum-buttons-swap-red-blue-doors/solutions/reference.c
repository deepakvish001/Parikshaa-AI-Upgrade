#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* rows holds n strings of m characters. Returns the fewest steps, or -1. */
int fewest_steps(int n, int m, char** rows) {
    int total = 2 * n * m, tail = 0, answer = -1;
    int* dist = (int*)malloc(total * sizeof(int));
    int* queue = (int*)malloc(total * sizeof(int));
    for (int s = 0; s < total; s++) dist[s] = -1;
    for (int v = 0; v < n * m; v++) {
        if (rows[v / m][v % m] == 'S') {
            dist[2 * v] = 0;
            queue[tail++] = 2 * v;
        }
    }
    int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    for (int head = 0; head < tail; head++) {
        int state = queue[head], v = state / 2, swapped = state % 2;
        if (rows[v / m][v % m] == 'E') {
            answer = dist[state];
            break;
        }
        for (int d = 0; d < 4; d++) {
            int a = v / m + dr[d], b = v % m + dc[d];
            if (a < 0 || a >= n || b < 0 || b >= m) continue;
            char ch = rows[a][b];
            if (ch == '#' || (ch == 'R' && swapped) || (ch == 'B' && !swapped)) continue;
            int nxt = 2 * (a * m + b) + (swapped ^ (ch == '*' ? 1 : 0));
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
    printf("%d\n", fewest_steps(n, m, rows));
    return 0;
}
