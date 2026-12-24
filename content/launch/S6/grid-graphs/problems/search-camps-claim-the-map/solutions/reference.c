#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int clock_now, size_now;
static int *owner, *when_, *fresh;
static const int (*sorted_camps)[3];

static void reach(int u, int who) {
    if (when_[u] < 0) {
        when_[u] = clock_now;
        owner[u] = who;
        fresh[size_now++] = u;
    } else if (when_[u] == clock_now && who < owner[u]) {
        owner[u] = who;
    }
}

static int by_start(const void* x, const void* y) {
    int a = sorted_camps[*(const int*)x][2], b = sorted_camps[*(const int*)y][2];
    return (a > b) - (a < b);
}

/* camps[i] = {row, column, start}, rows and columns from 1. Writes the count of each camp into result. */
void claimed_squares(int n, int m, char** rows, int k, const int (*camps)[3], int* result) {
    int area = n * m, length = 0, nxt = 0;
    int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    int* order = (int*)malloc(k * sizeof(int));
    int* frontier = (int*)malloc(area * sizeof(int));
    fresh = (int*)malloc(area * sizeof(int));
    owner = (int*)calloc(area, sizeof(int));
    when_ = (int*)malloc(area * sizeof(int));
    for (int v = 0; v < area; v++) when_[v] = -1;
    for (int i = 0; i < k; i++) order[i] = i, result[i] = 0;
    sorted_camps = camps;
    qsort(order, k, sizeof(int), by_start);
    clock_now = 0;
    while (length > 0 || nxt < k) {
        if (length == 0) clock_now = camps[order[nxt]][2] > clock_now ? camps[order[nxt]][2] : clock_now;
        else clock_now++;
        size_now = 0;
        for (int j = 0; j < length; j++) {
            int v = frontier[j];
            for (int d = 0; d < 4; d++) {
                int a = v / m + dr[d], b = v % m + dc[d];
                if (a >= 0 && a < n && b >= 0 && b < m && rows[a][b] == '.') reach(a * m + b, owner[v]);
            }
        }
        while (nxt < k && camps[order[nxt]][2] == clock_now) {
            int i = order[nxt++];
            reach((camps[i][0] - 1) * m + camps[i][1] - 1, i + 1);
        }
        int* swap = frontier;
        frontier = fresh;
        fresh = swap;
        length = size_now;
    }
    for (int v = 0; v < area; v++)
        if (owner[v]) result[owner[v] - 1]++;
    free(order);
    free(frontier);
    free(fresh);
    free(owner);
    free(when_);
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    char** rows = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        rows[i] = (char*)malloc(m + 1);
        scanf("%s", rows[i]);
    }
    int (*camps)[3] = malloc(k * sizeof(*camps));
    for (int i = 0; i < k; i++) scanf("%d %d %d", &camps[i][0], &camps[i][1], &camps[i][2]);
    int* result = (int*)malloc(k * sizeof(int));
    claimed_squares(n, m, rows, k, (const int (*)[3])camps, result);
    for (int i = 0; i < k; i++) printf("%d%c", result[i], i + 1 < k ? ' ' : '\n');
    return 0;
}
