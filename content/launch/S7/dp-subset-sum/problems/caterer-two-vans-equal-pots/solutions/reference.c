#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the smallest difference when the pot counts differ by at most 1. */
int van_gap(int n, const int* w) {
    static char can[51][20001];
    int half = n / 2;
    int total = 0;
    can[0][0] = 1;
    for (int i = 0; i < n; i++) {
        total += w[i];
        int top = i + 1 < half ? i + 1 : half;
        for (int k = top; k > 0; k--) {
            for (int s = total; s >= w[i]; s--) can[k][s] |= can[k - 1][s - w[i]];
        }
    }
    int best = total;
    for (int s = 0; s <= total; s++) {
        if (can[half][s] && abs(total - 2 * s) < best) best = abs(total - 2 * s);
    }
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int w[100];
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    printf("%d\n", van_gap(n, w));
    return 0;
}
