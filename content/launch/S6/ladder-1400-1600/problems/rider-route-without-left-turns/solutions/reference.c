#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int rows, cols, queued;
static int* moves;
static int* queue;
static const char* flat;
static const int DR[4] = {-1, 0, 1, 0}, DC[4] = {0, 1, 0, -1};

static void go(int cell, int d, int made) {
    int a = cell / cols + DR[d], b = cell % cols + DC[d];
    if (a < 0 || b < 0 || a >= rows || b >= cols || flat[a * cols + b] == '#') return;
    int key = (a * cols + b) * 4 + d;
    if (moves[key] >= 0) return;
    moves[key] = made;
    queue[queued++] = key;
}

/* cells holds r*c characters row after row. */
int fewest_moves(int r, int c, const char* cells) {
    rows = r;
    cols = c;
    flat = cells;
    queued = 0;
    moves = (int*)malloc(sizeof(int) * 4 * r * c);
    queue = (int*)malloc(sizeof(int) * 4 * r * c);
    for (int i = 0; i < 4 * r * c; i++) moves[i] = -1;
    for (int cell = 0; cell < r * c; cell++)
        if (cells[cell] == 'S')
            for (int d = 0; d < 4; d++) go(cell, d, 1);
    int answer = -1;
    for (int i = 0; i < queued; i++) {
        int key = queue[i], cell = key / 4, d = key % 4;
        if (cells[cell] == 'D') {
            answer = moves[key];
            break;
        }
        go(cell, d, moves[key] + 1);
        go(cell, (d + 1) % 4, moves[key] + 1);
    }
    free(moves);
    free(queue);
    return answer;
}

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    char* cells = (char*)malloc(r * c + 1);
    for (int i = 0; i < r; i++) scanf("%s", cells + i * c);
    printf("%d\n", fewest_moves(r, c, cells));
    free(cells);
    return 0;
}
