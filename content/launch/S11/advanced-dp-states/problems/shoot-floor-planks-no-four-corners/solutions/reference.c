#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void fill_column(int r, int h, int here, int after, int taken, int out, int upright, int* outs, int* ups, int* size) {
    if (r == h) {
        outs[*size] = out;
        ups[*size] = upright;
        (*size)++;
        return;
    }
    int bit = 1 << r;
    if (!(here & bit) || (taken & bit)) {
        fill_column(r + 1, h, here, after, taken, out, upright, outs, ups, size);
        return;
    }
    if (after & bit) fill_column(r + 1, h, here, after, taken, out | bit, upright, outs, ups, size);
    if (r + 1 < h && (here & (bit << 1)) && !(taken & (bit << 1))) fill_column(r + 2, h, here, after, taken, out, upright | bit, outs, ups, size);
}

/* floor[r] is row r, '.' or '#'. Returns the number of valid plank layouts, mod 1000000007. */
long long count_floors(int h, int w, char floor[][101]) {
    const long long mod = 1000000007;
    static long long one[1 << 18], two[1 << 18];
    long long* ways = one;
    long long* nxt = two;
    int freeCells[101] = {0};
    for (int c = 0; c < w; c++)
        for (int r = 0; r < h; r++)
            if (floor[r][c] == '.') freeCells[c] |= 1 << r;
    ways[0] = 1;
    int states = 1 << (2 * h);
    for (int c = 0; c < w; c++) {
        int here = freeCells[c], after = freeCells[c + 1];
        int square = here & (here >> 1) & after & (after >> 1);
        memset(nxt, 0, sizeof(one));
        static int outs[1024], ups[1024];
        for (int taken = 0; taken < (1 << h); taken++) {
            int size = -1;
            for (int need = 0; need < (1 << h); need++) {
                long long v = ways[taken | (need << h)];
                if (!v) continue;
                if (size < 0) {
                    size = 0;
                    fill_column(0, h, here, after, taken, 0, 0, outs, ups, &size);
                }
                for (int p = 0; p < size; p++) {
                    if (need & ~ups[p]) continue;
                    int open = square & ~ups[p] & ~outs[p] & ~(outs[p] >> 1);
                    int key = outs[p] | (open << h);
                    nxt[key] = (nxt[key] + v) % mod;
                }
            }
        }
        long long* t = ways; ways = nxt; nxt = t;
    }
    (void)states;
    return ways[0];
}

int main(void) {
    int h, w;
    static char floor[9][101];
    if (scanf("%d %d", &h, &w) != 2) return 0;
    for (int r = 0; r < h; r++) scanf("%100s", floor[r]);
    printf("%lld\n", count_floors(h, w, floor));
    return 0;
}
