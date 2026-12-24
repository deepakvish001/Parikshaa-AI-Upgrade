#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int rows, cols;

static int spread(int* dist, int* queue, int size, const int* gap, int k) {
    for (int i = 0; i < size; i++) {
        int cell = queue[i];
        int to[4] = {cell - cols, cell + cols, cell % cols > 0 ? cell - 1 : -1, cell % cols + 1 < cols ? cell + 1 : -1};
        for (int d = 0; d < 4; d++) {
            int t = to[d];
            if (t < 0 || t >= rows * cols || dist[t] >= 0 || (gap && gap[t] < k)) continue;
            dist[t] = dist[cell] + 1;
            queue[size++] = t;
        }
    }
    return dist[rows * cols - 1];
}

/* cells holds r*c characters row after row. Writes the safety and the moves. */
void safest_route(int r, int c, const char* cells, int* safety, int* length) {
    rows = r;
    cols = c;
    int* gap = (int*)malloc(sizeof(int) * r * c);
    int* queue = (int*)malloc(sizeof(int) * r * c);
    int* moves = (int*)malloc(sizeof(int) * r * c);
    int size = 0;
    for (int i = 0; i < r * c; i++) {
        gap[i] = -1;
        if (cells[i] == 'W') {
            gap[i] = 0;
            queue[size++] = i;
        }
    }
    spread(gap, queue, size, NULL, 0);
    int low = 1, high = r + c;
    *safety = -1;
    *length = -1;
    while (low <= high) {
        int mid = (low + high) / 2, got = -1;
        if (gap[0] >= mid) {
            for (int i = 0; i < r * c; i++) moves[i] = -1;
            moves[0] = 0;
            queue[0] = 0;
            got = spread(moves, queue, 1, gap, mid);
        }
        if (got >= 0) {
            *safety = mid;
            *length = got;
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    free(gap);
    free(queue);
    free(moves);
}

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    char* cells = (char*)malloc(r * c + 1);
    for (int i = 0; i < r; i++) scanf("%s", cells + i * c);
    int safety, moves;
    safest_route(r, c, cells, &safety, &moves);
    printf("%d %d\n", safety, moves);
    free(cells);
    return 0;
}
