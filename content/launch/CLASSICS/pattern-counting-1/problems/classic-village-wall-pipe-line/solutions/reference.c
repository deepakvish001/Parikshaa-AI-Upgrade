#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* Row r is width[start[r]] .. width[start[r + 1] - 1], from left to right. */
int fewest_cut(int m, const int* start, const int* width) {
    int* joints = (int*)malloc((start[m] + 1) * sizeof(int));
    int total = 0;
    for (int r = 0; r < m; r++) {
        int x = 0;
        for (int i = start[r]; i + 1 < start[r + 1]; i++) {
            x += width[i];
            joints[total++] = x;
        }
    }
    qsort(joints, total, sizeof(int), by_value);
    int best = 0, run = 0;
    for (int i = 0; i < total; i++) {
        run = (i > 0 && joints[i] == joints[i - 1]) ? run + 1 : 1;
        if (run > best) best = run;
    }
    free(joints);
    return m - best;
}

static int row_start[50005], widths[50005];

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int used = 0;
    for (int r = 0; r < m; r++) {
        int k;
        scanf("%d", &k);
        row_start[r] = used;
        for (int i = 0; i < k; i++) scanf("%d", &widths[used++]);
    }
    row_start[m] = used;
    printf("%d\n", fewest_cut(m, row_start, widths));
    return 0;
}
