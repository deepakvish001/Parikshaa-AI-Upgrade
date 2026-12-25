#include <stdio.h>

void first_count(int (*plot)[5], int rows, int row_total[], int col_total[], int *all) {
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < 5; c++) {
            row_total[r] += plot[r][c];
            col_total[c] += plot[r][c];
            *all += plot[r][c];
        }
}

void replant(int (*plot)[5], int rows, int r, int c, int v, int row_total[], int col_total[], int *all) {
    (void)rows;
    int diff = v - plot[r][c];
    plot[r][c] = v;
    row_total[r] += diff;
    col_total[c] += diff;
    *all += diff;
}

int main(void) {
    static int plot[20000][5];
    static int row_total[20000];
    int col_total[5] = {0};
    int all = 0;
    int rows, q;
    if (scanf("%d", &rows) != 1) return 0;
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < 5; c++) scanf("%d", &plot[r][c]);
    first_count(plot, rows, row_total, col_total, &all);
    scanf("%d", &q);
    while (q-- > 0) {
        int kind, r, c, v;
        scanf("%d", &kind);
        if (kind == 1) {
            scanf("%d %d %d", &r, &c, &v);
            replant(plot, rows, r - 1, c - 1, v, row_total, col_total, &all);
        } else if (kind == 2) {
            scanf("%d", &r);
            printf("%d\n", row_total[r - 1]);
        } else if (kind == 3) {
            scanf("%d", &c);
            printf("%d\n", col_total[c - 1]);
        } else {
            printf("%d\n", all);
        }
    }
    printf("%d\n", all);
    return 0;
}
