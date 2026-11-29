#include <stdio.h>

static int g[200000];
static int order[200000];

/* The grid is stored row after row in one array: cell (r, c) is g[r * m + c].
   Four bounds close in after each side. The last two sides of a ring run only if a row or a column is left.
   Returns how many values were written to order (always n * m). */
int spiral_order(const int *g, int n, int m, int *order) {
    int k = 0;
    int top = 0, bottom = n - 1, left = 0, right = m - 1;
    while (top <= bottom && left <= right) {
        for (int c = left; c <= right; c++) order[k++] = g[top * m + c];
        top++;
        for (int r = top; r <= bottom; r++) order[k++] = g[r * m + right];
        right--;
        if (top <= bottom) {
            for (int c = right; c >= left; c--) order[k++] = g[bottom * m + c];
            bottom--;
        }
        if (left <= right) {
            for (int r = bottom; r >= top; r--) order[k++] = g[r * m + left];
            left++;
        }
    }
    return k;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int k = 0; k < n * m; k++) scanf("%d", &g[k]);
    int total = spiral_order(g, n, m, order);
    for (int k = 0; k < total; k++) {
        if (k > 0) putchar(' ');
        printf("%d", order[k]);
    }
    putchar('\n');
    return 0;
}
