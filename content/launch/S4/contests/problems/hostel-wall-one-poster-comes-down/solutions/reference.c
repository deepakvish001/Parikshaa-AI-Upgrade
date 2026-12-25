#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* posters[i] is {r1, c1, r2, c2}, rows and columns from 1. Returns the bare tiles and writes the poster number. */
int remove_one(int R, int C, int k, const int (*posters)[4], int* number) {
    int w = C + 2;
    int* diff = (int*)calloc((size_t)(R + 2) * w, sizeof(int));
    int* single = (int*)calloc((size_t)(R + 1) * w, sizeof(int));
    int* column = (int*)calloc(w, sizeof(int));
    for (int i = 0; i < k; i++) {
        const int* p = posters[i];
        diff[p[0] * w + p[1]]++;
        diff[p[0] * w + p[3] + 1]--;
        diff[(p[2] + 1) * w + p[1]]--;
        diff[(p[2] + 1) * w + p[3] + 1]++;
    }
    int bare = 0;
    for (int r = 1; r <= R; r++) {
        int running = 0, marked = 0;
        for (int c = 1; c <= C; c++) {
            column[c] += diff[r * w + c];
            running += column[c];
            if (running == 0) bare++;
            if (running == 1) marked++;
            single[r * w + c] = single[(r - 1) * w + c] + marked;
        }
    }
    int best = -1;
    for (int i = 0; i < k; i++) {
        int r1 = posters[i][0], c1 = posters[i][1], r2 = posters[i][2], c2 = posters[i][3];
        int alone = single[r2 * w + c2] - single[r2 * w + c1 - 1] - single[(r1 - 1) * w + c2] + single[(r1 - 1) * w + c1 - 1];
        if (alone > best) {
            best = alone;
            *number = i + 1;
        }
    }
    free(diff);
    free(single);
    free(column);
    return bare + best;
}

static int sheets[40005][4];

int main(void) {
    int R, C, k;
    if (scanf("%d %d %d", &R, &C, &k) != 3) return 0;
    for (int i = 0; i < k; i++) scanf("%d %d %d %d", &sheets[i][0], &sheets[i][1], &sheets[i][2], &sheets[i][3]);
    int number;
    int bare = remove_one(R, C, k, (const int (*)[4])sheets, &number);
    printf("%d %d\n", bare, number);
    return 0;
}
