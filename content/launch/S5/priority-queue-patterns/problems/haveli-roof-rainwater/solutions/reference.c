#include <stdio.h>
#include <stdlib.h>

/* A min-heap of (level, cell) pairs written by hand; a cell is row * cols + col. */
static int *hl, *hc;
static int hsize;

static int h_less(int a, int b) {
    if (hl[a] != hl[b]) return hl[a] < hl[b];
    return hc[a] < hc[b];
}

static void h_swap(int a, int b) {
    int t1 = hl[a]; hl[a] = hl[b]; hl[b] = t1;
    int t2 = hc[a]; hc[a] = hc[b]; hc[b] = t2;
}

static void h_push(int level, int cell) {
    int i = hsize++;
    hl[i] = level;
    hc[i] = cell;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (!h_less(i, p)) break;
        h_swap(i, p);
        i = p;
    }
}

static void h_pop(void) {
    hsize--;
    hl[0] = hl[hsize];
    hc[0] = hc[hsize];
    int i = 0;
    for (;;) {
        int l = 2 * i + 1, r = l + 1, b = i;
        if (l < hsize && h_less(l, b)) b = l;
        if (r < hsize && h_less(r, b)) b = r;
        if (b == i) break;
        h_swap(i, b);
        i = b;
    }
}

/* h holds rows * cols heights, row by row. Grow inwards from the edge, always from the lowest level. */
void trapped_water(const int *h, int rows, int cols, long long *water, long long *wet) {
    char *seen = calloc((size_t)rows * cols, 1);
    const int di[4] = {-1, 1, 0, 0}, dj[4] = {0, 0, -1, 1};
    hsize = 0;
    for (int i = 0; i < rows; i++)
        for (int j = 0; j < cols; j++)
            if (i == 0 || j == 0 || i == rows - 1 || j == cols - 1) {
                h_push(h[i * cols + j], i * cols + j);
                seen[i * cols + j] = 1;
            }
    *water = 0;
    *wet = 0;
    while (hsize > 0) {
        int level = hl[0], cell = hc[0];
        h_pop();
        int i = cell / cols, j = cell % cols;
        for (int d = 0; d < 4; d++) {
            int x = i + di[d], y = j + dj[d];
            if (x < 0 || y < 0 || x >= rows || y >= cols || seen[x * cols + y]) continue;
            seen[x * cols + y] = 1;
            int hv = h[x * cols + y];
            if (hv < level) {
                *water += level - hv;
                (*wet)++;
                h_push(level, x * cols + y);
            } else {
                h_push(hv, x * cols + y);
            }
        }
    }
    free(seen);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int *h = malloc(sizeof(int) * 100005);
    hl = malloc(sizeof(int) * 100005);
    hc = malloc(sizeof(int) * 100005);
    while (t--) {
        int rows, cols;
        scanf("%d %d", &rows, &cols);
        for (int i = 0; i < rows * cols; i++) scanf("%d", &h[i]);
        long long water, wet;
        trapped_water(h, rows, cols, &water, &wet);
        printf("%lld %lld\n", water, wet);
    }
    return 0;
}
