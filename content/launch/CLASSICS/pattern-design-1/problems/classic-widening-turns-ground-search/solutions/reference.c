#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write the r * c tiles, in order, into rows[] and cols[] (rows and columns from 1). */
void search_order(int r, int c, int sr, int sc, int* rows, int* cols) {
    const int dr[4] = {0, 1, 0, -1};
    const int dc[4] = {1, 0, -1, 0};
    int total = r * c, found = 0;
    rows[found] = sr;
    cols[found] = sc;
    found++;
    int i = sr, j = sc, d = 0, len = 1;
    while (found < total) {
        int di = dr[d % 4], dj = dc[d % 4];
        if (di == 0 && i >= 1 && i <= r) {
            int from = dj == 1 ? (j + 1 > 1 ? j + 1 : 1) : (j - 1 < c ? j - 1 : c);
            int to = dj == 1 ? (j + len < c ? j + len : c) : (j - len > 1 ? j - len : 1);
            for (int y = from; dj == 1 ? y <= to : y >= to; y += dj) {
                rows[found] = i;
                cols[found] = y;
                found++;
            }
        } else if (dj == 0 && j >= 1 && j <= c) {
            int from = di == 1 ? (i + 1 > 1 ? i + 1 : 1) : (i - 1 < r ? i - 1 : r);
            int to = di == 1 ? (i + len < r ? i + len : r) : (i - len > 1 ? i - len : 1);
            for (int x = from; di == 1 ? x <= to : x >= to; x += di) {
                rows[found] = x;
                cols[found] = j;
                found++;
            }
        }
        i += di * len;
        j += dj * len;
        d++;
        if (d % 2 == 0) len++;
    }
}

int main(void) {
    int r, c, sr, sc;
    if (scanf("%d %d %d %d", &r, &c, &sr, &sc) != 4) return 0;
    int* rows = (int*)malloc(sizeof(int) * (size_t)r * c);
    int* cols = (int*)malloc(sizeof(int) * (size_t)r * c);
    search_order(r, c, sr, sc, rows, cols);
    for (int k = 0; k < r * c; k++) printf("%d %d\n", rows[k], cols[k]);
    free(rows);
    free(cols);
    return 0;
}
