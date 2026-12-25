#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void measure(const long long* x, const long long* y, int n, long long* area2, long long* border) {
    long long s = 0, t = 0;
    for (int i = 0, j = n - 1; i < n; j = i++) {
        s += x[j] * y[i] - x[i] * y[j];
        long long a = llabs(x[i] - x[j]), b = llabs(y[i] - y[j]);
        while (b) {
            long long r = a % b;
            a = b;
            b = r;
        }
        t += a;
    }
    *area2 = llabs(s);
    *border = t;
}

/* The wall has n corners (ox, oy) and the pond m corners (px, py), in order. Return the number of plants. */
long long count_plants(const long long* ox, const long long* oy, int n, const long long* px, const long long* py, int m) {
    long long big, wall, small, edge;
    measure(ox, oy, n, &big, &wall);
    measure(px, py, m, &small, &edge);
    return (big - wall - small - edge) / 2;
}

int main(void) {
    static long long ox[15000], oy[15000], px[15000], py[15000];
    int n, m;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld %lld", &ox[i], &oy[i]);
    if (scanf("%d", &m) != 1) return 0;
    for (int i = 0; i < m; i++) scanf("%lld %lld", &px[i], &py[i]);
    printf("%lld\n", count_plants(ox, oy, n, px, py, m));
    return 0;
}
