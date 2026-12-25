#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* grid holds r strings of c characters 0 and 1. Returns the fewest presses, or -1. */
int fewest_presses(int r, int c, char grid[][24]) {
    int n = r * c, start = 0, best = -1;
    int* effect = (int*)calloc((size_t)1 << n, sizeof(int));
    for (int cell = 0; cell < n; cell++) {
        int y = cell / c, x = cell % c;
        if (grid[y][x] == '1') start |= 1 << cell;
        int flip = 1 << cell;
        if (y > 0) flip |= 1 << (cell - c);
        if (y < r - 1) flip |= 1 << (cell + c);
        if (x > 0) flip |= 1 << (cell - 1);
        if (x < c - 1) flip |= 1 << (cell + 1);
        for (int s = 0; s < (1 << cell); s++) effect[s | (1 << cell)] = effect[s] ^ flip;
    }
    for (int s = 0; s < (1 << n); s++) {
        if (effect[s] == start) {
            int used = __builtin_popcount(s);
            if (best < 0 || used < best) best = used;
        }
    }
    free(effect);
    return best;
}

int main(void) {
    int r, c;
    static char grid[20][24];
    if (scanf("%d %d", &r, &c) != 2) return 0;
    for (int i = 0; i < r; i++) scanf("%23s", grid[i]);
    printf("%d\n", fewest_presses(r, c, grid));
    return 0;
}
