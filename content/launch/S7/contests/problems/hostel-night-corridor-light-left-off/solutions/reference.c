#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* floor holds one string of cols characters per row. Returns the number of paths that end with the light off. */
long long dark_ways(int rows, int cols, char floor[][501]) {
    const long long mod = 1000000007;
    long long off[500] = {0}, on[500] = {0};
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            long long a = off[j], b = on[j];
            if (i == 0 && j == 0) a = 1;
            if (j > 0) {
                a = (a + off[j - 1]) % mod;
                b = (b + on[j - 1]) % mod;
            }
            if (floor[i][j] == '#') a = b = 0;
            else if (floor[i][j] == 'S') {
                long long t = a;
                a = b;
                b = t;
            }
            off[j] = a;
            on[j] = b;
        }
    }
    return off[cols - 1];
}

int main(void) {
    static char floor[500][501];
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    for (int i = 0; i < r; i++) scanf("%500s", floor[i]);
    printf("%lld\n", dark_ways(r, c, floor));
    return 0;
}
