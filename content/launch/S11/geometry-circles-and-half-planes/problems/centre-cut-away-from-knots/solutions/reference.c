#include <math.h>
#include <stdio.h>
#include <stdlib.h>
typedef struct {
    double start, end;
} Range;

static int by_start(const void* p, const void* q) {
    double a = ((const Range*)p)->start, b = ((const Range*)q)->start;
    return (a > b) - (a < b);
}

/* knots[i] holds x and y. Return the best distance. */
double widest_cut(int n, int knots[][2]) {
    const double PI = acos(-1.0);
    double* angles = malloc(sizeof(double) * n);
    double* far = malloc(sizeof(double) * n);
    Range* ranges = malloc(sizeof(Range) * n);
    double low = 0, high = 1e9;
    for (int i = 0; i < n; i++) {
        double angle = atan2(knots[i][1], knots[i][0]);
        if (angle < 0) angle += PI;
        if (angle >= PI) angle -= PI;
        angles[i] = angle;
        far[i] = hypot(knots[i][0], knots[i][1]);
        high = fmin(high, far[i]);
    }
    for (int step = 0; step < 45; step++) {
        double d = (low + high) / 2, reach = 0;
        for (int i = 0; i < n; i++) {
            double half = asin(fmin(1.0, d / far[i]));
            double start = angles[i] - half;
            if (start < 0) start += PI;
            ranges[i].start = start;
            ranges[i].end = start + 2 * half;
            reach = fmax(reach, ranges[i].end - PI);
        }
        qsort(ranges, n, sizeof(Range), by_start);
        int open = 0;
        for (int i = 0; i < n; i++) {
            if (ranges[i].start > reach) {
                open = 1;
                break;
            }
            reach = fmax(reach, ranges[i].end);
        }
        if (open || reach < PI) low = d;
        else high = d;
    }
    free(angles);
    free(far);
    free(ranges);
    return low;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int (*knots)[2] = malloc(sizeof(*knots) * n);
    for (int i = 0; i < n; i++) scanf("%d %d", &knots[i][0], &knots[i][1]);
    printf("%.9f\n", widest_cut(n, knots));
    free(knots);
    return 0;
}
