#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of pavings modulo 1000000007. */
long long count_pavings(int r, int c, char grid[][16]) {
    static int first[39366], second[39366];
    int* ways = first;
    int* nxt = second;
    const int mod = 1000000007;
    int power[10] = {1};
    for (int j = 1; j <= c; j++) power[j] = power[j - 1] * 3;
    int states = power[c] * 2;
    ways[0] = 1;
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            int is_free = grid[i][j] == '.';
            int left = j > 0 && is_free && grid[i][j - 1] == '.';
            int block = i > 0 && left && grid[i - 1][j] == '.' && grid[i - 1][j - 1] == '.';
            int down = i + 1 < r && grid[i + 1][j] == '.';
            int unit = power[j];
            memset(nxt, 0, states * sizeof(int));
            for (int key = 0; key < states; key++) {
                int value = ways[key];
                if (value == 0) continue;
                int code = key >> 1;
                int up = j > 0 && (key & 1);
                int old = code / unit % 3;
                int base = code - old * unit;
                if (!is_free) {
                    nxt[base * 2] = (nxt[base * 2] + value) % mod;
                } else if (old == 1) {
                    nxt[base * 2 + 1] = (nxt[base * 2 + 1] + value) % mod;
                } else {
                    if (!block || up || old == 2) {
                        nxt[base * 2] = (nxt[base * 2] + value) % mod;
                        if (down) nxt[(base + unit) * 2] = (nxt[(base + unit) * 2] + value) % mod;
                    }
                    if (left && !up && code / power[j - 1] % 3 == 0) {
                        int to = (base + 2 * unit) * 2;
                        nxt[to] = (nxt[to] + value) % mod;
                    }
                }
            }
            int* swap = ways;
            ways = nxt;
            nxt = swap;
        }
    }
    long long total = 0;
    for (int key = 0; key < states; key++) total = (total + ways[key]) % mod;
    return total;
}

int main(void) {
    static char grid[64][16];
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    for (int i = 0; i < r; i++) scanf("%15s", grid[i]);
    printf("%lld\n", count_pavings(r, c, grid));
    return 0;
}
