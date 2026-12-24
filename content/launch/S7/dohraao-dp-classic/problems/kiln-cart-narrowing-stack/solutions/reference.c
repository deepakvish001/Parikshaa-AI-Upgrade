#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int richest_stack(int W, int n, const int* d, const int* w, const int* p) {
    static int tops[200][201];
    int best = 0;
    for (int i = 0; i < n; i++) {
        if (w[i] > W) continue;
        tops[i][w[i]] = p[i];
        for (int j = 0; j < i; j++) {
            if (d[j] < d[i]) continue;
            for (int c = w[i] + 1; c <= W; c++)
                if (tops[j][c - w[i]] && tops[j][c - w[i]] + p[i] > tops[i][c]) tops[i][c] = tops[j][c - w[i]] + p[i];
        }
        for (int c = 0; c <= W; c++)
            if (tops[i][c] > best) best = tops[i][c];
    }
    return best;
}

int main(void) {
    static int d[200], w[200], p[200];
    int n, W;
    if (scanf("%d %d", &n, &W) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d %d", &d[i], &w[i], &p[i]);
    printf("%d\n", richest_stack(W, n, d, w, p));
    return 0;
}
