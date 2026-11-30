#include <stdio.h>

/* The grid with a border of walls, as one flat array: cell (i, j) is at (i + 1) * w + (j + 1).
   r * c <= 35, so the padded grid has at most (r + 2) * (c + 2) <= 111 cells. */
#define MAXC 1500
static int w, start_cell, end_cell, best, stamp_now;
static int free_cell[MAXC], colour_of[MAXC], mark[MAXC], stack_[MAXC], steps[4], count_[2];

/* Flood fill from p over free cells not on the path: how many of each colour, and is E reached? */
int bound(int p) {
    stamp_now++;
    mark[p] = stamp_now;
    int top = 0;
    stack_[top++] = p;
    count_[0] = count_[1] = 0;
    int reach_end = 0;
    while (top > 0) {
        int q = stack_[--top];
        for (int k = 0; k < 4; k++) {
            int x = q + steps[k];
            if (free_cell[x] && mark[x] != stamp_now) {
                mark[x] = stamp_now;
                count_[colour_of[x]]++;
                if (x == end_cell) reach_end = 1;
                stack_[top++] = x;
            }
        }
    }
    return reach_end;
}

/* The path ends at p and has length cells; p is not marked yet. */
void walk(int p, int length) {
    if (p == end_cell) {
        if (length > best) best = length;
        return;
    }
    /* Prune 1: E is cut off, so this path can never finish. */
    if (!bound(p)) return;
    /* Prune 2: even using every reachable cell, the path cannot beat best. */
    int other = count_[1 - colour_of[p]], same = count_[colour_of[p]];
    int more = (other < same + 1 ? other : same + 1) + (same < other ? same : other);
    if ((more % 2 == 1) != (colour_of[end_cell] != colour_of[p])) more--;
    if (length + more <= best) return;
    free_cell[p] = 0;
    for (int k = 0; k < 4; k++)
        if (free_cell[p + steps[k]]) walk(p + steps[k], length + 1);
    free_cell[p] = 1;
}

int longest_path(int r, int c, char rows[][40]) {
    w = c + 2;
    for (int q = 0; q < (r + 2) * w; q++) free_cell[q] = 0, mark[q] = 0;
    stamp_now = 0;
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) {
            int p = (i + 1) * w + (j + 1);
            free_cell[p] = rows[i][j] != '#';
            colour_of[p] = (i + j) % 2;
            if (rows[i][j] == 'S') start_cell = p;
            if (rows[i][j] == 'E') end_cell = p;
        }
    steps[0] = -w; steps[1] = w; steps[2] = -1; steps[3] = 1;
    best = -1;
    walk(start_cell, 1);
    return best;
}

int main(void) {
    int t;
    static char rows[40][40];
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int r, c;
        scanf("%d %d", &r, &c);
        for (int i = 0; i < r; i++) scanf("%39s", rows[i]);
        printf("%d\n", longest_path(r, c, rows));
    }
    return 0;
}
