#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the number of full rows and the first full row. */
void full_rows(int r, int c, char hall[][301], int* total, int* first) {
    *total = 0;
    *first = 0;
    for (int i = 0; i < r; i++) {
        int full = 1;
        for (int j = 0; j < c; j++)
            if (hall[i][j] == '.') full = 0;
        if (full) {
            (*total)++;
            if (*first == 0) *first = i + 1;
        }
    }
}

int main(void) {
    static char hall[300][301];
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    for (int i = 0; i < r; i++) scanf("%300s", hall[i]);
    int total, first;
    full_rows(r, c, hall, &total, &first);
    printf("%d %d\n", total, first);
    return 0;
}
