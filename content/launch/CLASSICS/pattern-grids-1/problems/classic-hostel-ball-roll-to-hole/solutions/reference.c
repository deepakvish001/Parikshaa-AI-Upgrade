#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A small min-heap of (distance, cell) pairs. */
typedef struct {
    int d, cell;
} Item;

static Item heap_data[50000];
static int heap_size = 0;

static void heap_push(int d, int cell) {
    int i = heap_size++;
    while (i > 0 && heap_data[(i - 1) / 2].d > d) {
        heap_data[i] = heap_data[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap_data[i].d = d;
    heap_data[i].cell = cell;
}

static Item heap_pop(void) {
    Item top = heap_data[0];
    Item last = heap_data[--heap_size];
    int i = 0;
    while (2 * i + 1 < heap_size) {
        int child = 2 * i + 1;
        if (child + 1 < heap_size && heap_data[child + 1].d < heap_data[child].d) child++;
        if (heap_data[child].d >= last.d) break;
        heap_data[i] = heap_data[child];
        i = child;
    }
    heap_data[i] = last;
    return top;
}

/* grid has h strings of length w. Returns the fewest cells rolled, or -1. */
int fewest_roll(int h, int w, char grid[][101], int sr, int sc, int tr, int tc) {
    static int dist[10000];
    const int row_step[4] = {-1, 1, 0, 0};
    const int col_step[4] = {0, 0, -1, 1};
    for (int i = 0; i < h * w; i++) dist[i] = -1;
    dist[sr * w + sc] = 0;
    heap_push(0, sr * w + sc);
    while (heap_size > 0) {
        Item top = heap_pop();
        int d = top.d, r = top.cell / w, c = top.cell % w;
        if (d > dist[top.cell]) continue;
        if (r == tr && c == tc) return d;
        for (int k = 0; k < 4; k++) {
            int nr = r, nc = c, nd = d;
            while (1) {
                int ar = nr + row_step[k], ac = nc + col_step[k];
                if (ar < 0 || ar >= h || ac < 0 || ac >= w || grid[ar][ac] != '.') break;
                nr = ar;
                nc = ac;
                nd++;
            }
            int cell = nr * w + nc;
            if (dist[cell] == -1 || nd < dist[cell]) {
                dist[cell] = nd;
                heap_push(nd, cell);
            }
        }
    }
    return -1;
}

int main(void) {
    static char grid[100][101];
    int h, w;
    if (scanf("%d %d", &h, &w) != 2) return 0;
    for (int i = 0; i < h; i++) scanf("%100s", grid[i]);
    int sr, sc, tr, tc;
    if (scanf("%d %d %d %d", &sr, &sc, &tr, &tc) != 4) return 0;
    printf("%d\n", fewest_roll(h, w, grid, sr, sc, tr, tc));
    return 0;
}
