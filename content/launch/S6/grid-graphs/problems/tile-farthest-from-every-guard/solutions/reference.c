#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* floor holds n strings of m characters, . # or G. Returns the longest wait, or -1. */
int worst_wait(int n, int m, char** floor) {
    int total = n * m, tail = 0, worst = 0;
    int* dist = (int*)malloc(total * sizeof(int));
    int* queue = (int*)malloc(total * sizeof(int));
    for (int v = 0; v < total; v++) {
        dist[v] = -1;
        if (floor[v / m][v % m] == 'G') {
            dist[v] = 0;
            queue[tail++] = v;
        }
    }
    int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    for (int head = 0; head < tail; head++) {
        int v = queue[head];
        for (int d = 0; d < 4; d++) {
            int a = v / m + dr[d], b = v % m + dc[d];
            if (a >= 0 && a < n && b >= 0 && b < m && floor[a][b] != '#' && dist[a * m + b] < 0) {
                dist[a * m + b] = dist[v] + 1;
                queue[tail++] = a * m + b;
            }
        }
    }
    for (int v = 0; v < total; v++) {
        if (floor[v / m][v % m] != '.') continue;
        if (dist[v] < 0) {
            worst = -1;
            break;
        }
        if (dist[v] > worst) worst = dist[v];
    }
    free(dist);
    free(queue);
    return worst;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    char** floor = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        floor[i] = (char*)malloc(m + 1);
        scanf("%s", floor[i]);
    }
    printf("%d\n", worst_wait(n, m, floor));
    return 0;
}
