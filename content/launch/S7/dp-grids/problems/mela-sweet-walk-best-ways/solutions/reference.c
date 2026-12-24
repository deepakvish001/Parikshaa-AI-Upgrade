#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* sweets holds the grid row by row (n * m numbers). Returns the best total and writes the walks modulo 10^9+7. */
int best_walks(int n, int m, const int* sweets, int* walks) {
    int* best = (int*)malloc(m * sizeof(int));
    int* ways = (int*)calloc(m, sizeof(int));
    for (int j = 0; j < m; j++) best[j] = -1;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            int top = best[j], number = ways[j];
            if (i == 0 && j == 0) {
                top = 0;
                number = 1;
            } else if (j > 0 && best[j - 1] > top) {
                top = best[j - 1];
                number = ways[j - 1];
            } else if (j > 0 && best[j - 1] == top) {
                number = (number + ways[j - 1]) % 1000000007;
            }
            best[j] = top + sweets[i * m + j];
            ways[j] = number;
        }
    }
    int total = best[m - 1];
    *walks = ways[m - 1];
    free(best);
    free(ways);
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* sweets = (int*)malloc((size_t)n * m * sizeof(int));
    for (int i = 0; i < n * m; i++) scanf("%d", &sweets[i]);
    int walks;
    int total = best_walks(n, m, sweets, &walks);
    printf("%d %d\n", total, walks);
    free(sweets);
    return 0;
}
