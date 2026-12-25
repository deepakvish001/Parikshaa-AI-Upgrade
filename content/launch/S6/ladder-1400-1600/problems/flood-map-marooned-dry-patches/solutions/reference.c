#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* cells holds r*c characters row after row. Returns the number of patches and writes the biggest size. */
int marooned_patches(int r, int c, const char* cells, int* biggest) {
    char* seen = (char*)calloc(r * c, 1);
    int* todo = (int*)malloc(sizeof(int) * r * c);
    int patches = 0, best = 0;
    const int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    for (int s = 0; s < r * c; s++) {
        if (cells[s] != '.' || seen[s]) continue;
        seen[s] = 1;
        int top = 0, size = 0, edge = 0;
        todo[top++] = s;
        while (top > 0) {
            int cell = todo[--top];
            int a = cell / c, b = cell % c;
            size++;
            if (a == 0 || b == 0 || a == r - 1 || b == c - 1) edge = 1;
            for (int d = 0; d < 4; d++) {
                int x = a + dr[d], y = b + dc[d];
                if (x < 0 || y < 0 || x >= r || y >= c || cells[x * c + y] != '.' || seen[x * c + y]) continue;
                seen[x * c + y] = 1;
                todo[top++] = x * c + y;
            }
        }
        if (!edge) {
            patches++;
            if (size > best) best = size;
        }
    }
    free(seen);
    free(todo);
    *biggest = best;
    return patches;
}

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    char* cells = (char*)malloc(r * c + 1);
    for (int i = 0; i < r; i++) scanf("%s", cells + i * c);
    int biggest;
    int patches = marooned_patches(r, c, cells, &biggest);
    printf("%d %d\n", patches, biggest);
    free(cells);
    return 0;
}
