#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int root(int* parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

/* grid holds h rows of w letters. Return 1 if a ring exists, else 0. */
int has_ring(int h, int w, char grid[][501]) {
    int* parent = (int*)malloc(h * w * sizeof(int));
    for (int i = 0; i < h * w; i++) parent[i] = i;
    for (int r = 0; r < h; r++) {
        for (int c = 0; c < w; c++) {
            int a = r * w + c;
            for (int side = 0; side < 2; side++) {
                int x = r + side, y = c + 1 - side;
                if (x >= h || y >= w || grid[x][y] != grid[r][c]) continue;
                int b = x * w + y;
                int ra = root(parent, a), rb = root(parent, b);
                if (ra == rb) {
                    free(parent);
                    return 1;
                }
                parent[ra] = rb;
            }
        }
    }
    free(parent);
    return 0;
}

int main(void) {
    static char grid[500][501];
    int h, w;
    if (scanf("%d %d", &h, &w) != 2) return 0;
    for (int i = 0; i < h; i++) scanf("%500s", grid[i]);
    printf("%s\n", has_ring(h, w, grid) ? "YES" : "NO");
    return 0;
}
