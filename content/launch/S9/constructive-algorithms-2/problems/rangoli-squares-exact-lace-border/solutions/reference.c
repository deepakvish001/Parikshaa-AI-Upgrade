#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes k squares into row and col and returns 1, or returns 0 when it cannot be done. */
int rangoli_shape(int k, int p, int* row, int* col) {
    int half = p / 2;
    if (p % 2 == 1 || half > k + 1) return 0;
    int rows = 1;
    while (rows < half && (long long)rows * (half - rows) < k) rows++;
    if (rows >= half) return 0;
    int cols = half - rows;
    int size = 0;
    for (int c = 1; c <= cols; c++) {
        row[size] = 1;
        col[size++] = c;
    }
    for (int r = 2; r <= rows; r++) {
        row[size] = r;
        col[size++] = 1;
    }
    int r = 2, c = 2;
    while (size < k) {
        row[size] = r;
        col[size++] = c;
        c++;
        if (c > cols) {
            r++;
            c = 2;
        }
    }
    return 1;
}

int main(void) {
    int k, p;
    if (scanf("%d %d", &k, &p) != 2) return 0;
    static int row[50005], col[50005];
    if (!rangoli_shape(k, p, row, col)) {
        printf("NO\n");
        return 0;
    }
    printf("YES\n");
    for (int i = 0; i < k; i++) printf("%d %d\n", row[i], col[i]);
    return 0;
}
