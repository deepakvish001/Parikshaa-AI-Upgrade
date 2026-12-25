#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long area;
    int from, size;
} Wall;

static int bigger_first(const void* p, const void* q) {
    long long a = ((const Wall*)p)->area, b = ((const Wall*)q)->area;
    return (a < b) - (a > b);
}

static long long turn_of(long long ax, long long ay, long long bx, long long by, long long px, long long py) {
    return (bx - ax) * (py - ay) - (by - ay) * (px - ax);
}

/* 1 strictly inside, 0 on the wall, -1 outside */
static int side_of(const long long* x, const long long* y, int s, long long px, long long py) {
    long long first = turn_of(x[0], y[0], x[1], y[1], px, py), final = turn_of(x[0], y[0], x[s - 1], y[s - 1], px, py);
    if (first < 0 || final > 0) return -1;
    int low = 1, high = s - 2;
    while (low < high) {
        int mid = (low + high + 1) / 2;
        if (turn_of(x[0], y[0], x[mid], y[mid], px, py) >= 0) low = mid;
        else high = mid - 1;
    }
    long long turn = turn_of(x[low], y[low], x[low + 1], y[low + 1], px, py);
    if (turn <= 0) return turn == 0 ? 0 : -1;
    if ((low == 1 && first == 0) || (low == s - 2 && final == 0)) return 0;
    return 1;
}

/* Wall i has sizes[i] corners, listed one wall after another in x and y. Writes one answer per place. */
void walls_around(int m, const int* sizes, long long* x, long long* y, int q, const long long* px, const long long* py, int* answers) {
    Wall* walls = (Wall*)malloc(m * sizeof(Wall));
    int start = 0;
    for (int w = 0; w < m; w++) {
        int s = sizes[w];
        long long area = 0;
        for (int i = 0; i < s; i++) {
            int j = start + (i + s - 1) % s;
            area += x[j] * y[start + i] - y[j] * x[start + i];
        }
        if (area < 0) {
            for (int a = start, b = start + s - 1; a < b; a++, b--) {
                long long t = x[a];
                x[a] = x[b];
                x[b] = t;
                t = y[a];
                y[a] = y[b];
                y[b] = t;
            }
        }
        walls[w].area = llabs(area);
        walls[w].from = start;
        walls[w].size = s;
        start += s;
    }
    qsort(walls, m, sizeof(Wall), bigger_first);
    for (int j = 0; j < q; j++) {
        int low = 0, high = m;
        while (low < high) {
            int mid = (low + high) / 2;
            if (side_of(x + walls[mid].from, y + walls[mid].from, walls[mid].size, px[j], py[j]) == 1) low = mid + 1;
            else high = mid;
        }
        if (low < m && side_of(x + walls[low].from, y + walls[low].from, walls[low].size, px[j], py[j]) == 0) answers[j] = -1;
        else answers[j] = low;
    }
    free(walls);
}

int main(void) {
    int m, q, total = 0;
    if (scanf("%d", &m) != 1) return 0;
    int* sizes = (int*)malloc(m * sizeof(int));
    long long* x = (long long*)malloc(30000 * sizeof(long long));
    long long* y = (long long*)malloc(30000 * sizeof(long long));
    for (int i = 0; i < m; i++) {
        scanf("%d", &sizes[i]);
        for (int k = 0; k < sizes[i]; k++, total++) scanf("%lld %lld", &x[total], &y[total]);
    }
    scanf("%d", &q);
    long long* px = (long long*)malloc(q * sizeof(long long));
    long long* py = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < q; i++) scanf("%lld %lld", &px[i], &py[i]);
    int* answers = (int*)malloc(q * sizeof(int));
    walls_around(m, sizes, x, y, q, px, py, answers);
    for (int i = 0; i < q; i++) printf("%d ", answers[i]);
    printf("\n");
    free(sizes);
    free(x);
    free(y);
    free(px);
    free(py);
    free(answers);
    return 0;
}
