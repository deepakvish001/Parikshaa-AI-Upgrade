#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char grid[501][502];
static char seen[250001];
static int stack_cells[250001];

void tower_clusters(int r, int c, int* clusters, int* biggest) {
    int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    *clusters = 0;
    *biggest = 0;
    for (int start = 0; start < r * c; start++) {
        if (seen[start] || grid[start / c][start % c] != '#') continue;
        (*clusters)++;
        seen[start] = 1;
        int top = 0, size = 0;
        stack_cells[top++] = start;
        while (top > 0) {
            int cell = stack_cells[--top];
            size++;
            for (int d = 0; d < 4; d++) {
                int a = cell / c + dr[d], b = cell % c + dc[d];
                if (a >= 0 && a < r && b >= 0 && b < c && grid[a][b] == '#' && !seen[a * c + b]) {
                    seen[a * c + b] = 1;
                    stack_cells[top++] = a * c + b;
                }
            }
        }
        if (size > *biggest) *biggest = size;
    }
}

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    for (int i = 0; i < r; i++) scanf("%501s", grid[i]);
    int clusters, biggest;
    tower_clusters(r, c, &clusters, &biggest);
    printf("%d %d\n", clusters, biggest);
    return 0;
}
