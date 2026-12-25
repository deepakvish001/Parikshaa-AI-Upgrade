#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int steps_with(int need, int n, int m, const char* cells, const int* danger, int start, int end, int* dist, int* todo) {
    if (danger[start] < need) return -1;
    for (int v = 0; v < n * m; v++) dist[v] = -1;
    dist[start] = 0;
    todo[0] = start;
    int tail = 1;
    int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1};
    for (int head = 0; head < tail; head++) {
        int v = todo[head];
        if (v == end) return dist[v];
        for (int d = 0; d < 4; d++) {
            int a = v / m + dr[d], b = v % m + dc[d], u = a * m + b;
            if (a >= 0 && a < n && b >= 0 && b < m && dist[u] < 0 && danger[u] >= need && cells[u] != '#') {
                dist[u] = dist[v] + 1;
                todo[tail++] = u;
            }
        }
    }
    return -1;
}
/* rows holds n strings of m characters. Writes safety and steps into answer. */
void safest_route(int n, int m, char** rows, int* answer) {
    int total = n * m, tail = 0, start = 0, end = 0;
    char* cells = (char*)malloc(total);
    int* danger = (int*)malloc(total * sizeof(int));
    int* queue = (int*)malloc(total * sizeof(int));
    int* dist = (int*)malloc(total * sizeof(int));
    for (int v = 0; v < total; v++) {
        cells[v] = rows[v / m][v % m];
        danger[v] = -1;
        if (cells[v] == 'S') start = v;
        if (cells[v] == 'E') end = v;
        if (cells[v] == 'X') {
            danger[v] = 0;
            queue[tail++] = v;
        }
    }
    int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1};
    for (int head = 0; head < tail; head++) {
        int v = queue[head];
        for (int d = 0; d < 4; d++) {
            int a = v / m + dr[d], b = v % m + dc[d], u = a * m + b;
            if (a >= 0 && a < n && b >= 0 && b < m && danger[u] < 0) {
                danger[u] = danger[v] + 1;
                queue[tail++] = u;
            }
        }
    }
    int low = 1, high = danger[start];
    answer[0] = answer[1] = -1;
    while (low <= high) {
        int mid = (low + high) / 2;
        int steps = steps_with(mid, n, m, cells, danger, start, end, dist, queue);
        if (steps >= 0) {
            answer[0] = mid;
            answer[1] = steps;
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    free(cells);
    free(danger);
    free(queue);
    free(dist);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    char** rows = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        rows[i] = (char*)malloc(m + 1);
        scanf("%s", rows[i]);
    }
    int answer[2];
    safest_route(n, m, rows, answer);
    printf("%d %d\n", answer[0], answer[1]);
    return 0;
}
