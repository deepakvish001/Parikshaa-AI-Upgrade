#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* grid holds rows strings; p holds the four cells as row, col from 0. Return the fewest steps or -1. */
int fewest_steps(int rows, int cols, char grid[][64], int rope, const int* p) {
    int wide = cols + 2, cells = (rows + 2) * wide;
    char* open = (char*)calloc(cells, 1);
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++) open[(r + 1) * wide + c + 1] = grid[r][c] == '.';
    int at[4];
    for (int i = 0; i < 4; i++) at[i] = (p[2 * i] + 1) * wide + p[2 * i + 1] + 1;
    int start = at[0] * cells + at[1];
    int goal = at[2] * cells + at[3];
    char* seen = (char*)calloc((size_t)cells * cells, 1);
    int* queue = (int*)malloc((cells * 61 + 5) * sizeof(int));
    seen[start] = 1;
    queue[0] = start;
    int head = 0, tail = 1, steps = 0, answer = -1;
    int moves[4] = {1, -1, wide, -wide};
    while (head < tail) {
        if (seen[goal]) {
            answer = steps;
            break;
        }
        int end = tail;
        while (head < end) {
            int state = queue[head++];
            int a = state / cells, b = state % cells;
            for (int i = 0; i < 4; i++)
                for (int who = 0; who < 2; who++) {
                    int u = who == 0 ? a + moves[i] : a, v = who == 0 ? b : b + moves[i];
                    if (!open[u] || !open[v] || u == v) continue;
                    if (abs(u / wide - v / wide) + abs(u % wide - v % wide) > rope) continue;
                    int key = u * cells + v;
                    if (!seen[key]) {
                        seen[key] = 1;
                        queue[tail++] = key;
                    }
                }
        }
        steps++;
    }
    free(open);
    free(seen);
    free(queue);
    return answer;
}

int main(void) {
    int rows, cols, rope, p[8];
    static char grid[64][64];
    if (scanf("%d %d %d", &rows, &cols, &rope) != 3) return 0;
    for (int i = 0; i < 8; i++) {
        scanf("%d", &p[i]);
        p[i]--;
    }
    for (int i = 0; i < rows; i++) scanf("%63s", grid[i]);
    printf("%d\n", fewest_steps(rows, cols, grid, rope, p));
    return 0;
}
