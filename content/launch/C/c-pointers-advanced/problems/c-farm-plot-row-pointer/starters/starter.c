#include <stdio.h>

// Write void first_count(int (*plot)[5], int rows, int row_total[], int col_total[], int *all) here.
void first_count(int (*plot)[5], int rows, int row_total[], int col_total[], int *all) {
}

// Write void replant(int (*plot)[5], int rows, int r, int c, int v, int row_total[], int col_total[], int *all) here.
void replant(int (*plot)[5], int rows, int r, int c, int v, int row_total[], int col_total[], int *all) {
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
