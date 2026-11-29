#include <stdio.h>

static int heights[100000], result[100000];

/* Rows start at 0, k, 2k, ...; the last row may have fewer than k students. Returns the number of rows. */
int row_tallest(const int *heights, int n, int k, int *result) {
    int rows = 0;
    for (int start = 0; start < n; start += k) {
        int best = heights[start];
        int end = start + k < n ? start + k : n;
        for (int j = start + 1; j < end; j++)
            if (heights[j] > best) best = heights[j];
        result[rows++] = best;
    }
    return rows;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &heights[i]);
    int rows = row_tallest(heights, n, k, result);
    for (int i = 0; i < rows; i++) {
        if (i > 0) putchar(' ');
        printf("%d", result[i]);
    }
    putchar('\n');
    return 0;
}
