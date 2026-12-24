#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_trek(int k, const int* v, const int* p, const int* w, int n) {
    const int NEG = -1000000000;
    int** shut = (int**)malloc(n * sizeof(int*));
    int** opened = (int**)malloc(n * sizeof(int*));
    int* len = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        shut[i] = (int*)malloc(2 * sizeof(int));
        opened[i] = (int*)malloc(2 * sizeof(int));
        shut[i][0] = opened[i][0] = NEG;
        shut[i][1] = opened[i][1] = v[i];
        len[i] = 2;
    }
    for (int c = n - 1; c > 0; c--) {
        int u = p[c], d = w[c];
        int la = len[u], lb = len[c];
        int size = la + lb - 2 < k ? la + lb - 2 : k;
        int total = size + 1 > la ? size + 1 : la;
        int* na = (int*)malloc(total * sizeof(int));
        int* no = (int*)malloc(total * sizeof(int));
        for (int i = 0; i < total; i++) {
            na[i] = i < la ? shut[u][i] : NEG;
            no[i] = i < la ? opened[u][i] : NEG;
        }
        for (int i = 1; i < la; i++) {
            for (int j = 1; j < lb && i + j <= size; j++) {
                int x = shut[u][i] + shut[c][j] - 2 * d;
                int y = opened[u][i] + shut[c][j] - 2 * d;
                int z = shut[u][i] + opened[c][j] - d;
                if (x > na[i + j]) na[i + j] = x;
                if (z > y) y = z;
                if (y > no[i + j]) no[i + j] = y;
            }
        }
        free(shut[u]);
        free(opened[u]);
        free(shut[c]);
        free(opened[c]);
        shut[u] = na;
        opened[u] = no;
        len[u] = total;
    }
    return opened[0][k];
}

int main(void) {
    static int v[1500], p[1500], w[1500];
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    for (int i = 1; i < n; i++) {
        scanf("%d %d", &p[i], &w[i]);
        p[i]--;
    }
    printf("%d\n", best_trek(k, v, p, w, n));
    return 0;
}
