#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parent[400000];
static int pieces;

static int root(int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

static void join(int a, int b) {
    a = root(a);
    b = root(b);
    if (a != b) {
        parent[a] = b;
        pieces--;
    }
}

/* grid[r] is row r of the map, a string of n characters. */
int count_pieces(int n, char** grid) {
    for (int i = 0; i < 4 * n * n; i++) parent[i] = i;
    pieces = 4 * n * n;
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < n; c++) {
            int base = 4 * (r * n + c);
            int top = base, right = base + 1, bottom = base + 2, left = base + 3;
            char mark = grid[r][c];
            if (mark != '\\') {
                join(top, left);
                join(right, bottom);
            }
            if (mark != '/') {
                join(top, right);
                join(bottom, left);
            }
            if (c + 1 < n) join(right, base + 4 + 3);
            if (r + 1 < n) join(bottom, base + 4 * n);
        }
    }
    return pieces;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char** grid = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        grid[i] = (char*)malloc(n + 1);
        if (scanf("%s", grid[i]) != 1) return 0;
    }
    printf("%d\n", count_pieces(n, grid));
    for (int i = 0; i < n; i++) free(grid[i]);
    free(grid);
    return 0;
}
