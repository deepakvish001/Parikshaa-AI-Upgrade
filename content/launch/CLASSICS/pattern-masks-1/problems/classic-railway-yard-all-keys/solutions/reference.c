#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SIDE 84
static char cells[SIDE * SIDE];
static char seen[SIDE * SIDE * 64];
static int queue[SIDE * SIDE * 64];

/* grid holds r strings of length c. Returns the fewest steps, or -1. */
int fewest_steps(int r, int c, char grid[][SIDE]) {
    int width = c + 2;
    int size = width * (r + 2);
    int total = 0, start = 0;
    for (int i = 0; i < size; i++) cells[i] = '#';
    for (int y = 0; y < r; y++)
        for (int x = 0; x < c; x++) {
            int p = (y + 1) * width + x + 1;
            cells[p] = grid[y][x];
            if (grid[y][x] >= 'a' && grid[y][x] <= 'f') total++;
            if (grid[y][x] == '@') start = p;
        }
    int full = (1 << total) - 1;
    if (full == 0) return 0;
    const int moves[4] = {-1, 1, -width, width};
    int head = 0, tail = 0, steps = 0;
    seen[start * 64] = 1;
    queue[tail++] = start * 64;
    while (head < tail) {
        steps++;
        int end = tail;
        while (head < end) {
            int state = queue[head++];
            int pos = state / 64, keys = state % 64;
            for (int i = 0; i < 4; i++) {
                int p = pos + moves[i];
                char ch = cells[p];
                if (ch == '#') continue;
                int have = keys;
                if (ch >= 'a' && ch <= 'f') have |= 1 << (ch - 'a');
                else if (ch >= 'A' && ch <= 'F' && !(keys >> (ch - 'A') & 1)) continue;
                if (seen[p * 64 + have]) continue;
                if (have == full) return steps;
                seen[p * 64 + have] = 1;
                queue[tail++] = p * 64 + have;
            }
        }
    }
    return -1;
}

int main(void) {
    int r, c;
    static char grid[80][SIDE];
    if (scanf("%d %d", &r, &c) != 2) return 0;
    for (int i = 0; i < r; i++) scanf("%83s", grid[i]);
    printf("%d\n", fewest_steps(r, c, grid));
    return 0;
}
