#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* rows holds n strings of m characters. Writes row, column and steps into answer. */
void nearest_treasure(int n, int m, char** rows, int* answer) {
    int total = n * m, tail = 0, best = -1;
    int* dist = (int*)malloc(total * sizeof(int));
    int* queue = (int*)malloc(total * sizeof(int));
    for (int v = 0; v < total; v++) {
        dist[v] = -1;
        if (rows[v / m][v % m] == '@') {
            dist[v] = 0;
            queue[tail++] = v;
        }
    }
    int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    for (int head = 0; head < tail; head++) {
        int v = queue[head];
        for (int d = 0; d < 4; d++) {
            int a = v / m + dr[d], b = v % m + dc[d];
            if (a >= 0 && a < n && b >= 0 && b < m && rows[a][b] != '#' && dist[a * m + b] < 0) {
                dist[a * m + b] = dist[v] + 1;
                queue[tail++] = a * m + b;
            }
        }
    }
    for (int v = 0; v < total; v++)
        if (rows[v / m][v % m] == 'T' && dist[v] >= 0 && (best < 0 || dist[v] < dist[best])) best = v;
    answer[0] = best < 0 ? -1 : best / m + 1;
    answer[1] = best < 0 ? -1 : best % m + 1;
    answer[2] = best < 0 ? -1 : dist[best];
    free(dist);
    free(queue);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    char** rows = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        rows[i] = (char*)malloc(m + 1);
        scanf("%s", rows[i]);
    }
    int answer[3];
    nearest_treasure(n, m, rows, answer);
    printf("%d %d %d\n", answer[0], answer[1], answer[2]);
    return 0;
}
