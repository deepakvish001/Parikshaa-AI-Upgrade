#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const int SHAPES[8][4][2] = {
    {{0, 0}, {0, 1}, {0, 2}, {1, 0}}, {{0, 0}, {0, 1}, {0, 2}, {1, 2}},
    {{0, 0}, {0, 1}, {1, 0}, {2, 0}}, {{0, 0}, {0, 1}, {1, 1}, {2, 1}},
    {{0, 0}, {1, -2}, {1, -1}, {1, 0}}, {{0, 0}, {1, 0}, {1, 1}, {1, 2}},
    {{0, 0}, {1, 0}, {2, -1}, {2, 0}}, {{0, 0}, {1, 0}, {2, 0}, {2, 1}}};

static int go(int* cells, int h, int w, int at, int left, int skip) {
    while (at < h * w && cells[at]) at++;
    if (left == 0 || at == h * w) return left == 0;
    int r = at / w, c = at % w;
    for (int s = 0; s < 8; s++) {
        int ok = 1;
        for (int q = 0; q < 4; q++) {
            int x = r + SHAPES[s][q][0], y = c + SHAPES[s][q][1];
            if (x >= h || y < 0 || y >= w || cells[x * w + y]) ok = 0;
        }
        if (!ok) continue;
        for (int q = 0; q < 4; q++) cells[(r + SHAPES[s][q][0]) * w + c + SHAPES[s][q][1]] = left;
        if (go(cells, h, w, at + 1, left - 1, skip)) return 1;
        for (int q = 0; q < 4; q++) cells[(r + SHAPES[s][q][0]) * w + c + SHAPES[s][q][1]] = 0;
    }
    return skip > 0 && go(cells, h, w, at + 1, left, skip - 1);
}

/* a best filling of a small tray, found by search; returns the number of pieces */
static int solve_small(int h, int w, int* cells) {
    int pieces = h * w / 4 - (h * w % 8 == 4);
    memset(cells, 0, h * w * sizeof(int));
    go(cells, h, w, 0, pieces, h * w - 4 * pieces);
    return pieces;
}

/* copy a block of h rows and w columns to the tray; turned swaps its rows and columns */
static void stamp(int* tray, int m, const int* block, int h, int w, int top, int left, int turned, int used) {
    for (int x = 0; x < h; x++) {
        for (int y = 0; y < w; y++) {
            int v = block[x * w + y];
            if (!v) continue;
            if (turned) tray[(top + y) * m + left + x] = used + v;
            else tray[(top + x) * m + left + y] = used + v;
        }
    }
}

/* Write the tray to tray[row * m + column]: 0 for an empty square, else the number of its piece.
   Return the number of pieces. */
int pack_tray(int n, int m, int* tray) {
    if (n == 1 || m == 1) return 0;
    int two[16], three[24], rest[81];
    solve_small(2, 8, two);
    solve_small(3, 8, three);
    int used = 0, h = n, w = m;
    while (w > 9) {
        w -= 8;
        for (int at = 0; at < h;) {
            int size = (h - at) % 2 ? 3 : 2;
            stamp(tray, m, size == 3 ? three : two, size, 8, at, w, 0, used);
            used += 2 * size;
            at += size;
        }
    }
    while (h > 9) {
        h -= 8;
        for (int at = 0; at < w;) {
            int size = (w - at) % 2 ? 3 : 2;
            stamp(tray, m, size == 3 ? three : two, size, 8, h, at, 1, used);
            used += 2 * size;
            at += size;
        }
    }
    int more = solve_small(h, w, rest);
    stamp(tray, m, rest, h, w, 0, 0, 0, used);
    return used + more;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* tray = (int*)calloc((size_t)n * m, sizeof(int));
    printf("%d\n", pack_tray(n, m, tray));
    for (int i = 0; i < n * m; i++) printf("%d%c", tray[i], i % m == m - 1 ? '\n' : ' ');
    free(tray);
    return 0;
}
