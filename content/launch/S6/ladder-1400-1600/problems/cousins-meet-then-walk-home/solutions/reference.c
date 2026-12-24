#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* cells holds r*c characters row after row. */
int leave_time(int r, int c, int k, const char* cells) {
    int* dist[3];
    int* queue = (int*)malloc(sizeof(int) * r * c);
    for (int w = 0; w < 3; w++) {
        int* d = dist[w] = (int*)malloc(sizeof(int) * r * c);
        int size = 0;
        for (int i = 0; i < r * c; i++) {
            d[i] = -1;
            if (cells[i] == "ABG"[w]) {
                d[i] = 0;
                queue[size++] = i;
            }
        }
        for (int i = 0; i < size; i++) {
            int cell = queue[i], a = cell / c, b = cell % c;
            const int xs[4] = {a + 1, a - 1, a, a}, ys[4] = {b, b, b + 1, b - 1};
            for (int t = 0; t < 4; t++) {
                int x = xs[t], y = ys[t];
                if (x < 0 || y < 0 || x >= r || y >= c || cells[x * c + y] == '#' || d[x * c + y] >= 0) continue;
                d[x * c + y] = d[cell] + 1;
                queue[size++] = x * c + y;
            }
        }
    }
    int best = -1;
    for (int cell = 0; cell < r * c; cell++) {
        int a = dist[0][cell], b = dist[1][cell], g = dist[2][cell];
        if (a < 0 || b < 0 || g < 0) continue;
        int total = k * (a > b ? a : b) + g;
        if (best < 0 || total < best) best = total;
    }
    for (int w = 0; w < 3; w++) free(dist[w]);
    free(queue);
    return best;
}

int main(void) {
    int r, c, k;
    if (scanf("%d %d %d", &r, &c, &k) != 3) return 0;
    char* cells = (char*)malloc(r * c + 1);
    for (int i = 0; i < r; i++) scanf("%s", cells + i * c);
    printf("%d\n", leave_time(r, c, k, cells));
    free(cells);
    return 0;
}
