#include <stdio.h>
#include <stdlib.h>

/* Max (want_max) or min of every window of w values in seq[start], seq[start + step], ...,
   written to out. dq is an int[] deque of positions; values fall (max) or rise (min) front to back. */
void window_best(const int *seq, int len, int step, int start, int w, int want_max, int *dq, int *out) {
    int head = 0, tail = 0;
    for (int i = 0; i < len; i++) {
        int x = seq[start + i * step];
        while (tail > head) {
            int y = seq[start + dq[tail - 1] * step];
            if (want_max ? y <= x : y >= x) tail--;
            else break;
        }
        dq[tail++] = i;
        if (dq[head] <= i - w) head++;
        if (i >= w - 1) out[i - w + 1] = seq[start + dq[head] * step];
    }
}

/* Pass 1: window of b along every row. Pass 2: window of a down every column of pass 1.
   Writes the spread, row and column of the flattest plot (first in reading order on ties). */
void flattest_plot(const int *h, int n, int m, int a, int b, int *res) {
    int cols = m - b + 1, rows = n - a + 1;
    int big = n > m ? n : m;
    int *rmax = malloc(sizeof(int) * n * cols), *rmin = malloc(sizeof(int) * n * cols);
    int *pmax = malloc(sizeof(int) * rows * cols), *pmin = malloc(sizeof(int) * rows * cols);
    int *dq = malloc(sizeof(int) * big), *tmp = malloc(sizeof(int) * big);
    for (int r = 0; r < n; r++) {
        window_best(h, m, 1, r * m, b, 1, dq, rmax + r * cols);
        window_best(h, m, 1, r * m, b, 0, dq, rmin + r * cols);
    }
    for (int c = 0; c < cols; c++) {
        window_best(rmax, n, cols, c, a, 1, dq, tmp);
        for (int r = 0; r < rows; r++) pmax[r * cols + c] = tmp[r];
        window_best(rmin, n, cols, c, a, 0, dq, tmp);
        for (int r = 0; r < rows; r++) pmin[r * cols + c] = tmp[r];
    }
    int best = -1, br = 0, bc = 0;
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++) {
            int spread = pmax[r * cols + c] - pmin[r * cols + c];
            if (best == -1 || spread < best) {
                best = spread;
                br = r + 1;
                bc = c + 1;
            }
        }
    res[0] = best;
    res[1] = br;
    res[2] = bc;
    free(rmax);
    free(rmin);
    free(pmax);
    free(pmin);
    free(dq);
    free(tmp);
}

int main(void) {
    int n, m, a, b;
    if (scanf("%d %d %d %d", &n, &m, &a, &b) != 4) return 0;
    int *h = malloc(sizeof(int) * n * m);
    char *s = malloc(m + 2);
    for (int r = 0; r < n; r++) {
        if (scanf("%s", s) != 1) return 0;
        for (int c = 0; c < m; c++) h[r * m + c] = s[c] - '0';
    }
    int res[3];
    flattest_plot(h, n, m, a, b, res);
    printf("%d %d %d\n", res[0], res[1], res[2]);
    free(h);
    free(s);
    return 0;
}
