#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long larger(long long a, long long b) { return a > b ? a : b; }

/* side[i][j] and below[i][j] as in the statement. Returns the largest total value. */
long long best_paths(int n, int m, long long side[][13], long long below[][13]) {
    int size = 1 << (m - 1);
    long long* no_left = (long long*)calloc(size, sizeof(long long));
    long long* left = (long long*)calloc(size, sizeof(long long));
    for (int mask = 0; mask < size; mask++)
        for (int j = 0; j < m - 1; j++)
            if (mask >> j & 1) no_left[mask] += side[0][j];
    for (int i = 1; i < n; i++) {
        for (int mask = 0; mask < size; mask++) left[mask] = no_left[mask] + below[i - 1][0];
        for (int j = 0; j < m - 1; j++) {
            long long down = side[i][j], right = below[i - 1][j + 1];
            int bit = 1 << j;
            for (int a = 0; a < size; a++) {
                if (a & bit) continue;
                int b = a | bit;
                long long y = no_left[b], p = left[a], q = left[b];
                no_left[b] = larger(y, q) + down;
                left[b] = larger(larger(y, q), p) + down + right;
                left[a] = larger(p, q) + right;
            }
        }
        for (int mask = 0; mask < size; mask++) no_left[mask] = larger(no_left[mask], left[mask]);
    }
    long long best = no_left[0];
    for (int mask = 1; mask < size; mask++) best = larger(best, no_left[mask]);
    free(no_left);
    free(left);
    return best;
}

int main(void) {
    static long long side[40][13], below[40][13];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m - 1; j++) scanf("%lld", &side[i][j]);
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < m; j++) scanf("%lld", &below[i][j]);
    printf("%lld\n", best_paths(n, m, side, below));
    return 0;
}
