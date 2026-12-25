#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* r and c are numbered from 1. Return the number of walks modulo 1000000007. */
long long count_escapes(int rows, int cols, int moves, int r, int c) {
    const long long mod = 1000000007;
    const int dx[4] = {-1, 1, 0, 0}, dy[4] = {0, 0, -1, 1};
    long long ways[50][50] = {{0}};
    long long fresh[50][50];
    ways[r - 1][c - 1] = 1;
    long long total = 0;
    for (int step = 0; step < moves; step++) {
        memset(fresh, 0, sizeof(fresh));
        for (int x = 0; x < rows; x++) {
            for (int y = 0; y < cols; y++) {
                long long here = ways[x][y];
                if (here == 0) continue;
                for (int d = 0; d < 4; d++) {
                    int a = x + dx[d], b = y + dy[d];
                    if (a >= 0 && a < rows && b >= 0 && b < cols) {
                        fresh[a][b] = (fresh[a][b] + here) % mod;
                    } else {
                        total = (total + here) % mod;
                    }
                }
            }
        }
        memcpy(ways, fresh, sizeof(ways));
    }
    return total;
}

int main(void) {
    int rows, cols, moves, r, c;
    if (scanf("%d %d %d %d %d", &rows, &cols, &moves, &r, &c) != 5) return 0;
    printf("%lld\n", count_escapes(rows, cols, moves, r, c));
    return 0;
}
