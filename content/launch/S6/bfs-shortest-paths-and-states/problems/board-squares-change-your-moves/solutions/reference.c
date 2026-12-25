#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* grid holds the r rows one after another. Return the fewest moves from S to T, or -1. */
int fewest_moves(int r, int c, const char* grid) {
    static const int di[3][8] = {{1, -1, 0, 0}, {1, 1, -1, -1}, {2, 2, -2, -2, 1, 1, -1, -1}};
    static const int dj[3][8] = {{0, 0, 1, -1}, {1, -1, 1, -1}, {1, -1, 1, -1, 2, -2, 2, -2}};
    static const int cnt[3] = {4, 4, 8};
    int states = 3 * r * c, tail = 1, result = -1, start = 0;
    int* d = (int*)malloc(states * sizeof(int));
    int* queue = (int*)malloc(states * sizeof(int));
    for (int i = 0; i < states; i++) d[i] = -1;
    for (int i = 0; i < r * c; i++)
        if (grid[i] == 'S') start = 3 * i;
    d[start] = 0;
    queue[0] = start;
    for (int head = 0; head < tail && result < 0; head++) {
        int state = queue[head], cell = state / 3, style = state % 3;
        if (grid[cell] == 'T') result = d[state];
        for (int k = 0; k < cnt[style]; k++) {
            int x = cell / c + di[style][k], y = cell % c + dj[style][k];
            if (x < 0 || x >= r || y < 0 || y >= c || grid[x * c + y] == '#') continue;
            char mark = grid[x * c + y];
            int now = mark == 'W' ? 0 : mark == 'D' ? 1 : mark == 'H' ? 2 : style;
            int to = 3 * (x * c + y) + now;
            if (d[to] < 0) {
                d[to] = d[state] + 1;
                queue[tail++] = to;
            }
        }
    }
    free(d); free(queue);
    return result;
}

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    char* grid = (char*)malloc(r * c + 1);
    for (int i = 0; i < r; i++) scanf("%s", grid + i * c);
    printf("%d\n", fewest_moves(r, c, grid));
    free(grid);
    return 0;
}
