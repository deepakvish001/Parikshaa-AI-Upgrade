#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Move every ring lane of the r x c grid (stored row by row), in place. */
void turn_lanes(int* yard, int r, int c, int k) {
    static int at[1300], values[1300];
    int layers = (r < c ? r : c) / 2;
    for (int t = 0; t < layers; t++) {
        int bot = r - 1 - t, right = c - 1 - t, len = 0;
        for (int j = t; j < right; j++) at[len++] = t * c + j;
        for (int i = t; i < bot; i++) at[len++] = i * c + right;
        for (int j = right; j > t; j--) at[len++] = bot * c + j;
        for (int i = bot; i > t; i--) at[len++] = i * c + t;
        int s = k % len;
        if (t % 2 == 1) s = (len - s) % len;
        for (int p = 0; p < len; p++) values[p] = yard[at[p]];
        for (int p = 0; p < len; p++) yard[at[(p + s) % len]] = values[p];
    }
}

int main(void) {
    int r, c, k;
    if (scanf("%d %d %d", &r, &c, &k) != 3) return 0;
    int* yard = (int*)malloc((size_t)r * c * sizeof(int));
    for (int i = 0; i < r * c; i++) scanf("%d", &yard[i]);
    turn_lanes(yard, r, c, k);
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) printf("%d%c", yard[i * c + j], j + 1 < c ? ' ' : '\n');
    free(yard);
    return 0;
}
