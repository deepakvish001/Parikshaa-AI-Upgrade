#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void around(int cell, int n, int m, int* out) {
    int r = cell / m, c = cell % m;
    out[0] = r > 0 ? cell - m : -1;
    out[1] = r < n - 1 ? cell + m : -1;
    out[2] = c > 0 ? cell - 1 : -1;
    out[3] = c < m - 1 ? cell + 1 : -1;
}

/* grid holds the n rows one after another (n*m characters). Returns the fewest cells to fill. */
int min_fill(int n, int m, const char* grid) {
    int start = 0;
    while (grid[start] != 'L') start++;
    char* seen = (char*)calloc(n * m, 1);
    int* queue = (int*)malloc(sizeof(int) * n * m);
    int size = 0, next[4];
    seen[start] = 1;
    queue[size++] = start;
    for (int i = 0; i < size; i++) {
        around(queue[i], n, m, next);
        for (int k = 0; k < 4; k++) {
            int to = next[k];
            if (to >= 0 && grid[to] == 'L' && !seen[to]) {
                seen[to] = 1;
                queue[size++] = to;
            }
        }
    }
    int head = 0, steps = 0, found = 0;
    while (head < size && !found) {
        int end = size;
        for (; head < end && !found; head++) {
            around(queue[head], n, m, next);
            for (int k = 0; k < 4; k++) {
                int to = next[k];
                if (to >= 0 && !seen[to]) {
                    if (grid[to] == 'L') { found = 1; break; }
                    seen[to] = 1;
                    queue[size++] = to;
                }
            }
        }
        if (!found) steps++;
    }
    free(seen);
    free(queue);
    return steps;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    char* grid = (char*)malloc(n * m + 1);
    char row[305];
    for (int i = 0; i < n; i++) {
        if (scanf("%304s", row) != 1) return 0;
        memcpy(grid + i * m, row, m);
    }
    grid[n * m] = '\0';
    printf("%d\n", min_fill(n, m, grid));
    free(grid);
    return 0;
}
