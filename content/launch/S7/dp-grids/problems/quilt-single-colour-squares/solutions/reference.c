#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* quilt[i] is row i as a string of length m. Return the number of plain square pieces. */
long long count_squares(int n, int m, char** quilt) {
    long long total = 0;
    int* above = (int*)calloc(m, sizeof(int));
    int* side = (int*)calloc(m, sizeof(int));
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            char colour = quilt[i][j];
            side[j] = 1;
            if (i > 0 && j > 0 && quilt[i][j - 1] == colour && quilt[i - 1][j] == colour && quilt[i - 1][j - 1] == colour) {
                int low = side[j - 1];
                if (above[j] < low) low = above[j];
                if (above[j - 1] < low) low = above[j - 1];
                side[j] = 1 + low;
            }
            total += side[j];
        }
        for (int j = 0; j < m; j++) above[j] = side[j];
    }
    free(above);
    free(side);
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    char** quilt = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        quilt[i] = (char*)malloc(m + 1);
        scanf("%s", quilt[i]);
    }
    printf("%lld\n", count_squares(n, m, quilt));
    return 0;
}
