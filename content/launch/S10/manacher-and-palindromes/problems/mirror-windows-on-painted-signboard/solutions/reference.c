#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of windows whose rows all read the same both ways. */
long long mirror_windows(char** board, int h, int w) {
    int size = 2 * w + 1;
    int* radii = (int*)calloc((size_t)h * size, sizeof(int));
    char* t = (char*)malloc(size);
    for (int i = 0; i < h; i++) {
        for (int j = 0; j < size; j++) t[j] = (j % 2) ? board[i][j / 2] : '#';
        int* d = radii + (size_t)i * size;
        int center = 0, right = 0;
        for (int c = 0; c < size; c++) {
            int r = 0;
            if (c < right) {
                r = d[2 * center - c];
                if (right - c < r) r = right - c;
            }
            while (c - r - 1 >= 0 && c + r + 1 < size && t[c - r - 1] == t[c + r + 1]) r++;
            d[c] = r;
            if (c + r > right) { center = c; right = c + r; }
        }
    }
    long long total = 0;
    int* values = (int*)malloc(h * sizeof(int));
    int* many = (int*)malloc(h * sizeof(int));
    for (int c = 1; c < size - 1; c++) {
        int top = 0;
        long long ending = 0;
        for (int i = 0; i < h; i++) {
            int value = (radii[(size_t)i * size + c] + 1) / 2, rows = 1;
            while (top > 0 && values[top - 1] >= value) {
                top--;
                ending -= (long long)values[top] * many[top];
                rows += many[top];
            }
            values[top] = value;
            many[top] = rows;
            top++;
            ending += (long long)value * rows;
            total += ending;
        }
    }
    free(radii);
    free(t);
    free(values);
    free(many);
    return total;
}

int main(void) {
    int h, w;
    if (scanf("%d %d", &h, &w) != 2) return 0;
    char** board = (char**)malloc(h * sizeof(char*));
    for (int i = 0; i < h; i++) {
        board[i] = (char*)malloc(w + 1);
        scanf("%s", board[i]);
    }
    printf("%lld\n", mirror_windows(board, h, w));
    return 0;
}
