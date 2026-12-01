#include <stdio.h>

/* The grid is stored flat, with a border of walls around it, so a cell is one number p and
   its four neighbours are p + W, p - 1, p + 1, p - W. No bounds checks are needed. */
#define MAXCELLS (10 * 10)

int W, end_cell, best = -1, stamp_now = 0;
int free_cell[MAXCELLS]; /* 1 for an open cell that the current path has not used */
int seen[MAXCELLS], stack_cells[MAXCELLS];
int steps[4];

/* Flood fill from p through free cells. *cnt gets the number of free cells reachable from p
   (not counting p); the return value says whether E is one of them. The fill does not go on
   past E: a path ends at E, so cells behind it are no use. */
int reach(int p, int *cnt) {
    stamp_now++;
    seen[p] = stamp_now;
    int top = 0;
    stack_cells[top++] = p;
    int count = 0, found = 0;
    while (top > 0) {
        int x = stack_cells[--top];
        for (int k = 0; k < 4; k++) {
            int y = x + steps[k];
            if (free_cell[y] && seen[y] != stamp_now) {
                seen[y] = stamp_now;
                count++;
                if (y == end_cell) found = 1;
                else stack_cells[top++] = y;
            }
        }
    }
    *cnt = count;
    return found;
}

/* The path so far has length cells, ends at p, and its cells are marked not free.
   Try every way to go on to E, and keep the longest in best. */
void walk(int p, int length) {
    if (p == end_cell) {
        if (length > best) best = length;
        return;
    }
    int cnt;
    int found = reach(p, &cnt);
    if (!found) return;
    if (length + cnt <= best) return;
    for (int k = 0; k < 4; k++) {
        int q = p + steps[k];
        if (free_cell[q]) {
            free_cell[q] = 0;
            walk(q, length + 1);
            free_cell[q] = 1;
        }
    }
}

int main(void) {
    int rows, cols;
    char line[16];
    if (scanf("%d %d", &rows, &cols) != 2) return 0;
    W = cols + 2;
    int start = 0;
    for (int r = 0; r < rows; r++) {
        if (scanf("%15s", line) != 1) return 0;
        for (int c = 0; c < cols; c++) {
            int p = (r + 1) * W + (c + 1);
            if (line[c] != '#') free_cell[p] = 1;
            if (line[c] == 'S') start = p;
            if (line[c] == 'E') end_cell = p;
        }
    }
    /* The four moves: down, left, right, up. */
    steps[0] = W;
    steps[1] = -1;
    steps[2] = 1;
    steps[3] = -W;
    free_cell[start] = 0;
    walk(start, 1);
    printf("%d\n", best);
    return 0;
}
