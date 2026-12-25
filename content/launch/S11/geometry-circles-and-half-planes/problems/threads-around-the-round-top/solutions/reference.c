#include <math.h>
#include <stdio.h>
#include <stdlib.h>
static int by_value(const void* p, const void* q) {
    double a = *(const double*)p, b = *(const double*)q;
    return (a > b) - (a < b);
}

/* the first place with a value >= v, or > v when above is 1 */
static int place(const double* a, int size, double v, int above) {
    int low = 0, high = size;
    while (low < high) {
        int mid = (low + high) / 2;
        if (a[mid] < v || (above && a[mid] == v)) low = mid + 1;
        else high = mid;
    }
    return low;
}

/* nails[i] holds x and y. Return the number of pairs. */
long long count_threads(int R, int n, int nails[][2]) {
    const double turn = 2 * acos(-1.0), eps = 1e-11;
    double* from = malloc(sizeof(double) * n);
    double* to = malloc(sizeof(double) * n);
    double* around = malloc(sizeof(double) * 3 * n);
    for (int i = 0; i < n; i++) {
        double half = acos(R / hypot(nails[i][0], nails[i][1]));
        double start = atan2(nails[i][1], nails[i][0]) - half;
        while (start < 0) start += turn;
        from[i] = start;
        to[i] = start + 2 * half;
        around[n + i] = start;
    }
    qsort(around + n, n, sizeof(double), by_value);
    for (int i = 0; i < n; i++) {
        around[i] = around[n + i] - turn;
        around[2 * n + i] = around[n + i] + turn;
    }
    long long inside = 0, equal = 0;
    for (int i = 0; i < n; i++) {
        int first = place(around, 3 * n, from[i] - eps, 0);
        inside += place(around, 3 * n, to[i] + eps, 1) - first - 1;
        equal += place(around, 3 * n, from[i] + eps, 1) - first - 1;
    }
    free(from);
    free(to);
    free(around);
    return inside - equal / 2;
}

int main(void) {
    int n, R;
    if (scanf("%d %d", &n, &R) != 2) return 0;
    int (*nails)[2] = malloc(sizeof(*nails) * n);
    for (int i = 0; i < n; i++) scanf("%d %d", &nails[i][0], &nails[i][1]);
    printf("%lld\n", count_threads(R, n, nails));
    free(nails);
    return 0;
}
