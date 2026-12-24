#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int near_of(int u, int k, int c, int n) {
    if (k == 0) return u >= c ? u - c : -1;
    if (k == 1) return u + c < n ? u + c : -1;
    if (k == 2) return u % c > 0 ? u - 1 : -1;
    return u % c + 1 < c ? u + 1 : -1;
}

/* grid holds the r rows one after another. Return the largest gap of a walk of at most s steps, or -1. */
int best_gap(int r, int c, const char* grid, int s) {
    int n = r * c, tail = 0;
    int* gap = (int*)malloc(n * sizeof(int));
    int* queue = (int*)malloc(n * sizeof(int));
    int* d = (int*)malloc(n * sizeof(int));
    for (int u = 0; u < n; u++) gap[u] = -1;
    for (int u = 0; u < n; u++)
        if (grid[u] == 'G') {
            gap[u] = 0;
            queue[tail++] = u;
        }
    for (int h = 0; h < tail; h++) {
        int u = queue[h];
        for (int k = 0; k < 4; k++) {
            int v = near_of(u, k, c, n);
            if (v >= 0 && gap[v] < 0) {
                gap[v] = gap[u] + 1;
                queue[tail++] = v;
            }
        }
    }
    int low = -1, high = r + c;
    while (high - low > 1) {
        int g = (low + high) / 2, fits = 0;
        if (gap[0] >= g) {
            for (int u = 0; u < n; u++) d[u] = -1;
            d[0] = 0;
            queue[0] = 0;
            int end = 1;
            for (int h = 0; h < end; h++) {
                int u = queue[h];
                for (int k = 0; k < 4; k++) {
                    int v = near_of(u, k, c, n);
                    if (v >= 0 && d[v] < 0 && gap[v] >= g && grid[v] != '#') {
                        d[v] = d[u] + 1;
                        queue[end++] = v;
                    }
                }
            }
            fits = d[n - 1] >= 0 && d[n - 1] <= s;
        }
        if (fits) low = g;
        else high = g;
    }
    free(gap); free(queue); free(d);
    return low;
}

int main(void) {
    int r, c, s;
    if (scanf("%d %d %d", &r, &c, &s) != 3) return 0;
    char* grid = (char*)malloc(r * c + 1);
    for (int i = 0; i < r; i++) scanf("%s", grid + i * c);
    printf("%d\n", best_gap(r, c, grid, s));
    free(grid);
    return 0;
}
