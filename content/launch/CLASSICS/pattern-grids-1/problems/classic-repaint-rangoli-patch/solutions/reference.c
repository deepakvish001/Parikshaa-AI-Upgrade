#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* grid has rows * cols tiles, row after row. Change the patch of (row, col) to colour, in place. */
void repaint(int* grid, int rows, int cols, int row, int col, int colour) {
    int old = grid[row * cols + col];
    if (old == colour) return;
    int* todo = (int*)malloc((size_t)rows * cols * sizeof(int));
    int top = 0;
    grid[row * cols + col] = colour;
    todo[top++] = row * cols + col;
    int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1};
    while (top > 0) {
        int cell = todo[--top];
        for (int d = 0; d < 4; d++) {
            int nr = cell / cols + dr[d], nc = cell % cols + dc[d];
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr * cols + nc] == old) {
                grid[nr * cols + nc] = colour;
                todo[top++] = nr * cols + nc;
            }
        }
    }
    free(todo);
}

int main(void) {
    int rows, cols;
    if (scanf("%d %d", &rows, &cols) != 2) return 0;
    int* grid = (int*)malloc((size_t)rows * cols * sizeof(int));
    for (int i = 0; i < rows * cols; i++) scanf("%d", &grid[i]);
    int row, col, colour;
    scanf("%d %d %d", &row, &col, &colour);
    repaint(grid, rows, cols, row, col, colour);
    for (int i = 0; i < rows; i++)
        for (int j = 0; j < cols; j++) printf("%d%c", grid[i * cols + j], j + 1 < cols ? ' ' : '\n');
    free(grid);
    return 0;
}
