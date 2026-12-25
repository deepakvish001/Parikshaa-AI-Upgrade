#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *owner, *when_at, *start_at;

int offer(int v, int who, int at, int *into, int size) {
    if (owner[v] < 0) {
        owner[v] = who;
        when_at[v] = at;
        into[size++] = v;
    } else if (when_at[v] == at && who < owner[v]) {
        owner[v] = who;
    }
    return size;
}

int by_start(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    if (start_at[x] != start_at[y]) return start_at[x] < start_at[y] ? -1 : 1;
    return x - y;
}

void serve_counts(int R, int C, char **grid, int k, int *r, int *c, int *t, int *total) {
    int n = R * C;
    owner = malloc(n * sizeof(int));
    when_at = malloc(n * sizeof(int));
    start_at = t;
    int *front = malloc(n * sizeof(int)), *nxt = malloc(n * sizeof(int)), *order = malloc(k * sizeof(int));
    for (int i = 0; i < n; i++) owner[i] = -1;
    for (int i = 0; i < k; i++) {
        order[i] = i;
        total[i] = 0;
    }
    qsort(order, k, sizeof(int), by_start);
    int size = 0, now = 0, p = 0;
    int dx[4] = {1, -1, 0, 0}, dy[4] = {0, 0, 1, -1};
    while (size > 0 || p < k) {
        if (size == 0) {
            now = t[order[p]];
            for (; p < k && t[order[p]] == now; p++) {
                int i = order[p];
                size = offer((r[i] - 1) * C + c[i] - 1, i, now, front, size);
            }
            continue;
        }
        int m = 0;
        for (int j = 0; j < size; j++) {
            int cell = front[j], me = owner[cell];
            total[me]++;
            for (int d = 0; d < 4; d++) {
                int x = cell / C + dx[d], y = cell % C + dy[d];
                if (x >= 0 && x < R && y >= 0 && y < C && grid[x][y] == '.') m = offer(x * C + y, me, now + 1, nxt, m);
            }
        }
        now++;
        for (; p < k && t[order[p]] == now; p++) {
            int i = order[p];
            m = offer((r[i] - 1) * C + c[i] - 1, i, now, nxt, m);
        }
        int *swap = front;
        front = nxt;
        nxt = swap;
        size = m;
    }
    free(front);
    free(nxt);
    free(order);
    free(owner);
    free(when_at);
}

int main(void) {
    int R, C, k;
    if (scanf("%d %d %d", &R, &C, &k) != 3) return 0;
    char **grid = malloc(R * sizeof(char *));
    char *line = malloc(100005);
    for (int i = 0; i < R; i++) {
        if (scanf("%100001s", line) != 1) return 0;
        grid[i] = malloc(C + 1);
        memcpy(grid[i], line, C + 1);
    }
    int *r = malloc(k * sizeof(int)), *c = malloc(k * sizeof(int)), *t = malloc(k * sizeof(int)), *total = malloc(k * sizeof(int));
    for (int i = 0; i < k; i++) if (scanf("%d %d %d", &r[i], &c[i], &t[i]) != 3) return 0;
    serve_counts(R, C, grid, k, r, c, t, total);
    for (int i = 0; i < k; i++) printf("%d%c", total[i], i + 1 < k ? ' ' : '\n');
    return 0;
}
