#include <stdio.h>
#include <stdlib.h>

static int cmp_int(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

static int smaller(int a, int b) { return a < b ? a : b; }

int main(void) {
    int n[3], q;
    if (scanf("%d %d %d %d", &n[0], &n[1], &n[2], &q) != 4) return 0;
    int N = n[0] + n[1] + n[2];
    int *L[3];
    int *G = malloc(sizeof(int) * (size_t)N);
    int g = 0;
    for (int h = 0; h < 3; h++) {
        L[h] = malloc(sizeof(int) * (size_t)n[h]);
        for (int i = 0; i < n[h]; i++) {
            scanf("%d", &L[h][i]);
            G[g++] = L[h][i];
        }
    }
    /* G: every time of the 3 heats, sorted. Only these values can be an answer. */
    qsort(G, (size_t)N, sizeof(int), cmp_int);
    /* c[h][t]: how many times of heat h are <= G[t] */
    int *c[3];
    for (int h = 0; h < 3; h++) {
        c[h] = malloc(sizeof(int) * (size_t)N);
        int x = 0;
        for (int t = 0; t < N; t++) {
            while (x < n[h] && L[h][x] <= G[t]) x++;
            c[h][t] = x;
        }
    }
    for (int t = 0; t < q; t++) {
        int p1, p2, p3, k;
        scanf("%d %d %d %d", &p1, &p2, &p3, &k);
        int lo = 0, hi = N - 1, ans = N - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int have = smaller(p1, c[0][mid]) + smaller(p2, c[1][mid]) + smaller(p3, c[2][mid]);
            if (have >= k) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        printf("%d\n", G[ans]);
    }
    for (int h = 0; h < 3; h++) {
        free(L[h]);
        free(c[h]);
    }
    free(G);
    return 0;
}
