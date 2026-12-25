#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the desk number and writes the number of cells it owns. */
int busiest_desk(int r, int c, char grid[][401], int* owned) {
    int wide = c + 2, size = (r + 2) * wide;
    char* cells = malloc(size);
    int* owner = calloc(size, sizeof(int));
    int* queue = malloc(size * sizeof(int));
    int tail = 0;
    memset(cells, '#', size);
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) cells[(i + 1) * wide + j + 1] = grid[i][j];
    for (int i = 0; i < size; i++)
        if (cells[i] == 'D') {
            queue[tail++] = i;
            owner[i] = tail;
        }
    int desks = tail;
    for (int head = 0; head < tail; head++) {
        int at = queue[head], number = owner[at];
        int near[4] = {at - wide, at - 1, at + 1, at + wide};
        for (int k = 0; k < 4; k++)
            if (owner[near[k]] == 0 && cells[near[k]] == '.') {
                owner[near[k]] = number;
                queue[tail++] = near[k];
            }
    }
    int* total = calloc(desks + 1, sizeof(int));
    for (int i = 0; i < tail; i++) total[owner[queue[i]]]++;
    int best = 1;
    for (int k = 2; k <= desks; k++)
        if (total[k] > total[best]) best = k;
    *owned = total[best];
    free(cells);
    free(owner);
    free(queue);
    free(total);
    return best;
}

int main(void) {
    static char grid[400][401];
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    for (int i = 0; i < r; i++) scanf("%400s", grid[i]);
    int owned;
    int desk = busiest_desk(r, c, grid, &owned);
    printf("%d %d\n", desk, owned);
    return 0;
}
