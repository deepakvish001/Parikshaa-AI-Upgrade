#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* height holds n rows of m values, row after row. */
int clear_views(const int* height, int n, int m) {
    int total = 0;
    int* tallest = (int*)calloc(m, sizeof(int));
    for (int r = 0; r < n; r++) {
        const int* row = height + (long)r * m;
        for (int c = 0; c < m; c++) {
            int front = tallest[c];
            if (c > 0 && tallest[c - 1] > front) front = tallest[c - 1];
            if (c + 1 < m && tallest[c + 1] > front) front = tallest[c + 1];
            if (row[c] > front) total++;
        }
        for (int c = 0; c < m; c++)
            if (row[c] > tallest[c]) tallest[c] = row[c];
    }
    free(tallest);
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* height = (int*)malloc((size_t)n * m * sizeof(int));
    for (int i = 0; i < n * m; i++) scanf("%d", &height[i]);
    printf("%d\n", clear_views(height, n, m));
    free(height);
    return 0;
}
