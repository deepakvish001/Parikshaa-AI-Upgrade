#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_breaks(int n, int w, int r, const int* joy) {
    int size = 1 << (w - 1), full = size - 1;
    int dp[512], next[512];
    for (int m = 0; m < size; m++) dp[m] = -1;
    dp[0] = 0;
    for (int i = 0; i < n; i++) {
        for (int m = 0; m < size; m++) next[m] = -1;
        for (int mask = 0; mask < size; mask++) {
            int value = dp[mask];
            if (value < 0) continue;
            int study = (mask << 1) & full;
            if (value > next[study]) next[study] = value;
            if (__builtin_popcount(mask) < r) {
                int off = ((mask << 1) | 1) & full;
                if (value + joy[i] > next[off]) next[off] = value + joy[i];
            }
        }
        for (int m = 0; m < size; m++) dp[m] = next[m];
    }
    int best = 0;
    for (int m = 0; m < size; m++)
        if (dp[m] > best) best = dp[m];
    return best;
}

int main(void) {
    static int joy[2000];
    int n, w, r;
    if (scanf("%d %d %d", &n, &w, &r) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &joy[i]);
    printf("%d\n", best_breaks(n, w, r, joy));
    return 0;
}
