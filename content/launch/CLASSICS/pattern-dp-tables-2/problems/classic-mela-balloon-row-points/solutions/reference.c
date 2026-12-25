#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int colourOf[101], sizeOf[101], memo[101][101][101];

static int solve(int l, int r, int k) {
    if (l > r) return 0;
    if (memo[l][r][k]) return memo[l][r][k];
    int total = sizeOf[l] + k;
    int best = total * total + solve(l + 1, r, 0);
    for (int m = l + 2; m <= r; m++) {
        if (colourOf[m] != colourOf[l]) continue;
        int value = solve(l + 1, m - 1, 0) + solve(m, r, total);
        if (value > best) best = value;
    }
    memo[l][r][k] = best;
    return best;
}

/* Return the largest total points for n balloons. */
int max_points(const int* colour, int n) {
    int runs = 0;
    for (int i = 0; i < n; i++) {
        if (runs && colourOf[runs - 1] == colour[i]) {
            sizeOf[runs - 1]++;
        } else {
            colourOf[runs] = colour[i];
            sizeOf[runs] = 1;
            runs++;
        }
    }
    return solve(0, runs - 1, 0);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    static int colour[100];
    for (int i = 0; i < n; i++) scanf("%d", &colour[i]);
    printf("%d\n", max_points(colour, n));
    return 0;
}
