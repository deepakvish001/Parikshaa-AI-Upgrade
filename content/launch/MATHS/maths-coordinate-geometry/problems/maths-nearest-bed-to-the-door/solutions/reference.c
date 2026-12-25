#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* bed i is at (x[i], y[i]). Returns the bed number and writes the count. */
int nearest_bed(int n, long long px, long long py, const long long* x, const long long* y, int* count_out) {
    long long best = -1;
    int first = 0, total = 0;
    for (int i = 0; i < n; i++) {
        long long dx = x[i] - px, dy = y[i] - py;
        long long square = dx * dx + dy * dy;
        if (best < 0 || square < best) {
            best = square;
            first = i + 1;
            total = 1;
        } else if (square == best) {
            total++;
        }
    }
    *count_out = total;
    return first;
}

int main(void) {
    int n;
    long long px, py;
    if (scanf("%d %lld %lld", &n, &px, &py) != 3) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &y[i]);
    int total;
    int first = nearest_bed(n, px, py, x, y, &total);
    printf("%d %d\n", first, total);
    free(x);
    free(y);
    return 0;
}
