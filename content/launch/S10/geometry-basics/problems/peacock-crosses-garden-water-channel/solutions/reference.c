#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A-B is the channel, (x[i], y[i]) the walk. Returns the number of side changes. */
int count_crossings(long long ax, long long ay, long long bx, long long by, int n, const long long* x, const long long* y) {
    long long dx = bx - ax, dy = by - ay;
    int total = 0, last = 0;
    for (int i = 0; i < n; i++) {
        long long c = dx * (y[i] - ay) - dy * (x[i] - ax);
        int side = (c > 0) - (c < 0);
        if (side != 0) {
            if (last * side < 0) total++;
            last = side;
        }
    }
    return total;
}

int main(void) {
    long long ax, ay, bx, by;
    int n;
    if (scanf("%lld %lld %lld %lld %d", &ax, &ay, &bx, &by, &n) != 5) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &y[i]);
    printf("%d\n", count_crossings(ax, ay, bx, by, n, x, y));
    free(x);
    free(y);
    return 0;
}
