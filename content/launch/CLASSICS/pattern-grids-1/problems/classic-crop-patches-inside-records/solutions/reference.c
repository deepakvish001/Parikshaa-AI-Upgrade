#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* record and crop are rows strings of cols characters '0' or '1'. Return the number of clean patches. */
int count_inside(char** record, char** crop, int rows, int cols) {
    char* seen = (char*)calloc((size_t)rows * cols, 1);
    int* todo = (int*)malloc((size_t)rows * cols * sizeof(int));
    int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1};
    int total = 0;
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            if (crop[i][j] != '1' || seen[i * cols + j]) continue;
            seen[i * cols + j] = 1;
            int top = 0, clean = 1;
            todo[top++] = i * cols + j;
            while (top > 0) {
                int cell = todo[--top];
                if (record[cell / cols][cell % cols] == '0') clean = 0;
                for (int d = 0; d < 4; d++) {
                    int nr = cell / cols + dr[d], nc = cell % cols + dc[d];
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && crop[nr][nc] == '1' && !seen[nr * cols + nc]) {
                        seen[nr * cols + nc] = 1;
                        todo[top++] = nr * cols + nc;
                    }
                }
            }
            total += clean;
        }
    }
    free(seen);
    free(todo);
    return total;
}

int main(void) {
    int rows, cols;
    if (scanf("%d %d", &rows, &cols) != 2) return 0;
    char** maps = (char**)malloc((size_t)rows * 2 * sizeof(char*));
    for (int i = 0; i < 2 * rows; i++) {
        maps[i] = (char*)malloc((size_t)cols + 1);
        scanf("%s", maps[i]);
    }
    printf("%d\n", count_inside(maps, maps + rows, rows, cols));
    for (int i = 0; i < 2 * rows; i++) free(maps[i]);
    free(maps);
    return 0;
}
