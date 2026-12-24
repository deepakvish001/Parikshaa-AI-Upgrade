#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_board(const void* a, const void* b) {
    const int *x = (const int*)a, *y = (const int*)b;
    if (x[0] != y[0]) return x[0] < y[0] ? -1 : 1;
    return x[1] < y[1] ? -1 : x[1] > y[1];
}

/* The largest number of boards in one stack. */
int tallest_stack(int n, const int* w, const int* h) {
    static int boards[100005][2], ends[100005], found[100005];
    for (int i = 0; i < n; i++) {
        boards[i][0] = w[i];
        boards[i][1] = h[i];
    }
    qsort(boards, n, sizeof boards[0], by_board);
    int size = 0;
    for (int i = 0, j = 0; i < n; i = j) {
        for (j = i; j < n && boards[j][0] == boards[i][0]; j++) {
            int lo = 0, hi = size;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (ends[mid] <= boards[j][1]) lo = mid + 1;
                else hi = mid;
            }
            found[j] = lo;
        }
        for (int t = i; t < j; t++) {
            int tall = boards[t][1], k = found[t];
            if (k == size) ends[size++] = tall;
            else if (tall < ends[k]) ends[k] = tall;
        }
    }
    return size;
}

int main(void) {
    int n;
    static int w[100005], h[100005];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &w[i], &h[i]);
    printf("%d\n", tallest_stack(n, w, h));
    return 0;
}
