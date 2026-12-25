#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long spots(long long a, long long b, long long c, long long e) {
    b = -b;
    e = -e;
    if (a > b || c > e) return 0;
    long long even_u = (b >> 1) - ((a - 1) >> 1);
    long long even_v = (e >> 1) - ((c - 1) >> 1);
    return even_u * even_v + (b - a + 1 - even_u) * (e - c + 1 - even_v);
}
/* Bird i stands at (x[i], y[i]) and is heard up to distance d[i]. Return the number of good spots. */
long long count_spots(int n, const long long* x, const long long* y, const long long* d) {
    long long first[4], second[4];
    for (int k = 0; k < 4; k++) first[k] = second[k] = -(1LL << 62);
    for (int i = 0; i < n; i++) {
        long long u = x[i] + y[i], v = x[i] - y[i];
        long long side[4] = {u - d[i], -(u + d[i]), v - d[i], -(v + d[i])};
        for (int k = 0; k < 4; k++) {
            if (side[k] >= first[k]) {
                second[k] = first[k];
                first[k] = side[k];
            } else if (side[k] > second[k]) {
                second[k] = side[k];
            }
        }
    }
    long long every = spots(first[0], first[1], first[2], first[3]);
    long long total = every;
    for (int i = 0; i < n; i++) {
        long long u = x[i] + y[i], v = x[i] - y[i];
        long long side[4] = {u - d[i], -(u + d[i]), v - d[i], -(v + d[i])};
        long long bound[4];
        for (int k = 0; k < 4; k++) bound[k] = side[k] == first[k] ? second[k] : first[k];
        total += spots(bound[0], bound[1], bound[2], bound[3]) - every;
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    long long* d = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld %lld", &x[i], &y[i], &d[i]);
    printf("%lld\n", count_spots(n, x, y, d));
    free(x);
    free(y);
    free(d);
    return 0;
}
