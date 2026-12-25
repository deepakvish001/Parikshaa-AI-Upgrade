#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long smaller(long long a, long long b) { return a < b ? a : b; }

/* cost[i][j] is 0 for sacks. Returns the smallest total cost. */
long long lantern_cost(int n, int m, int cost[][8]) {
    const long long far_off = 1000000000000000000LL;
    int size = 1;
    for (int j = 0; j < m; j++) size *= 3;
    /* plain, bright, owed: the current row has nothing yet, a lantern, an open promise */
    long long* plain = (long long*)malloc(size * sizeof(long long));
    long long* bright = (long long*)malloc(size * sizeof(long long));
    long long* owed = (long long*)malloc(size * sizeof(long long));
    for (int x = 0; x < size; x++) plain[x] = bright[x] = owed[x] = far_off;
    plain[0] = 0;
    for (int i = 0; i < n; i++) {
        int step = 1;
        for (int j = 0; j < m; j++) {
            long long price = cost[i][j];
            for (int x = 0; x < size; x++) {
                if (x / step % 3 != 0) continue;
                int y = x + step, z = y + step;
                long long a = plain[x], c = plain[z];
                long long quiet = smaller(smaller(a, plain[y]), smaller(bright[x], bright[y]));
                if (price > 0) {
                    long long open = smaller(smaller(c, bright[z]), smaller(owed[x], smaller(owed[y], owed[z])));
                    plain[x] = far_off;
                    plain[z] = smaller(c, a);
                    owed[x] = smaller(owed[x], a);
                    bright[y] = smaller(bright[y], smaller(quiet, open) + price);
                } else {
                    plain[x] = quiet;
                    plain[y] = plain[z] = far_off;
                    bright[x] = bright[y] = bright[z] = far_off;
                    owed[x] = owed[y] = owed[z] = far_off;
                }
            }
            step *= 3;
        }
        for (int x = 0; x < size; x++) {
            plain[x] = smaller(plain[x], bright[x]);
            bright[x] = owed[x] = far_off;
        }
    }
    long long best = far_off;
    for (int x = 0; x < size; x++) {
        int rest = x;
        while (rest > 0 && rest % 3 != 2) rest /= 3;
        if (rest == 0) best = smaller(best, plain[x]);
    }
    free(plain);
    free(bright);
    free(owed);
    return best;
}

int main(void) {
    static int cost[25][8];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) scanf("%d", &cost[i][j]);
    printf("%lld\n", lantern_cost(n, m, cost));
    return 0;
}
