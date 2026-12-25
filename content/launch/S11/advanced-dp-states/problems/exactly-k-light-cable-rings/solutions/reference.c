#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SLOTS_ (1 << 21)
static long long keys_[2][SLOTS_];
static int vals_[2][SLOTS_], list_[2][SLOTS_ / 2], size_[2];
static char used_[2][SLOTS_];

static void clear_(int side) {
    for (int i = 0; i < size_[side]; i++) used_[side][list_[side][i]] = 0;
    size_[side] = 0;
}

static void put_(int side, long long key, int value) {
    unsigned at = (unsigned)(((unsigned long long)key * 0x9E3779B97F4A7C15ULL) >> 43);
    while (used_[side][at] && keys_[side][at] != key) at = (at + 1) & (SLOTS_ - 1);
    if (!used_[side][at]) {
        used_[side][at] = 1;
        keys_[side][at] = key;
        vals_[side][at] = 0;
        list_[side][size_[side]++] = at;
    }
    vals_[side][at] = (int)(((long long)vals_[side][at] + value) % 998244353);
}
/* floor holds h strings of w characters. Return the number of ways modulo 998244353. */
int count_rings(int h, int w, int k, char (*floor)[11]) {
    int cur = 0;
    clear_(0);
    clear_(1);
    put_(cur, 0, 1);
    for (int r = 0; r < h; r++) {
        clear_(1 - cur);
        for (int i = 0; i < size_[cur]; i++) {
            int at = list_[cur][i];
            long long key = keys_[cur][at];
            put_(1 - cur, ((key >> 5) << 7) | (key & 31), vals_[cur][at]);
        }
        cur = 1 - cur;
        for (int c = 0; c < w; c++) {
            int free_tile = floor[r][c] == '.';
            int right = c + 1 < w && floor[r][c + 1] == '.';
            int down = r + 1 < h && floor[r + 1][c] == '.';
            int shift = 2 * c + 5, nxt = 1 - cur;
            clear_(nxt);
            for (int i = 0; i < size_[cur]; i++) {
                int slot = list_[cur][i], value = vals_[cur][slot];
                long long key = keys_[cur][slot];
                long long x = key >> shift & 3, y = key >> (shift + 2) & 3;
                long long base = key - (x << shift) - (y << (shift + 2));
                if (!free_tile) {
                    if (!x && !y) put_(nxt, base, value);
                } else if (!x && !y) {
                    if (right && down) put_(nxt, base + (1LL << shift) + (2LL << (shift + 2)), value);
                } else if (!x || !y) {
                    if (down) put_(nxt, base + ((x + y) << shift), value);
                    if (right) put_(nxt, base + ((x + y) << (shift + 2)), value);
                } else if (x == 1 && y == 1) {
                    int depth = 1, at = shift + 2;
                    while (depth) {
                        at += 2;
                        int plug = base >> at & 3;
                        depth += (plug == 1) - (plug == 2);
                    }
                    put_(nxt, base - (1LL << at), value);
                } else if (x == 2 && y == 2) {
                    int depth = 1, at = shift;
                    while (depth) {
                        at -= 2;
                        int plug = base >> at & 3;
                        depth += (plug == 2) - (plug == 1);
                    }
                    put_(nxt, base + (1LL << at), value);
                } else if (x == 2) {
                    put_(nxt, base, value);
                } else if ((key & 31) < k) {
                    put_(nxt, base + 1, value);
                }
            }
            cur = nxt;
        }
    }
    for (int i = 0; i < size_[cur]; i++)
        if (keys_[cur][list_[cur][i]] == k) return vals_[cur][list_[cur][i]];
    return 0;
}

int main(void) {
    int h, w, k;
    static char floor[10][11];
    if (scanf("%d %d %d", &h, &w, &k) != 3) return 0;
    for (int i = 0; i < h; i++) scanf("%10s", floor[i]);
    printf("%d\n", count_rings(h, w, k, floor));
    return 0;
}
