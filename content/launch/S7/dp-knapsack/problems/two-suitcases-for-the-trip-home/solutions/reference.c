#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_packing(int n, int A, int C, const int* weight, const int* joy) {
    static int best[105][105];
    for (int i = 0; i < n; i++) {
        int w = weight[i], j = joy[i];
        for (int a = A; a >= 0; a--) {
            for (int c = C; c >= 0; c--) {
                if (a >= w && best[a - w][c] + j > best[a][c]) best[a][c] = best[a - w][c] + j;
                if (c >= w && best[a][c - w] + j > best[a][c]) best[a][c] = best[a][c - w] + j;
            }
        }
    }
    return best[A][C];
}

int main(void) {
    int n, A, C, weight[100], joy[100];
    if (scanf("%d %d %d", &n, &A, &C) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &weight[i], &joy[i]);
    printf("%d\n", best_packing(n, A, C, weight, joy));
    return 0;
}
