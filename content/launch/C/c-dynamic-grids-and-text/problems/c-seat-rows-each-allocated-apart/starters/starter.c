#include <stdio.h>
#include <stdlib.h>

// Write the four functions.
int **make_seats(int r, int c) { return NULL; }
void swap_rows(int **seats, int c, int a, int b) {}
int row_total(int **seats, int c, int i) { return 0; }
void free_seats(int **seats, int r) {}

int main(void) {
    int r, c, q;
    if (scanf("%d %d %d", &r, &c, &q) != 3) return 0;
    int **seats = make_seats(r, c);
    while (q--) {
        int kind, i, j, v;
        if (scanf("%d %d", &kind, &i) != 2) return 0;
        if (kind == 1) {
            if (scanf("%d %d", &j, &v) != 2) return 0;
            seats[i][j] = v;
        } else if (kind == 2) {
            if (scanf("%d", &j) != 1) return 0;
            swap_rows(seats, c, i, j);
        } else if (kind == 3) {
            free(seats[i]);
            seats[i] = calloc((size_t)c, sizeof **seats);
        } else {
            printf("%d\n", row_total(seats, c, i));
        }
    }
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) printf("%d%c", seats[i][j], j + 1 < c ? ' ' : '\n');
    free_seats(seats, r);
    return 0;
}
