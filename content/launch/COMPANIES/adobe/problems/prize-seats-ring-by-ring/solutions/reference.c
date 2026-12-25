#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* grid holds the rows one after another. Writes the picked tokens into out and returns how many. */
int prize_tokens(const int* grid, int rows, int cols, int k, int* out) {
    int got = 0, count = 0;
    int top = 0, bottom = rows - 1, left = 0, right = cols - 1, anti = 0;
    int* ring = (int*)malloc(sizeof(int) * (2 * (rows + cols) + 4));
    while (top <= bottom && left <= right) {
        int n = 0;
        for (int c = left; c <= right; c++) ring[n++] = top * cols + c;
        for (int r = top + 1; r <= bottom; r++) ring[n++] = r * cols + right;
        if (top < bottom && left < right) {
            for (int c = right - 1; c >= left; c--) ring[n++] = bottom * cols + c;
            for (int r = bottom - 1; r > top; r--) ring[n++] = r * cols + left;
            if (anti)
                for (int i = 1, j = n - 1; i < j; i++, j--) {
                    int t = ring[i];
                    ring[i] = ring[j];
                    ring[j] = t;
                }
        }
        for (int i = 0; i < n; i++) {
            count++;
            if (count % k == 0) out[got++] = grid[ring[i]];
        }
        top++, bottom--, left++, right--;
        anti = !anti;
    }
    free(ring);
    return got;
}

int main(void) {
    int rows, cols, k;
    if (scanf("%d %d %d", &rows, &cols, &k) != 3) return 0;
    int* grid = (int*)malloc(sizeof(int) * rows * cols);
    int* out = (int*)malloc(sizeof(int) * rows * cols);
    for (int i = 0; i < rows * cols; i++) scanf("%d", &grid[i]);
    int got = prize_tokens(grid, rows, cols, k, out);
    if (got == 0) printf("-1");
    for (int i = 0; i < got; i++) printf(i ? " %d" : "%d", out[i]);
    printf("\n");
    return 0;
}
