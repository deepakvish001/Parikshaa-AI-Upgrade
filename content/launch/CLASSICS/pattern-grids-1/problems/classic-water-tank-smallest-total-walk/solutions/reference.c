#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define CELLS (102 * 102)

/* grid holds r rows of c characters. Returns the smallest sum, or -1. */
int tank_walk(int r, int c, char grid[][102]) {
    static char text[CELLS], seen[CELLS];
    static int total[CELLS], reached[CELLS], queue[CELLS], dist[CELLS];
    int width = c + 2, cells = width * (r + 2), houses = 0;
    memset(text, '#', cells);
    memset(total, 0, sizeof total);
    memset(reached, 0, sizeof reached);
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) text[(i + 1) * width + j + 1] = grid[i][j];
    int steps[4] = {-width, width, -1, 1};
    for (int house = 0; house < cells; house++) {
        if (text[house] != 'H') continue;
        houses++;
        memset(seen, 0, cells);
        int head = 0, tail = 0;
        queue[tail++] = house;
        dist[house] = 0;
        while (head < tail) {
            int at = queue[head++];
            for (int k = 0; k < 4; k++) {
                int to = at + steps[k];
                if (!seen[to] && text[to] == '.') {
                    seen[to] = 1;
                    dist[to] = dist[at] + 1;
                    total[to] += dist[to];
                    reached[to]++;
                    queue[tail++] = to;
                }
            }
        }
    }
    int best = -1;
    for (int at = 0; at < cells; at++)
        if (text[at] == '.' && reached[at] == houses && (best < 0 || total[at] < best)) best = total[at];
    return best;
}

int main(void) {
    int r, c;
    static char grid[102][102];
    if (scanf("%d %d", &r, &c) != 2) return 0;
    for (int i = 0; i < r; i++) scanf("%101s", grid[i]);
    printf("%d\n", tank_walk(r, c, grid));
    return 0;
}
