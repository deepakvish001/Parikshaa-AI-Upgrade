#include <stdio.h>
#include <stdlib.h>

#define COLS 8

static long long row_part(const int *row, int left, int w) {
    long long s = 0;
    for (int c = left; c < left + w; c++) s += row[c];
    return s;
}

int (*best_block(int (*hall)[COLS], int rows, int h, int left, int w))[COLS] {
    long long cur = 0;
    for (int i = 0; i < h; i++) cur += row_part(hall[i], left, w);
    long long best = cur > 0 ? cur : 0;
    int (*found)[COLS] = hall;
    for (int t = 1; t + h <= rows; t++) {
        int (*top)[COLS] = hall + t;
        cur += row_part(top[h - 1], left, w) - row_part(top[-1], left, w);
        if (cur > best) {
            best = cur;
            found = top;
        }
    }
    return found;
}

long long picked_sum(int **picked, int h, int left, int w) {
    long long s = 0;
    for (int i = 0; i < h; i++) s += row_part(picked[i], left, w);
    return s;
}

int main(void) {
    int rows, q;
    if (scanf("%d %d", &rows, &q) != 2) return 0;
    int (*hall)[COLS] = malloc((size_t)rows * sizeof *hall);
    int **picked = malloc((size_t)rows * sizeof *picked);
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < COLS; c++)
            if (scanf("%d", &hall[r][c]) != 1) return 0;
    while (q-- > 0) {
        int kind, h, left, w;
        if (scanf("%d %d %d %d", &kind, &h, &left, &w) != 4) return 0;
        left--;
        if (kind == 1) {
            int (*block)[COLS] = best_block(hall, rows, h, left, w);
            if (block < hall || block > hall + (rows - h)) {
                puts("that block is not inside the hall");
                continue;
            }
            long long total = 0;
            for (int i = 0; i < h; i++)
                for (int c = left; c < left + w; c++) total += block[i][c];
            printf("%d %lld\n", (int)(block - hall) + 1, total);
        } else {
            for (int i = 0; i < h; i++) {
                int r;
                if (scanf("%d", &r) != 1) return 0;
                picked[i] = hall[r - 1];
            }
            printf("%lld\n", picked_sum(picked, h, left, w));
        }
    }
    free(picked);
    free(hall);
    return 0;
}
