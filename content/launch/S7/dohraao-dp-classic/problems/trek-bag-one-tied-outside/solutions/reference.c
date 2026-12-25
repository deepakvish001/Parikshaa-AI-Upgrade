#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_use(int W, int T, int n, const int* w, const int* v) {
    static long long freeRow[5001], tied[5001];
    for (int i = 0; i < n; i++) {
        int x = w[i];
        for (int c = W; c >= x; c--)
            if (tied[c - x] + v[i] > tied[c]) tied[c] = tied[c - x] + v[i];
        if (x <= T)
            for (int c = 0; c <= W; c++)
                if (freeRow[c] + v[i] > tied[c]) tied[c] = freeRow[c] + v[i];
        for (int c = W; c >= x; c--)
            if (freeRow[c - x] + v[i] > freeRow[c]) freeRow[c] = freeRow[c - x] + v[i];
    }
    return freeRow[W] > tied[W] ? freeRow[W] : tied[W];
}

int main(void) {
    static int w[100], v[100];
    int n, W, T;
    if (scanf("%d %d %d", &n, &W, &T) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &w[i], &v[i]);
    printf("%lld\n", best_use(W, T, n, w, v));
    return 0;
}
