#include <math.h>
#include <stdio.h>
#include <stdlib.h>
static int by_value(const void* p, const void* q) {
    return *(const int*)p - *(const int*)q;
}

/* discs[i] holds y and r. Return the largest total length. */
double best_cut(int n, int discs[][2]) {
    int marks[400];
    double ys[200], squares[200];
    for (int i = 0; i < n; i++) {
        marks[2 * i] = discs[i][0] - discs[i][1];
        marks[2 * i + 1] = discs[i][0] + discs[i][1];
    }
    qsort(marks, 2 * n, sizeof(int), by_value);
    double best = 0;
    for (int g = 0; g + 1 < 2 * n; g++) {
        if (marks[g] == marks[g + 1]) continue;
        int k = 0;
        for (int i = 0; i < n; i++)
            if (discs[i][0] - discs[i][1] <= marks[g] && discs[i][0] + discs[i][1] >= marks[g + 1]) {
                ys[k] = discs[i][0];
                squares[k++] = (double)discs[i][1] * discs[i][1];
            }
        if (k == 0) continue;
        double a = marks[g], b = marks[g + 1];
        for (int step = 0; step < 50; step++) {
            double t = (a + b) / 2, slope = 0;
            for (int i = 0; i < k; i++) slope += (ys[i] - t) / sqrt(squares[i] - (t - ys[i]) * (t - ys[i]));
            if (slope > 0) a = t;
            else b = t;
        }
        double t = (a + b) / 2, total = 0;
        for (int i = 0; i < k; i++) total += 2 * sqrt(fmax(0.0, squares[i] - (t - ys[i]) * (t - ys[i])));
        best = fmax(best, total);
    }
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int discs[200][2];
    for (int i = 0; i < n; i++) scanf("%d %d", &discs[i][0], &discs[i][1]);
    printf("%.9f\n", best_cut(n, discs));
    return 0;
}
