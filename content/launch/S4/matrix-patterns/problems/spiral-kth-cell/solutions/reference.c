#include <stdio.h>
#include <stdlib.h>

static int n, m;
static int *g; /* cell (i, j) is g[i * m + j] */

static int walk(long long k) {
    /* The 4 boundaries of the part of the field that is not visited yet (0-based, inclusive). */
    int top = 0, bottom = n - 1, left = 0, right = m - 1;
    long long seen = 0;
    while (top <= bottom && left <= right) {
        for (int j = left; j <= right; j++) {
            if (++seen == k) return g[top * m + j];
        }
        top++;
        for (int i = top; i <= bottom; i++) {
            if (++seen == k) return g[i * m + right];
        }
        right--;
        if (top <= bottom) {
            for (int j = right; j >= left; j--) {
                if (++seen == k) return g[bottom * m + j];
            }
            bottom--;
        }
        if (left <= right) {
            for (int i = bottom; i >= top; i--) {
                if (++seen == k) return g[i * m + left];
            }
            left++;
        }
    }
    return -1; /* the field has fewer than k cells */
}

int main(void) {
    long long k;
    if (scanf("%d %d %lld", &n, &m, &k) != 3) return 0;
    g = malloc(sizeof(int) * (size_t)n * (size_t)m);
    for (long long t = 0; t < (long long)n * m; t++) scanf("%d", &g[t]);
    printf("%d\n", walk(k));
    free(g);
    return 0;
}
