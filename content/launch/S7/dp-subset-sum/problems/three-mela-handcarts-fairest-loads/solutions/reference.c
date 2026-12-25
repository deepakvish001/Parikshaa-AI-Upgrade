#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the smallest (heaviest - lightest) over all loadings of three carts. */
int smallest_spread(int n, const int* w) {
    static char can[1201][1201];
    int total = 0, seen = 0;
    can[0][0] = 1;
    for (int i = 0; i < n; i++) total += w[i];
    for (int i = 0; i < n; i++) {
        int x = w[i];
        seen += x;
        for (int a = seen; a >= 0; a--) {
            for (int b = seen - a; b >= 0; b--) {
                if ((a >= x && can[a - x][b]) || (b >= x && can[a][b - x])) can[a][b] = 1;
            }
        }
    }
    int best = total;
    for (int a = 0; a <= total; a++) {
        for (int b = 0; a + b <= total; b++) {
            if (!can[a][b]) continue;
            int c = total - a - b;
            int hi = a > b ? a : b, lo = a < b ? a : b;
            if (c > hi) hi = c;
            if (c < lo) lo = c;
            if (hi - lo < best) best = hi - lo;
        }
    }
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int w[40];
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    printf("%d\n", smallest_spread(n, w));
    return 0;
}
