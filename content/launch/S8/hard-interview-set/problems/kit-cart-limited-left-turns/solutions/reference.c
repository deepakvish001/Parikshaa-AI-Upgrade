#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* grid has R rows of C characters */
int fewest_moves(char (*grid)[155], int R, int C, int K) {
    static char flat[152 * 152 + 5];
    static char seen[152 * 152 * 4 * 6 + 5];
    static int queue[152 * 152 * 4 * 6 + 10];
    int W = C + 2, layers = K + 1, start = 0;
    memset(flat, '#', W * (R + 2));
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++) {
            int at = (r + 1) * W + c + 1;
            flat[at] = grid[r][c];
            if (grid[r][c] == 'S') start = at;
        }
    int step[4] = {-W, 1, W, -1};
    int head = 0, tail = 0;
    for (int d = 0; d < 4; d++) queue[tail++] = (start * 4 + d) * layers;
    int moves = 0, first = 1;
    while (head < tail) {
        int end = tail;
        while (head < end) {
            int key = queue[head++];
            int used = key % layers, d = key / layers % 4, cell = key / layers / 4;
            for (int turn = 0; turn < 3; turn++) {
                if (first && turn > 0) break;
                if (turn == 2 && used >= K) break;
                int nd = turn == 0 ? d : turn == 1 ? (d + 1) % 4 : (d + 3) % 4;
                int nu = used + (turn == 2);
                int to = cell + step[nd];
                if (flat[to] == '#') continue;
                if (flat[to] == 'T') return moves + 1;
                int next = (to * 4 + nd) * layers + nu;
                if (!seen[next]) {
                    seen[next] = 1;
                    queue[tail++] = next;
                }
            }
        }
        first = 0;
        moves++;
    }
    return -1;
}

int main(void) {
    int R, C, K;
    static char grid[155][155];
    if (scanf("%d %d %d", &R, &C, &K) != 3) return 0;
    for (int i = 0; i < R; i++) scanf("%154s", grid[i]);
    printf("%d\n", fewest_moves(grid, R, C, K));
    return 0;
}
