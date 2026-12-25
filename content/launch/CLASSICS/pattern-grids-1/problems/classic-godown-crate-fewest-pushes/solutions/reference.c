#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* grid holds r rows of c characters. Returns the fewest pushes, or -1. */
int fewest_pushes(int r, int c, char grid[][32]) {
    static char text[32 * 32], seen[32 * 32 * 4], reach[32 * 32];
    static int q[32 * 32 * 4 + 1][3], todo[32 * 32];
    int width = c + 2, total = width * (r + 2);
    int goal = 0, crate = 0, man = 0;
    memset(text, '#', total);
    memset(seen, 0, sizeof seen);
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) {
            int at = (i + 1) * width + j + 1;
            text[at] = grid[i][j];
            if (grid[i][j] == 'T') goal = at;
            if (grid[i][j] == 'B') crate = at;
            if (grid[i][j] == 'S') man = at;
        }
    int steps[4] = {-width, width, -1, 1};
    int head = 0, tail = 1;
    q[0][0] = crate;
    q[0][1] = man;
    q[0][2] = 0;
    while (head < tail) {
        int pushes = q[head][2];
        crate = q[head][0];
        man = q[head][1];
        head++;
        memset(reach, 0, total);
        reach[man] = 1;
        int top = 0;
        todo[top++] = man;
        while (top > 0) {
            int at = todo[--top];
            for (int k = 0; k < 4; k++) {
                int to = at + steps[k];
                if (!reach[to] && text[to] != '#' && to != crate) {
                    reach[to] = 1;
                    todo[top++] = to;
                }
            }
        }
        for (int k = 0; k < 4; k++) {
            int d = steps[k], to = crate + d;
            if (reach[crate - d] && text[to] != '#' && !seen[to * 4 + k]) {
                if (to == goal) return pushes + 1;
                seen[to * 4 + k] = 1;
                q[tail][0] = to;
                q[tail][1] = crate;
                q[tail][2] = pushes + 1;
                tail++;
            }
        }
    }
    return -1;
}

int main(void) {
    int r, c;
    static char grid[32][32];
    if (scanf("%d %d", &r, &c) != 2) return 0;
    for (int i = 0; i < r; i++) scanf("%31s", grid[i]);
    printf("%d\n", fewest_pushes(r, c, grid));
    return 0;
}
