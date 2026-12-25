#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_moves(int rows, int cols, char** grid, const int* gears, int k) {
    int cells = rows * cols;
    char* seen = (char*)calloc((size_t)cells * k, 1);
    int* frontier = (int*)malloc(cells * sizeof(int));
    int* found = (int*)malloc(cells * sizeof(int));
    int size = 0, moves = 0, answer = -1;
    const int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    for (int i = 0; i < cells; i++)
        if (grid[i / cols][i % cols] == 'S') frontier[size++] = i;
    seen[(size_t)frontier[0] * k] = 1;
    while (size > 0 && answer < 0) {
        int step = gears[moves % k];
        moves++;
        int phase = moves % k, count = 0;
        for (int i = 0; i < size && answer < 0; i++) {
            for (int d = 0; d < 4; d++) {
                int r = frontier[i] / cols, c = frontier[i] % cols, ok = 1;
                for (int s = 0; s < step && ok; s++) {
                    r += dr[d];
                    c += dc[d];
                    ok = r >= 0 && r < rows && c >= 0 && c < cols && grid[r][c] != '#';
                }
                if (!ok) continue;
                if (grid[r][c] == 'T') {
                    answer = moves;
                    break;
                }
                int to = r * cols + c;
                if (!seen[(size_t)to * k + phase]) {
                    seen[(size_t)to * k + phase] = 1;
                    found[count++] = to;
                }
            }
        }
        int* swap = frontier;
        frontier = found;
        found = swap;
        size = count;
    }
    free(seen);
    free(frontier);
    free(found);
    return answer;
}

int main(void) {
    int rows, cols, k, gears[4];
    if (scanf("%d %d %d", &rows, &cols, &k) != 3) return 0;
    for (int i = 0; i < k; i++) scanf("%d", &gears[i]);
    char** grid = (char**)malloc(rows * sizeof(char*));
    for (int i = 0; i < rows; i++) {
        grid[i] = (char*)malloc(cols + 1);
        scanf("%s", grid[i]);
    }
    printf("%d\n", fewest_moves(rows, cols, grid, gears, k));
    return 0;
}
