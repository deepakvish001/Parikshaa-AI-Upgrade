#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* grid: all rows joined (rows * cols characters), speed: speeds of A, B, C.
   Fills out with minutes, row, column and returns 3, or fills out[0] = -1 and returns 1. */
int meet_spot(int rows, int cols, const char* flat, const int* speed, int* out) {
    int total = rows * cols;
    int* dist = (int*)malloc(3 * total * sizeof(int));
    int* queue = (int*)malloc(total * sizeof(int));
    for (int k = 0; k < 3; k++) {
        int* d = dist + k * total;
        int size = 0;
        for (int i = 0; i < total; i++) {
            d[i] = -1;
            if (flat[i] == 'A' + k) queue[size++] = i;
        }
        d[queue[0]] = 0;
        for (int h = 0; h < size; h++) {
            int x = queue[h], r = x / cols, c = x % cols;
            int next[4] = {r > 0 ? x - cols : -1, r < rows - 1 ? x + cols : -1, c > 0 ? x - 1 : -1, c < cols - 1 ? x + 1 : -1};
            for (int j = 0; j < 4; j++) {
                int y = next[j];
                if (y >= 0 && d[y] < 0 && flat[y] != '#' && (speed[k] == 1 || flat[y] != '-')) {
                    d[y] = d[x] + 1;
                    queue[size++] = y;
                }
            }
        }
    }
    int bt = -1, bs = 0, bi = 0;
    for (int i = 0; i < total; i++) {
        int minutes = 0, sum = 0, all = 1;
        for (int k = 0; k < 3; k++) {
            int steps = dist[k * total + i];
            if (steps < 0) all = 0;
            else {
                int need = (steps + speed[k] - 1) / speed[k];
                if (need > minutes) minutes = need;
                sum += steps;
            }
        }
        if (all && (bt < 0 || minutes < bt || (minutes == bt && sum < bs))) {
            bt = minutes;
            bs = sum;
            bi = i;
        }
    }
    free(dist);
    free(queue);
    if (bt < 0) {
        out[0] = -1;
        return 1;
    }
    out[0] = bt;
    out[1] = bi / cols + 1;
    out[2] = bi % cols + 1;
    return 3;
}

int main(void) {
    int rows, cols, speed[3], out[3];
    if (scanf("%d %d %d %d %d", &rows, &cols, &speed[0], &speed[1], &speed[2]) != 5) return 0;
    char* flat = (char*)malloc(rows * cols + 1);
    for (int i = 0; i < rows; i++) scanf("%s", flat + i * cols);
    int got = meet_spot(rows, cols, flat, speed, out);
    for (int i = 0; i < got; i++) printf("%s%d", i ? " " : "", out[i]);
    printf("\n");
    free(flat);
    return 0;
}
