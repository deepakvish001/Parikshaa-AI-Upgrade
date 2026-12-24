#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}
/* rows holds n strings of m letters. Writes row, column and neighbours into answer. */
void busiest_room(int n, int m, char** rows, int* answer) {
    int total = n * m, rooms = 0, size = 0, best = 0;
    int* lab = (int*)malloc(total * sizeof(int));
    int* first = (int*)malloc(total * sizeof(int));
    int* todo = (int*)malloc(total * sizeof(int));
    for (int v = 0; v < total; v++) lab[v] = -1;
    int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    for (int start = 0; start < total; start++) {
        if (lab[start] >= 0) continue;
        int room = rooms++, top = 0;
        first[room] = start;
        lab[start] = room;
        todo[top++] = start;
        while (top > 0) {
            int v = todo[--top];
            for (int d = 0; d < 4; d++) {
                int a = v / m + dr[d], b = v % m + dc[d], u = a * m + b;
                if (a >= 0 && a < n && b >= 0 && b < m && lab[u] < 0 && rows[a][b] == rows[v / m][v % m]) {
                    lab[u] = room;
                    todo[top++] = u;
                }
            }
        }
    }
    long long* links = (long long*)malloc(4 * total * sizeof(long long));
    for (int v = 0; v < total; v++) {
        int next[2] = {v % m + 1 < m ? v + 1 : -1, v + m < total ? v + m : -1};
        for (int i = 0; i < 2; i++) {
            int u = next[i];
            if (u >= 0 && lab[u] != lab[v]) {
                links[size++] = (long long)lab[v] * rooms + lab[u];
                links[size++] = (long long)lab[u] * rooms + lab[v];
            }
        }
    }
    qsort(links, size, sizeof(long long), by_value);
    int* degree = (int*)calloc(rooms, sizeof(int));
    for (int i = 0; i < size; i++)
        if (i == 0 || links[i] != links[i - 1]) degree[links[i] / rooms]++;
    for (int room = 1; room < rooms; room++)
        if (degree[room] > degree[best]) best = room;
    answer[0] = first[best] / m + 1;
    answer[1] = first[best] % m + 1;
    answer[2] = degree[best];
    free(lab);
    free(first);
    free(todo);
    free(links);
    free(degree);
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
    busiest_room(n, m, rows, answer);
    printf("%d %d %d\n", answer[0], answer[1], answer[2]);
    return 0;
}
