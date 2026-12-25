#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* grid holds r sorted rows of c values each, one row after another. Returns the median of all. */
int middle_score(const int* grid, int r, int c) {
    int need = r * c / 2 + 1;
    int lo = grid[0], hi = grid[c - 1];
    for (int i = 0; i < r; i++) {
        if (grid[i * c] < lo) lo = grid[i * c];
        if (grid[i * c + c - 1] > hi) hi = grid[i * c + c - 1];
    }
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        int total = 0;
        for (int i = 0; i < r; i++) {
            const int* row = grid + i * c;
            int left = 0, right = c;
            while (left < right) {
                int m = (left + right) / 2;
                if (row[m] <= mid) left = m + 1;
                else right = m;
            }
            total += left;
        }
        if (total < need) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    int* grid = (int*)malloc((size_t)r * c * sizeof(int));
    for (int i = 0; i < r * c; i++) scanf("%d", &grid[i]);
    printf("%d\n", middle_score(grid, r, c));
    free(grid);
    return 0;
}
