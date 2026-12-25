#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the largest number of crates and writes the number of ways. */
int place_crates(int h, int w, char grid[][9], int* out_ways) {
    const int MOD = 1000000007;
    static int store[4][1 << 16];
    int *best = store[0], *ways = store[1], *nb = store[2], *nw = store[3];
    int size = 1 << (2 * w);
    for (int s = 0; s < size; s++) best[s] = -1;
    best[0] = 0;
    ways[0] = 1;
    for (int r = 0; r < h; r++) {
        for (int c = 0; c < w; c++) {
            int shift = 2 * c;
            for (int s = 0; s < size; s++) nb[s] = -1;
            for (int state = 0; state < size; state++) {
                if (best[state] < 0) continue;
                int above = state >> shift & 3;
                int left = c ? state >> (shift - 2) & 3 : 0;
                int cleared = state & ~(3 << shift);
                int choices = grid[r][c] == '.' && above != 2 && left != 2 && !(above && left) ? 2 : 1;
                for (int pick = 0; pick < choices; pick++) {
                    int key = cleared, total = best[state] + pick;
                    if (pick) key = left ? (cleared & ~(3 << (shift - 2))) | (10 << (shift - 2)) : cleared | ((above ? 2 : 1) << shift);
                    if (nb[key] < total) nb[key] = total, nw[key] = ways[state];
                    else if (nb[key] == total) nw[key] = (nw[key] + ways[state]) % MOD;
                }
            }
            int* t = best; best = nb; nb = t;
            t = ways; ways = nw; nw = t;
        }
    }
    int top = 0, total = 0;
    for (int s = 0; s < size; s++) if (best[s] > top) top = best[s];
    for (int s = 0; s < size; s++) if (best[s] == top) total = (total + ways[s]) % MOD;
    *out_ways = total;
    return top;
}

int main(void) {
    int h, w, total;
    static char grid[60][9];
    if (scanf("%d %d", &h, &w) != 2) return 0;
    for (int i = 0; i < h; i++) scanf("%8s", grid[i]);
    int top = place_crates(h, w, grid, &total);
    printf("%d %d\n", top, total);
    return 0;
}
