#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* grid holds the r rows one after another. Return the fewest rolls to stand on T with the lid up, or -1. */
int fewest_rolls(int r, int c, const char* grid) {
    static const int di[4] = {-1, 0, 1, 0}, dj[4] = {0, 1, 0, -1};
    int states = 5 * r * c, start = 0, tail = 1, result = -1;
    int* d = (int*)malloc(states * sizeof(int));
    int* queue = (int*)malloc(states * sizeof(int));
    for (int i = 0; i < states; i++) d[i] = -1;
    for (int i = 0; i < r * c; i++)
        if (grid[i] == 'S') start = 5 * i;
    d[start] = 0;
    queue[0] = start;
    for (int head = 0; head < tail && result < 0; head++) {
        int state = queue[head], cell = state / 5, lid = state % 5;
        if (lid == 0 && grid[cell] == 'T') result = d[state];
        for (int k = 0; k < 4; k++) {
            int x = cell / c + di[k], y = cell % c + dj[k];
            if (lid == k + 1 || x < 0 || x >= r || y < 0 || y >= c || grid[x * c + y] == '#') continue;
            int turned = lid == 0 ? k + 1 : lid == (k + 2) % 4 + 1 ? 0 : lid;
            int to = 5 * (x * c + y) + turned;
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
    printf("%d\n", fewest_rolls(r, c, grid));
    free(grid);
    return 0;
}
