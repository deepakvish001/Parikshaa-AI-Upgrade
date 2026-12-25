#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* land has rows * cols squares, row after row. Return the total length of fence. */
int fence_length(const int* land, int rows, int cols) {
    int total = 0;
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            if (land[i * cols + j] == 0) continue;
            total += 4;
            if (i > 0 && land[(i - 1) * cols + j] == 1) total -= 2;
            if (j > 0 && land[i * cols + j - 1] == 1) total -= 2;
        }
    }
    return total;
}

int main(void) {
    int rows, cols;
    if (scanf("%d %d", &rows, &cols) != 2) return 0;
    int* land = (int*)malloc((size_t)rows * cols * sizeof(int));
    for (int i = 0; i < rows * cols; i++) scanf("%d", &land[i]);
    printf("%d\n", fence_length(land, rows, cols));
    free(land);
    return 0;
}
