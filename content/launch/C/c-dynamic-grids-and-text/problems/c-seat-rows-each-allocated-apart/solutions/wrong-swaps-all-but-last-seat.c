#include <stdio.h>
#include <stdlib.h>

int **make_seats(int r, int c) {
    int **seats = malloc((size_t)r * sizeof *seats);
    for (int i = 0; i < r; i++) seats[i] = calloc((size_t)c, sizeof **seats);
    return seats;
}

void swap_rows(int **seats, int c, int a, int b) {
    for (int j = 0; j + 1 < c; j++) {
        int t = seats[a][j];
        seats[a][j] = seats[b][j];
        seats[b][j] = t;
    }
}

int row_total(int **seats, int c, int i) {
    int sum = 0;
    for (int j = 0; j < c; j++) sum += seats[i][j];
    return sum;
}

void free_seats(int **seats, int r) {
    for (int i = 0; i < r; i++) free(seats[i]);
    free(seats);
}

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
