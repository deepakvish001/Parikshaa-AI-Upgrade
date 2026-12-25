#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define CELLS (302 * 302)
static char text[CELLS];
static int fire[CELLS], walk[CELLS], when[CELLS], todo[CELLS];

/* distance from the cells in todo, over cells that are not a wall (nor fire, when skip is 'F') */
static void spread(int* dist, int size, int total, int width, char skip) {
    for (int i = 0; i < total; i++) dist[i] = total;
    for (int i = 0; i < size; i++) dist[todo[i]] = 0;
    int steps[4] = {-width, width, -1, 1};
    for (int head = 0; head < size; head++) {
        int at = todo[head];
        for (int k = 0; k < 4; k++) {
            int to = at + steps[k];
            if (dist[to] == total && text[to] != '#' && text[to] != skip) {
                dist[to] = dist[at] + 1;
                todo[size++] = to;
            }
        }
    }
}

/* grid holds r rows of c characters. Returns the longest wait, -1 or 1000000000. */
int longest_wait(int r, int c, char grid[][302]) {
    int width = c + 2, total = width * (r + 2);
    int start = 0, goal = 0, size = 0;
    memset(text, '#', total);
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) {
            int at = (i + 1) * width + j + 1;
            text[at] = grid[i][j];
            if (grid[i][j] == 'S') start = at;
            if (grid[i][j] == 'E') goal = at;
            if (grid[i][j] == 'F') todo[size++] = at;
        }
    spread(fire, size, total, width, '#');
    todo[0] = start;
    spread(walk, 1, total, width, 'F');
    if (walk[goal] == total) return -1;
    if (fire[goal] == total) return 1000000000;
    int slack = fire[goal] - walk[goal];
    if (slack < 0) return -1;
    for (int i = 0; i < total; i++) when[i] = -1;
    when[start] = slack;
    todo[0] = start;
    size = fire[start] > slack ? 1 : 0;
    int steps[4] = {-width, width, -1, 1};
    for (int head = 0; head < size; head++) {
        int at = todo[head];
        int minute = when[at] + 1;
        for (int k = 0; k < 4; k++) {
            int to = at + steps[k];
            if (text[to] == '#' || when[to] >= 0) continue;
            if (to == goal && fire[to] >= minute) return slack;
            if (fire[to] > minute) {
                when[to] = minute;
                todo[size++] = to;
            }
        }
    }
    return slack - 1;
}

int main(void) {
    int r, c;
    static char grid[302][302];
    if (scanf("%d %d", &r, &c) != 2) return 0;
    for (int i = 0; i < r; i++) scanf("%301s", grid[i]);
    printf("%d\n", longest_wait(r, c, grid));
    return 0;
}
