#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_place(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return a < b ? -1 : a > b;
}

/* guest j goes from stop start[j] to stop end[j]. Writes the largest load and the pieces with it. */
void busiest_pieces(int n, int m, const int* start, const int* end, int* best_load, int* pieces) {
    long long* marks = (long long*)malloc((4 * m + 2) * sizeof(long long));
    int size = 0;
    marks[size++] = 1;
    marks[size++] = 4LL * n + 1;
    for (int j = 0; j < m; j++) {
        int a = start[j], b = end[j];
        int cw = (b - a + n) % n;
        int first = a - 1, length = cw;
        if (cw > n - cw) {
            first = b - 1;
            length = n - cw;
        }
        int last = first + length;
        marks[size++] = 4LL * first + 2;
        if (last <= n) {
            marks[size++] = 4LL * last;
        } else {
            marks[size++] = 4LL * n;
            marks[size++] = 2;
            marks[size++] = 4LL * (last - n);
        }
    }
    qsort(marks, size, sizeof(long long), by_place);
    int best = 0, how = 0, load = 0, seen = 0;
    for (int i = 0; i < size; i++) {
        int at = (int)(marks[i] / 4);
        int change = (int)(marks[i] % 4) - 1;
        int width = at - seen;
        if (width > 0) {
            if (load > best) {
                best = load;
                how = width;
            } else if (load == best) {
                how += width;
            }
        }
        load += change;
        seen = at;
    }
    *best_load = best;
    *pieces = how;
    free(marks);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* start = (int*)malloc(m * sizeof(int));
    int* end = (int*)malloc(m * sizeof(int));
    for (int j = 0; j < m; j++) scanf("%d %d", &start[j], &end[j]);
    int best, how;
    busiest_pieces(n, m, start, end, &best, &how);
    printf("%d %d\n", best, how);
    free(start);
    free(end);
    return 0;
}
